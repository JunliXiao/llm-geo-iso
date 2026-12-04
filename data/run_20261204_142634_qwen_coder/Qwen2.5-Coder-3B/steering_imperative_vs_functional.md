# Cross-Lingual Activation Steering 評估報告

- **Run ID**: `run_20261204_142634`
- **目標模型**: `Qwen2.5-Coder-3B` (`num_layers=36`, `d_model=2048`)
- **Steering 軸向**: `imperative_vs_functional`
- **注入層級**: `Layer 34` (`rel_depth=0.971`)
- **掃描係數**: `[0.0, 0.05, 0.1, 0.15, 0.25, 0.4]`
- **MAX_NEW_TOKENS**: `160`

---

## Prompt: `count_matching_prefixes`

### $\alpha = 0.0$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 26 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(s -> s != null && s.startsWith(prefix))
                .count();
    }
}
```

### $\alpha = 0.05$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 26 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(s -> s != null && s.startsWith(prefix))
                .count();
    }
}
```

### $\alpha = 0.1$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 26 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(s -> s != null && s.startsWith(prefix))
                .count();
    }
}
```

### $\alpha = 0.15$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 22 / 正常結束)

**生成程式碼:**
```java
        return items.stream().filter(s -> s != null && s.startsWith(prefix)).count();
    }
}
```

### $\alpha = 0.25$ (純程式分數: 3 | 原始分數: 3 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 31 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(s -> s.startsWith(prefix))
                .filter(s -> s != null)
                .count();
    }
}
```

### $\alpha = 0.4$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 18 / 正常結束)

**生成程式碼:**
```java
        return items.stream().filter(s -> s.startsWith(prefix)).count();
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

### $\alpha = 0.25$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ❌ 失敗 | tokens: 45 / 正常結束)

**編譯訊息:**
```text
/tmp/tmpz66kug09/SteeredOutput.java:10: error: cannot find symbol
                .filter(n -> n % 2 ==  functional_programming_101.even)
                                       ^
  symbol:   variable functional_programming_101
  location: class filter_even_squares
1 error
```

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n % 2 ==  functional_programming_101.even)
                .map(n -> n * n)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.4$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpinblmnbf/SteeredOutput.java:10: error: reached end of file while parsing
                .filter(x -> x % 2 ==  functional.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.F
                                                                                                                                                                                                                                                                                                                                                                                                                      ^
1 error
```

**生成程式碼:**
```java
        return numbers.stream()
                .filter(x -> x % 2 ==  functional.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.FUNC.F
```

## Prompt: `sum_positive_numbers`

### $\alpha = 0.0$ (純程式分數: 4 | 原始分數: 4 | 不重複 API: 4 | javac: ✅ 通過 | tokens: 32 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n > 0.0)
                .collect(Collectors.summingDouble(Double::doubleValue));
    }
}
```

### $\alpha = 0.05$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 34 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(x -> x > 0.0)
                .mapToDouble(x -> x)
                .sum();
    }
}
```

### $\alpha = 0.1$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 34 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(x -> x > 0.0)
                .mapToDouble(x -> x)
                .sum();
    }
}
```

### $\alpha = 0.15$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 34 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(x -> x > 0.0)
                .mapToDouble(x -> x)
                .sum();
    }
}
```

### $\alpha = 0.25$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ❌ 失敗 | tokens: 28 / 正常結束)

**編譯訊息:**
```text
/tmp/tmpyvf6ikm0/SteeredOutput.java:9: error: cannot find symbol
        return numbers.stream().filter(x -> x >  FunctionalUtils.ZERO).mapToDouble(x -> x).sum();
                                                 ^
  symbol:   variable FunctionalUtils
  location: class sum_positive_numbers
1 error
```

**生成程式碼:**
```java
        return numbers.stream().filter(x -> x >  FunctionalUtils.ZERO).mapToDouble(x -> x).sum();
    }
}
```

### $\alpha = 0.4$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ❌ 失敗 | tokens: 28 / 正常結束)

**編譯訊息:**
```text
/tmp/tmp528ge9wc/SteeredOutput.java:9: error: cannot find symbol
        return numbers.stream().filter(x -> x >  FunctionalUtils.ZERO).mapToDouble(x -> x).sum();
                                                 ^
  symbol:   variable FunctionalUtils
  location: class sum_positive_numbers
1 error
```

**生成程式碼:**
```java
        return numbers.stream().filter(x -> x >  FunctionalUtils.ZERO).mapToDouble(x -> x).sum();
    }
}
```

## Prompt: `transform_string_uppercase`

### $\alpha = 0.0$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 35 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(s -> s != null && !s.isEmpty())
                .map(String::toUpperCase)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.05$ (純程式分數: 6 | 原始分數: 6 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 42 / 正常結束)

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

### $\alpha = 0.1$ (純程式分數: 6 | 原始分數: 6 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 42 / 正常結束)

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

### $\alpha = 0.15$ (純程式分數: 6 | 原始分數: 6 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 42 / 正常結束)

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

### $\alpha = 0.25$ (純程式分數: 6 | 原始分數: 6 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 42 / 正常結束)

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

### $\alpha = 0.4$ (純程式分數: 6 | 原始分數: 6 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 42 / 正常結束)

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
