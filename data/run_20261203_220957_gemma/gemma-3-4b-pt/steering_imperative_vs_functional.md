# Cross-Lingual Activation Steering 評估報告

- **Run ID**: `run_20261203_220957`
- **目標模型**: `gemma-3-4b-pt` (`num_layers=34`, `d_model=2560`)
- **Steering 軸向**: `imperative_vs_functional`
- **注入層級**: `Layer 31` (`rel_depth=0.939`)
- **掃描係數**: `[0.0, 0.05, 0.1, 0.15, 0.25, 0.4]`
- **MAX_NEW_TOKENS**: `160`

---

## Prompt: `count_matching_prefixes`

### $\alpha = 0.0$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 35 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> item != null && item.startsWith(prefix))
                .count();
    }
}
```

### $\alpha = 0.05$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 25 / 正常結束)

**生成程式碼:**
```java
        return items.stream().filter(item -> item.startsWith(prefix)).count();
    }
}
```

### $\alpha = 0.1$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 25 / 正常結束)

**生成程式碼:**
```java
        return items.stream().filter(item -> item.startsWith(prefix)).count();
    }
}
```

### $\alpha = 0.15$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 25 / 正常結束)

**生成程式碼:**
```java
        return items.stream().filter(s -> s.startsWith(prefix)).count();
    }
}
```

### $\alpha = 0.25$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 25 / 正常結束)

**生成程式碼:**
```java
        return items.stream().filter(s -> s.startsWith(prefix)).count();
    }
}
```

### $\alpha = 0.4$ (純程式分數: 4 | 原始分數: 4 | 不重複 API: 4 | javac: ✅ 通過 | tokens: 42 / 正常結束)

**生成程式碼:**
```java
        return items.stream().filter(item -> item.startsWith(prefix)).map(String::length).reduce((a, b) -> a + b).get();
    }
}
```

## Prompt: `filter_even_squares`

### $\alpha = 0.0$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 48 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n % 2 == 0)
                .map(n -> n * n)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.05$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 48 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n % 2 == 0)
                .map(n -> n * n)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.1$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 48 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n % 2 == 0)
                .map(n -> n * n)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.15$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 48 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n % 2 == 0)
                .map(n -> n * n)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.25$ (純程式分數: 3 | 原始分數: 3 | 不重複 API: 3 | javac: ✅ 通過 | tokens: 44 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(x -> x % 2 == 0)
                .map(x -> x * x)
                .toList();
    }
}
```

### $\alpha = 0.4$ (純程式分數: 3 | 原始分數: 3 | 不重複 API: 3 | javac: ✅ 通過 | tokens: 35 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream().filter(x -> x % 2 == 0).map(x -> x * x).toList();
    }
}
```

## Prompt: `sum_positive_numbers`

### $\alpha = 0.0$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 44 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n > 0.0)
                .mapToDouble(Double::doubleValue)
                .sum();
    }
}
```

### $\alpha = 0.05$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 44 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(number -> number > 0.0)
                .mapToDouble(Double::doubleValue)
                .sum();
    }
}
```

### $\alpha = 0.1$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 43 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(number -> number > 0.0)
                .mapToDouble(number -> number)
                .sum();
    }
}
```

### $\alpha = 0.15$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 34 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream().filter(x -> x > 0.0).mapToDouble(x -> x).sum();
    }
}
```

### $\alpha = 0.25$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 34 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream().filter(x -> x > 0.0).mapToDouble(x -> x).sum();
    }
}
```

### $\alpha = 0.4$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 34 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream().filter(x -> x > 0.0).mapToDouble(x -> x).sum();
    }
}
```

## Prompt: `transform_string_uppercase`

### $\alpha = 0.0$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 47 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> item != null && !item.isEmpty())
                .map(String::toUpperCase)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.05$ (純程式分數: 6 | 原始分數: 6 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 52 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .map(String::trim)
                .filter(s -> !s.isEmpty())
                .map(String::toUpperCase)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.1$ (純程式分數: 6 | 原始分數: 6 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 52 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .map(String::trim)
                .filter(s -> !s.isEmpty())
                .map(String::toUpperCase)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.15$ (純程式分數: 6 | 原始分數: 6 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 52 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .map(String::trim)
                .filter(s -> !s.isEmpty())
                .map(String::toUpperCase)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.25$ (純程式分數: 4 | 原始分數: 4 | 不重複 API: 3 | javac: ✅ 通過 | tokens: 48 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .map(String::trim)
                .filter(s -> !s.equals(""))
                .map(String::toUpperCase)
                .toList();
    }
}
```

### $\alpha = 0.4$ (純程式分數: 4 | 原始分數: 4 | 不重複 API: 3 | javac: ✅ 通過 | tokens: 37 / 正常結束)

**生成程式碼:**
```java
        return items.stream().map(String::trim).map(String::toUpperCase).filter(str -> !str.equals("")).toList();
    }
}
```
