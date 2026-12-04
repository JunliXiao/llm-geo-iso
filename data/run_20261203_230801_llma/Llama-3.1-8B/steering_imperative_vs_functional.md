# Cross-Lingual Activation Steering 評估報告

- **Run ID**: `run_20261203_230801`
- **目標模型**: `Llama-3.1-8B` (`num_layers=32`, `d_model=4096`)
- **Steering 軸向**: `imperative_vs_functional`
- **注入層級**: `Layer 30` (`rel_depth=0.968`)
- **掃描係數**: `[0.0, 0.05, 0.1, 0.15, 0.25, 0.4]`
- **MAX_NEW_TOKENS**: `160`

---

## Prompt: `count_matching_prefixes`

### $\alpha = 0.0$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 26 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> item != null && item.startsWith(prefix))
                .count();
    }
}
```

### $\alpha = 0.05$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 26 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> item != null && item.startsWith(prefix))
                .count();
    }
}
```

### $\alpha = 0.1$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 26 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> item != null && item.startsWith(prefix))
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
                .filter(item -> item != null && item.startsWith(prefix))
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

### $\alpha = 0.4$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 31 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream().filter(x -> x % 2 == 0).map(x -> x * x).collect(Collectors.toList());
    }
}
```

## Prompt: `sum_positive_numbers`

### $\alpha = 0.0$ (純程式分數: 3 | 原始分數: 3 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 43 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(x -> x > 0.0)
                .filter(x -> x != null)
                .mapToDouble(x -> x)
                .sum();
    }
}
```

### $\alpha = 0.05$ (純程式分數: 3 | 原始分數: 3 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 43 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(number -> number > 0.0)
                .filter(number -> number != null)
                .mapToDouble(number -> number)
                .sum();
    }
}
```

### $\alpha = 0.1$ (純程式分數: 3 | 原始分數: 3 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 43 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(number -> number > 0.0)
                .filter(number -> number != null)
                .mapToDouble(number -> number)
                .sum();
    }
}
```

### $\alpha = 0.15$ (純程式分數: 3 | 原始分數: 3 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 43 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(number -> number > 0.0)
                .filter(number -> number != null)
                .mapToDouble(number -> number)
                .sum();
    }
}
```

### $\alpha = 0.25$ (純程式分數: 3 | 原始分數: 3 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 43 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(number -> number > 0.0)
                .filter(number -> number != null)
                .mapToDouble(number -> number)
                .sum();
    }
}
```

### $\alpha = 0.4$ (純程式分數: 4 | 原始分數: 4 | 不重複 API: 3 | javac: ✅ 通過 | tokens: 48 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(x -> x > 0.0)
                .filter(x -> x != null)
                .reduce(0.0, (x, y) -> x + y);
    }
}
```

## Prompt: `transform_string_uppercase`

### $\alpha = 0.0$ (純程式分數: 6 | 原始分數: 6 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 42 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(s -> s != null && !s.isEmpty())
                .map(String::toUpperCase)
                .map(String::trim)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.05$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 38 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> item != null && !item.isEmpty())
                .map(item -> item.trim().toUpperCase())
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.1$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 38 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> item != null && !item.isEmpty())
                .map(item -> item.trim().toUpperCase())
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.15$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 38 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> item != null && !item.isEmpty())
                .map(item -> item.trim().toUpperCase())
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.25$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 38 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> item != null && !item.isEmpty())
                .map(item -> item.trim().toUpperCase())
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.4$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 38 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> item != null && !item.isEmpty())
                .map(item -> item.trim().toUpperCase())
                .collect(Collectors.toList());
    }
}
```
