# Cross-Lingual Activation Steering 評估報告

- **Run ID**: `run_20261203_230801`
- **目標模型**: `Llama-3.2-3B` (`num_layers=28`, `d_model=3072`)
- **Steering 軸向**: `imperative_vs_functional`
- **注入層級**: `Layer 27` (`rel_depth=1.000`)
- **掃描係數**: `[0.0, 0.05, 0.1, 0.15, 0.25, 0.4]`
- **MAX_NEW_TOKENS**: `160`

---

## Prompt: `count_matching_prefixes`

### $\alpha = 0.0$ (純程式分數: 3 | 原始分數: 3 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 31 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> item != null)
                .filter(item -> item.startsWith(prefix))
                .count();
    }
}
```

### $\alpha = 0.05$ (純程式分數: 3 | 原始分數: 3 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 31 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> item != null)
                .filter(item -> item.startsWith(prefix))
                .count();
    }
}
```

### $\alpha = 0.1$ (純程式分數: 3 | 原始分數: 3 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 31 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> item != null)
                .filter(item -> item.startsWith(prefix))
                .count();
    }
}
```

### $\alpha = 0.15$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 26 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> item != null && item.startsWith(prefix))
                .count();
    }
}
```

### $\alpha = 0.25$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 26 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> item != null && item.startsWith(prefix))
                .count();
    }
}
```

### $\alpha = 0.4$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 26 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(s -> s != null && s.startsWith(prefix))
                .count();
    }
}
```

## Prompt: `filter_even_squares`

### $\alpha = 0.0$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 37 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n % 2 == 0)
                .map(n -> n * n)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.05$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 37 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n % 2 == 0)
                .map(n -> n * n)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.1$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 37 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n % 2 == 0)
                .map(n -> n * n)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.15$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 37 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n % 2 == 0)
                .map(n -> n * n)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.25$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 37 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n % 2 == 0)
                .map(n -> n * n)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.4$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 37 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n % 2 == 0)
                .map(n -> n * n)
                .collect(Collectors.toList());
    }
}
```

## Prompt: `sum_positive_numbers`

### $\alpha = 0.0$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 34 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n > 0.0)
                .mapToDouble(n -> n)
                .sum();
    }
}
```

### $\alpha = 0.05$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 34 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n > 0.0)
                .mapToDouble(n -> n)
                .sum();
    }
}
```

### $\alpha = 0.1$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 39 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n > 0.0)
                .map(n -> n)
                .collect(Collectors.summingDouble(n -> n));
    }
}
```

### $\alpha = 0.15$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 39 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n > 0.0)
                .map(n -> n)
                .collect(Collectors.summingDouble(n -> n));
    }
}
```

### $\alpha = 0.25$ (純程式分數: 6 | 原始分數: 6 | 不重複 API: 4 | javac: ✅ 通過 | tokens: 62 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n > 0.0)
                .map(n -> n)
                .filter(n -> n != null)
                .map(n -> n)
                .reduce(0.0, (a, b) -> a + b);
    }
}
```

### $\alpha = 0.4$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 28 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream().filter(n -> n > 0.0).mapToDouble(n -> n).sum();
    }
}
```

## Prompt: `transform_string_uppercase`

### $\alpha = 0.0$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 32 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> !item.isEmpty())
                .map(item -> item.toUpperCase())
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.05$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 32 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> !item.isEmpty())
                .map(item -> item.toUpperCase())
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.1$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 32 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> !item.isEmpty())
                .map(item -> item.toUpperCase())
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.15$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 32 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> !item.isEmpty())
                .map(item -> item.toUpperCase())
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.25$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 34 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(s -> !s.isEmpty())
                .map(s -> s.trim().toUpperCase())
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.4$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 34 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(s -> !s.isEmpty())
                .map(s -> s.trim().toUpperCase())
                .collect(Collectors.toList());
    }
}
```
