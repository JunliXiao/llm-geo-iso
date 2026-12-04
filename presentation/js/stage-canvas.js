(function () {
  'use strict';

  const MONO_FONT = "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace";

  // =========================================================
  // 1. Scene & Physics Constants (Preserved from POC v2)
  // =========================================================
  const NUM_BLOCKS = 5;
  const BLOCK_W = 138;
  const BLOCK_H = 132;
  const BLOCK_D = 88;
  const BLOCK_GAP = 54;
  const BLOCK_STRIDE = BLOCK_W + BLOCK_GAP; // 192

  const STREAM_MIN_X = -670;
  const STREAM_MAX_X = 670;
  const FADE_SPAN = 185;
  const CYCLE_SPAN = 1800; // POC v2 cadence

  // Fixed 3/4 architectural orientation (Yaw/Pitch strictly locked)
  const CAM_YAW = -0.30;
  const CAM_PITCH = 0.21;
  const COS_Y = Math.cos(CAM_YAW), SIN_Y = Math.sin(CAM_YAW);
  const COS_P = Math.cos(CAM_PITCH), SIN_P = Math.sin(CAM_PITCH);

  const PACKET_OFFSETS = [0];
  const PARTICLES_PER_PACKET = 72;
  const PACKET_SPEED = 145;

  const PALETTE = [
    { r: 36, g: 174, b: 164 },
    { r: 54, g: 192, b: 182 },
    { r: 42, g: 152, b: 148 },
    { r: 74, g: 148, b: 178 }
  ];

  // Exact 3D anchor coordinates on inter-block Post-MLP Residual Stream slices (resid_post)
  const ANCHOR_COORDS = {
    probing:  { x: -96,  y: 0, z: 0, rgb: '58, 157, 150' },  // Block 2 -> 3 (resid_post)
    steering: { x: 96,   y: 0, z: 0, rgb: '95, 138, 168' },  // Block 3 -> 4 (resid_post, mid-layer exit)
    sae:      { x: 288,  y: 0, z: 0, rgb: '100, 116, 139' }  // Block 4 -> 5 (resid_post)
  };

  function hash(n) {
    const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
    return s - Math.floor(s);
  }

  function smoothstep(edge0, edge1, x) {
    const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
    return t * t * (3 - 2 * t);
  }

  function branchProfile(t) {
    if (t <= 0 || t >= 1) return 0;
    if (t < 0.30) return smoothstep(0, 0.30, t);
    if (t > 0.70) return 1 - smoothstep(0.70, 1.0, t);
    const mid = (t - 0.30) / 0.40;
    return 1 + 0.06 * Math.sin(mid * Math.PI);
  }

  function edgeAlpha(x) {
    const left = smoothstep(STREAM_MIN_X, STREAM_MIN_X + FADE_SPAN, x);
    const right = 1 - smoothstep(STREAM_MAX_X - FADE_SPAN, STREAM_MAX_X, x);
    return left * right;
  }

  function createStageCanvas(canvas) {
    const ctx = canvas.getContext('2d');

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Camera state (damped interpolation at 0.09 per frame)
    const cam = {
      zoom: 1.0,
      panX: 0,
      panY: 0,
      screenOffsetX: 0,
      screenOffsetY: 0
    };
    const targetCam = {
      zoom: 1.0,
      panX: 0,
      panY: 0,
      screenOffsetX: 0,
      screenOffsetY: 0
    };

    let mode = 'stage'; // 'stage' | 'annotated' | 'soft' | 'hidden'
    let hiddenTimer = 0;
    let userPaused = false;
    let elapsed = 0;
    let frameListener = null;

    // Precompute 5 Transformer Blocks
    const blocks = [];
    const firstBlockX = -((NUM_BLOCKS - 1) * BLOCK_STRIDE) / 2;
    for (let i = 0; i < NUM_BLOCKS; i++) {
      const cx = firstBlockX + i * BLOCK_STRIDE;
      blocks.push({
        index: i,
        cx,
        x0: cx - BLOCK_W / 2,
        x1: cx + BLOCK_W / 2,
        attnStart: cx - 58,
        attnEnd: cx - 4,
        mlpStart: cx + 4,
        mlpEnd: cx + 58,
        attnGlow: 0,
        mlpGlow: 0,
        attnMergePulse: 0,
        mlpMergePulse: 0
      });
    }

    // Precompute Intermittent Micro-Grain Particles
    const particles = [];
    for (let w = 0; w < PACKET_OFFSETS.length; w++) {
      const packetStart = STREAM_MIN_X - PACKET_OFFSETS[w];
      for (let p = 0; p < PARTICLES_PER_PACKET; p++) {
        const id = w * 200 + p;
        const u1 = hash(id * 3 + 1);
        const u2 = hash(id * 3 + 2);
        const u3 = hash(id * 3 + 5);
        const dx = ((u1 + u2 + u3) / 3 - 0.5) * 44;
        const dy = (hash(id * 5 + 3) - 0.5) * 11;
        const dz = (hash(id * 7 + 4) - 0.5) * 13;
        const color = PALETTE[Math.floor(hash(id * 11) * PALETTE.length)];
        const sizeRoll = hash(id * 13);
        const radius = sizeRoll < 0.78
          ? 0.75 + sizeRoll * 0.65
          : 1.45 + (sizeRoll - 0.78) * 2.2;
        const glowStrength = 0.75 + hash(id * 29) * 0.5;

        const takeAttn = [];
        const takeMlp = [];
        const branchScatterY = [];
        const branchScatterZ = [];
        for (let b = 0; b < NUM_BLOCKS; b++) {
          takeAttn.push(hash(id * 17 + b * 37) < 0.56);
          takeMlp.push(hash(id * 23 + b * 41) < 0.56);
          branchScatterY.push((hash(id * 31 + b * 19) - 0.5) * 7);
          branchScatterZ.push((hash(id * 43 + b * 13) - 0.5) * 8);
        }

        particles.push({
          baseX: packetStart + dx,
          dy,
          dz,
          color,
          radius,
          glowStrength,
          takeAttn,
          takeMlp,
          branchScatterY,
          branchScatterZ
        });
      }
    }

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    window.addEventListener('resize', resize);
    resize();

    function project(wx, wy, wz) {
      const x = wx - cam.panX;
      const y = wy - cam.panY;
      const z = wz;

      const x1 = x * COS_Y - z * SIN_Y;
      const z1 = x * SIN_Y + z * COS_Y;

      const y2 = y * COS_P - z1 * SIN_P;
      const z2 = y * SIN_P + z1 * COS_P;

      const baseScale = Math.min(width / 1200, height / 680);
      const fov = 980 * baseScale;
      const camDist = 1120 / cam.zoom;
      const depth = camDist + z2;
      const scale = fov / Math.max(80, depth);

      const centerX = width <= 900
        ? width * 0.5
        : width * (0.5 + cam.screenOffsetX);
      let compactShiftY = 0;
      if (width <= 900) {
        if (mode === 'annotated') compactShiftY = -0.26;
        else if (Math.abs(cam.screenOffsetX) > 0.01) compactShiftY = -Math.abs(cam.screenOffsetX) * 1.18;
      }
      const centerY = height * (0.5 + cam.screenOffsetY + compactShiftY);

      return {
        sx: centerX + x1 * scale,
        sy: centerY - y2 * scale,
        scale,
        depth
      };
    }

    function drawPoly(pts, fill, stroke, lineWidth = 1) {
      ctx.beginPath();
      ctx.moveTo(pts[0].sx, pts[0].sy);
      for (let i = 1; i < pts.length; i++) {
        ctx.lineTo(pts[i].sx, pts[i].sy);
      }
      ctx.closePath();
      if (fill) {
        ctx.fillStyle = fill;
        ctx.fill();
      }
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = lineWidth;
        ctx.stroke();
      }
    }

    function getBlockFaces(b) {
      const x0 = b.x0, x1 = b.x1;
      const y0 = -BLOCK_H / 2, y1 = BLOCK_H / 2;
      const z0 = -BLOCK_D / 2, z1 = BLOCK_D / 2;

      const v = [
        project(x0, y0, z0),
        project(x1, y0, z0),
        project(x1, y1, z0),
        project(x0, y1, z0),
        project(x0, y0, z1),
        project(x1, y0, z1),
        project(x1, y1, z1),
        project(x0, y1, z1)
      ];

      const centerDepth = project(b.cx, 0, 0).depth;
      const faceDefs = [
        { idx: [4, 5, 6, 7], tint: 'rgba(232, 245, 244, 0.20)' },
        { idx: [0, 3, 7, 4], tint: 'rgba(241, 245, 249, 0.26)' },
        { idx: [1, 2, 6, 5], tint: 'rgba(241, 245, 249, 0.22)' },
        { idx: [0, 1, 5, 4], tint: 'rgba(226, 232, 240, 0.22)' },
        { idx: [3, 2, 6, 7], tint: 'rgba(255, 255, 255, 0.34)' },
        { idx: [0, 1, 2, 3], tint: 'rgba(255, 255, 255, 0.18)' }
      ];

      const backFaces = [];
      const frontFaces = [];
      for (const f of faceDefs) {
        const pts = f.idx.map(i => v[i]);
        const avgDepth = (pts[0].depth + pts[1].depth + pts[2].depth + pts[3].depth) / 4;
        const item = { pts, depth: avgDepth, tint: f.tint };
        if (avgDepth > centerDepth) backFaces.push(item);
        else frontFaces.push(item);
      }

      backFaces.sort((a, b) => b.depth - a.depth);
      frontFaces.sort((a, b) => b.depth - a.depth);
      return { backFaces, frontFaces };
    }

    let packetCenters = [];

    function getBusExcitation(x) {
      let maxGlow = 0;
      for (let i = 0; i < packetCenters.length; i++) {
        const dist = Math.abs(x - packetCenters[i]);
        if (dist < 72) {
          const g = Math.exp(-(dist * dist) / (2 * 24 * 24));
          if (g > maxGlow) maxGlow = g;
        }
      }
      return maxGlow;
    }

    function drawStreamSegment(xStart, xEnd, steps = 16) {
      const dx = (xEnd - xStart) / steps;
      for (let i = 0; i < steps; i++) {
        const xa = xStart + i * dx;
        const xb = xa + dx;
        const xm = (xa + xb) * 0.5;
        const fade = edgeAlpha(xm);
        if (fade <= 0.005) continue;

        const glow = getBusExcitation(xm);
        const p0 = project(xa, 0, 0);
        const p1 = project(xb, 0, 0);

        if (glow > 0.03) {
          ctx.beginPath();
          ctx.moveTo(p0.sx, p0.sy);
          ctx.lineTo(p1.sx, p1.sy);
          ctx.strokeStyle = `rgba(42, 186, 174, ${(0.22 * glow * fade).toFixed(3)})`;
          ctx.lineWidth = Math.max(4, (11 + glow * 7) * p0.scale);
          ctx.lineCap = 'round';
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.moveTo(p0.sx, p0.sy);
        ctx.lineTo(p1.sx, p1.sy);
        ctx.strokeStyle = `rgba(100, 145, 146, ${((0.16 + glow * 0.42) * fade).toFixed(3)})`;
        ctx.lineWidth = Math.max(1, (1.45 + glow * 1.1) * p0.scale);
        ctx.stroke();
      }
    }

    function drawJunctionDot(pt, pulse, rgbStr) {
      if (pulse > 0.03) {
        const r = (3.5 + pulse * 8.5) * pt.scale;
        const g = ctx.createRadialGradient(pt.sx, pt.sy, 0, pt.sx, pt.sy, r);
        g.addColorStop(0, `rgba(${rgbStr}, ${(0.55 * pulse).toFixed(3)})`);
        g.addColorStop(1, `rgba(${rgbStr}, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(pt.sx, pt.sy, 1.8 * pt.scale, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${rgbStr}, ${(0.28 + pulse * 0.62).toFixed(3)})`;
      ctx.fill();
    }

    function drawInternalBranches(b, attnMlpLabelAlpha) {
      const steps = 24;
      const centerScale = project(b.cx, 0, 0).scale;

      // 1. Attention Branch (+Y)
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const x = b.attnStart + t * (b.attnEnd - b.attnStart);
        const arch = branchProfile(t);
        const p = project(x, 46 * arch, -11 * arch);
        if (i === 0) ctx.moveTo(p.sx, p.sy);
        else ctx.lineTo(p.sx, p.sy);
      }
      if (b.attnGlow > 0.04) {
        ctx.strokeStyle = `rgba(42, 186, 174, ${(0.22 * b.attnGlow).toFixed(3)})`;
        ctx.lineWidth = Math.max(3, 8 * centerScale);
        ctx.stroke();
      }
      ctx.strokeStyle = `rgba(58, 157, 150, ${(0.20 + b.attnGlow * 0.45).toFixed(3)})`;
      ctx.lineWidth = Math.max(1, (1.45 + b.attnGlow * 0.9) * centerScale);
      ctx.stroke();

      // 2. MLP Branch (-Y)
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const x = b.mlpStart + t * (b.mlpEnd - b.mlpStart);
        const arch = branchProfile(t);
        const p = project(x, -46 * arch, 11 * arch);
        if (i === 0) ctx.moveTo(p.sx, p.sy);
        else ctx.lineTo(p.sx, p.sy);
      }
      if (b.mlpGlow > 0.04) {
        ctx.strokeStyle = `rgba(74, 148, 178, ${(0.20 * b.mlpGlow).toFixed(3)})`;
        ctx.lineWidth = Math.max(3, 8 * centerScale);
        ctx.stroke();
      }
      ctx.strokeStyle = `rgba(95, 138, 168, ${(0.20 + b.mlpGlow * 0.45).toFixed(3)})`;
      ctx.lineWidth = Math.max(1, (1.45 + b.mlpGlow * 0.9) * centerScale);
      ctx.stroke();

      drawJunctionDot(project(b.attnStart, 0, 0), b.attnGlow * 0.35, '58, 157, 150');
      drawJunctionDot(project(b.attnEnd, 0, 0), b.attnMergePulse, '36, 182, 170');
      drawJunctionDot(project(b.mlpStart, 0, 0), b.mlpGlow * 0.35, '95, 138, 168');
      drawJunctionDot(project(b.mlpEnd, 0, 0), b.mlpMergePulse, '74, 148, 178');

      if (attnMlpLabelAlpha > 0.01) {
        const attnApex = project((b.attnStart + b.attnEnd) / 2, 48, -11);
        const mlpApex = project((b.mlpStart + b.mlpEnd) / 2, -48, 11);

        ctx.font = `500 ${Math.max(10, 11 * attnApex.scale)}px ${MONO_FONT}`;
        ctx.textAlign = 'center';

        ctx.fillStyle = `rgba(58, 157, 150, ${(0.86 * attnMlpLabelAlpha).toFixed(3)})`;
        ctx.fillText('Attn', attnApex.sx, attnApex.sy - 10 * attnApex.scale);

        ctx.fillStyle = `rgba(86, 132, 164, ${(0.86 * attnMlpLabelAlpha).toFixed(3)})`;
        ctx.fillText('MLP', mlpApex.sx, mlpApex.sy + 17 * mlpApex.scale);
      }
    }

    // Subtle 3D cross-section rings when in Ch.3 'annotated' mode
    function drawAnnotatedMarkers() {
      if (mode !== 'annotated') return;

      const entries = Object.values(ANCHOR_COORDS);
      for (const item of entries) {
        // Draw vertical 3D ring around the residual stream bus at item.x
        const ringSteps = 28;
        const radius = 22;
        ctx.beginPath();
        for (let s = 0; s <= ringSteps; s++) {
          const ang = (s / ringSteps) * Math.PI * 2;
          const py = Math.cos(ang) * radius;
          const pz = Math.sin(ang) * radius;
          const pt = project(item.x, py, pz);
          if (s === 0) ctx.moveTo(pt.sx, pt.sy);
          else ctx.lineTo(pt.sx, pt.sy);
        }
        ctx.strokeStyle = `rgba(${item.rgb}, 0.58)`;
        ctx.lineWidth = 1.8;
        ctx.setLineDash([4, 3]);
        ctx.stroke();
        ctx.setLineDash([]);

        // Center anchor dot
        const center = project(item.x, 0, 0);
        ctx.beginPath();
        ctx.arc(center.sx, center.sy, 4.2 * center.scale, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${item.rgb}, 0.92)`;
        ctx.fill();
      }
    }

    function computeParticles() {
      for (const b of blocks) {
        b.attnGlow *= 0.88;
        b.mlpGlow *= 0.88;
        b.attnMergePulse *= 0.87;
        b.mlpMergePulse *= 0.87;
      }

      packetCenters = PACKET_OFFSETS.map((offset) => {
        const raw = STREAM_MIN_X - offset + elapsed * PACKET_SPEED;
        return STREAM_MIN_X + ((((raw - STREAM_MIN_X) % CYCLE_SPAN) + CYCLE_SPAN) % CYCLE_SPAN);
      });

      const list = [];

      for (const p of particles) {
        const rawX = p.baseX + elapsed * PACKET_SPEED;
        const x = STREAM_MIN_X + ((((rawX - STREAM_MIN_X) % CYCLE_SPAN) + CYCLE_SPAN) % CYCLE_SPAN);
        if (x > STREAM_MAX_X) continue;

        const alpha = edgeAlpha(x);
        if (alpha <= 0.01) continue;

        let drawX = x;
        let y = p.dy;
        let z = p.dz;
        let r = p.color.r, g = p.color.g, bCol = p.color.b;
        let brightness = 1.0;

        for (let i = 0; i < NUM_BLOCKS; i++) {
          const blk = blocks[i];
          if (x >= blk.x0 - 8 && x <= blk.x1 + 8) {
            if (x >= blk.attnStart && x <= blk.attnEnd) {
              const t = (x - blk.attnStart) / (blk.attnEnd - blk.attnStart);
              const arch = branchProfile(t);
              if (p.takeAttn[i]) {
                drawX = x - 7.5 * Math.sin(t * Math.PI);
                y = p.dy * (1 - 0.55 * arch) + (46 + p.branchScatterY[i]) * arch;
                z = p.dz * (1 - 0.55 * arch) + (-11 + p.branchScatterZ[i]) * arch;
                r = 28; g = 196; bCol = 184;
                brightness = 1.0 + 0.35 * arch;
                blk.attnGlow = Math.min(1, blk.attnGlow + 0.06);
                if (t > 0.82) blk.attnMergePulse = Math.min(1, blk.attnMergePulse + 0.09);
              } else {
                y = p.dy * (1 - 0.45 * arch) - 3.5 * arch;
                z = p.dz * (1 - 0.45 * arch) + 2.5 * arch;
                brightness = 1.0 - 0.25 * arch;
              }
            } else if (x >= blk.mlpStart && x <= blk.mlpEnd) {
              const t = (x - blk.mlpStart) / (blk.mlpEnd - blk.mlpStart);
              const arch = branchProfile(t);
              if (p.takeMlp[i]) {
                drawX = x - 7.5 * Math.sin(t * Math.PI);
                y = p.dy * (1 - 0.55 * arch) + (-46 + p.branchScatterY[i]) * arch;
                z = p.dz * (1 - 0.55 * arch) + (11 + p.branchScatterZ[i]) * arch;
                r = 62; g = 152; bCol = 194;
                brightness = 1.0 + 0.32 * arch;
                blk.mlpGlow = Math.min(1, blk.mlpGlow + 0.06);
                if (t > 0.82) blk.mlpMergePulse = Math.min(1, blk.mlpMergePulse + 0.09);
              } else {
                y = p.dy * (1 - 0.45 * arch) + 3.5 * arch;
                z = p.dz * (1 - 0.45 * arch) - 2.5 * arch;
                brightness = 1.0 - 0.25 * arch;
              }
            }
            break;
          }
        }

        const proj = project(drawX, y, z);
        list.push({
          x: drawX,
          sx: proj.sx,
          sy: proj.sy,
          scale: proj.scale,
          depth: proj.depth,
          radius: p.radius * proj.scale,
          glowStrength: p.glowStrength * brightness,
          alpha,
          r, g, bCol
        });
      }
      return list;
    }

    function drawParticle(pt) {
      const a = pt.alpha;
      const gs = Math.min(1.4, pt.glowStrength);

      const haloR = Math.max(3.2, pt.radius * 5.8);
      const grad = ctx.createRadialGradient(pt.sx, pt.sy, 0, pt.sx, pt.sy, haloR);
      grad.addColorStop(0, `rgba(${pt.r}, ${pt.g}, ${pt.bCol}, ${(0.52 * gs * a).toFixed(3)})`);
      grad.addColorStop(0.35, `rgba(${pt.r}, ${pt.g}, ${pt.bCol}, ${(0.20 * gs * a).toFixed(3)})`);
      grad.addColorStop(1, `rgba(${pt.r}, ${pt.g}, ${pt.bCol}, 0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(pt.sx, pt.sy, haloR, 0, Math.PI * 2);
      ctx.fill();

      const coreR = Math.max(0.65, pt.radius);
      ctx.fillStyle = `rgba(${pt.r}, ${pt.g}, ${pt.bCol}, ${(0.94 * a).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(pt.sx, pt.sy, coreR * 1.15, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = `rgba(242, 255, 254, ${(0.95 * a).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(pt.sx, pt.sy, coreR * 0.58, 0, Math.PI * 2);
      ctx.fill();
    }

    let lastTime = performance.now();

    function render(now) {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (mode === 'hidden') {
        hiddenTimer += dt;
        // Once CSS fade-out (0.45s) completes, pause heavy canvas redraws
        if (hiddenTimer > 0.55) {
          requestAnimationFrame(render);
          return;
        }
      } else {
        hiddenTimer = 0;
      }

      if (!userPaused) {
        elapsed += dt;
      }

      // Smooth damping interpolation (0.09 per frame per HANDOFF_SPEC)
      const damp = 0.09;
      cam.zoom += (targetCam.zoom - cam.zoom) * damp;
      cam.panX += (targetCam.panX - cam.panX) * damp;
      cam.panY += (targetCam.panY - cam.panY) * damp;
      cam.screenOffsetX += (targetCam.screenOffsetX - cam.screenOffsetX) * damp;
      cam.screenOffsetY += (targetCam.screenOffsetY - cam.screenOffsetY) * damp;

      const blockLabelAlpha = smoothstep(1.15, 1.45, cam.zoom);
      const attnMlpLabelAlpha = smoothstep(1.50, 1.90, cam.zoom);

      ctx.clearRect(0, 0, width, height);

      const activeParticles = computeParticles();
      const buckets = Array.from({ length: NUM_BLOCKS * 2 + 1 }, () => []);
      for (const pt of activeParticles) {
        if (pt.x < blocks[0].x0) {
          buckets[0].push(pt);
        } else if (pt.x > blocks[NUM_BLOCKS - 1].x1) {
          buckets[NUM_BLOCKS * 2].push(pt);
        } else {
          let placed = false;
          for (let i = 0; i < NUM_BLOCKS; i++) {
            if (pt.x >= blocks[i].x0 && pt.x <= blocks[i].x1) {
              buckets[i * 2 + 1].push(pt);
              placed = true;
              break;
            }
            if (i < NUM_BLOCKS - 1 && pt.x > blocks[i].x1 && pt.x < blocks[i + 1].x0) {
              buckets[i * 2 + 2].push(pt);
              placed = true;
              break;
            }
          }
          if (!placed) buckets[0].push(pt);
        }
      }

      // 1. Entry stream
      drawStreamSegment(STREAM_MIN_X, blocks[0].x0, 16);
      buckets[0].sort((a, b) => b.depth - a.depth).forEach(drawParticle);

      // 2. Blocks & Inter-block gaps
      for (let i = 0; i < NUM_BLOCKS; i++) {
        const blk = blocks[i];
        const { backFaces, frontFaces } = getBlockFaces(blk);

        for (const f of backFaces) {
          drawPoly(f.pts, f.tint, 'rgba(148, 163, 184, 0.22)', 1);
        }

        drawStreamSegment(blk.x0, blk.x1, 12);
        drawInternalBranches(blk, attnMlpLabelAlpha);

        buckets[i * 2 + 1].sort((a, b) => b.depth - a.depth).forEach(drawParticle);

        const isCenter = i === Math.floor(NUM_BLOCKS / 2);
        const edgeStroke = isCenter
          ? 'rgba(58, 157, 150, 0.38)'
          : 'rgba(148, 163, 184, 0.32)';
        for (const f of frontFaces) {
          drawPoly(f.pts, f.tint, edgeStroke, 1.15);
        }

        if (blockLabelAlpha > 0.01) {
          const labelPt = project(blk.cx, -BLOCK_H / 2 - 18, 0);
          ctx.font = `500 ${Math.max(10, 11.5 * labelPt.scale)}px ${MONO_FONT}`;
          ctx.textAlign = 'center';
          const alphaVal = (isCenter ? 0.88 : 0.68) * blockLabelAlpha;
          ctx.fillStyle = isCenter
            ? `rgba(58, 157, 150, ${alphaVal.toFixed(3)})`
            : `rgba(100, 116, 139, ${alphaVal.toFixed(3)})`;
          ctx.fillText(`Block ${i + 1}`, labelPt.sx, labelPt.sy);
        }

        if (i < NUM_BLOCKS - 1) {
          drawStreamSegment(blk.x1, blocks[i + 1].x0, 8);
          buckets[i * 2 + 2].sort((a, b) => b.depth - a.depth).forEach(drawParticle);
        }
      }

      // 3. Exit stream
      drawStreamSegment(blocks[NUM_BLOCKS - 1].x1, STREAM_MAX_X, 16);
      buckets[NUM_BLOCKS * 2].sort((a, b) => b.depth - a.depth).forEach(drawParticle);

      // 4. Ch.3 surgical markers on bus
      drawAnnotatedMarkers();

      if (typeof frameListener === 'function') {
        frameListener({
          zoom: cam.zoom,
          mode,
          paused: userPaused,
          anchors: getAnchorScreenPoints()
        });
      }

      requestAnimationFrame(render);
    }

    function getAnchorScreenPoints() {
      return {
        probing:  project(ANCHOR_COORDS.probing.x,  -20, 0),
        steering: project(ANCHOR_COORDS.steering.x, -20, 0),
        sae:      project(ANCHOR_COORDS.sae.x,      -20, 0)
      };
    }

    requestAnimationFrame(render);

    return {
      setSceneState(nextMode, cameraPreset) {
        mode = nextMode || 'stage';
        if (cameraPreset) {
          targetCam.zoom = cameraPreset.zoom ?? 1.0;
          targetCam.panX = cameraPreset.panX ?? 0;
          targetCam.panY = cameraPreset.panY ?? 0;
          targetCam.screenOffsetX = cameraPreset.screenOffsetX ?? 0;
          targetCam.screenOffsetY = cameraPreset.screenOffsetY ?? 0;
        }
      },
      togglePause() {
        userPaused = !userPaused;
        return userPaused;
      },
      isPaused() {
        return userPaused;
      },
      getZoom() {
        return cam.zoom;
      },
      getAnchorScreenPoints,
      setFrameListener(fn) {
        frameListener = fn;
      }
    };
  }

  window.StageCanvas = { create: createStageCanvas };
})();
