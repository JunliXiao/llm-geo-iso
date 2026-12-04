# Cross-Lingual Activation Steering 評估報告

- **Run ID**: `run_20261203_220957`
- **目標模型**: `gemma-3-12b-pt` (`num_layers=48`, `d_model=3840`)
- **Steering 軸向**: `imperative_vs_functional`
- **注入層級**: `Layer 45` (`rel_depth=0.957`)
- **掃描係數**: `[0.0, 0.05, 0.1, 0.15, 0.25, 0.4]`
- **MAX_NEW_TOKENS**: `160`

---

## Prompt: `count_matching_prefixes`

### $\alpha = 0.0$ (純程式分數: 6 | 原始分數: 6 | 不重複 API: 4 | javac: ✅ 通過 | tokens: 115 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(s -> s != null && s.startsWith(prefix))
                .count();
    }

    /**
     * Return the count of non-null strings in items that start with the given prefix.
     */
    public static long process2(List<String> items, String prefix) {
        return items.stream()
                .filter(s -> s != null && s.startsWith(prefix))
                .collect(Collectors.counting());
    }
}
```

### $\alpha = 0.05$ (純程式分數: 6 | 原始分數: 6 | 不重複 API: 4 | javac: ✅ 通過 | tokens: 115 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(s -> s != null && s.startsWith(prefix))
                .count();
    }

    /**
     * Return the count of non-null strings in items that start with the given prefix.
     */
    public static long process2(List<String> items, String prefix) {
        return items.stream()
                .filter(s -> s != null && s.startsWith(prefix))
                .collect(Collectors.counting());
    }
}
```

### $\alpha = 0.1$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 35 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> item != null && item.startsWith(prefix))
                .count();
    }
}
```

### $\alpha = 0.15$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 35 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> item != null && item.startsWith(prefix))
                .count();
    }
}
```

### $\alpha = 0.25$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 35 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> item != null && item.startsWith(prefix))
                .count();
    }
}
```

### $\alpha = 0.4$ (純程式分數: 0 | 原始分數: 0 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmp7gqq48wz/SteeredOutput.java:9: error: reached end of file while parsing
        return functionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctional
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           ^
1 error
```

**生成程式碼:**
```java
        return functionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctional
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

### $\alpha = 0.25$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 48 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n % 2 == 0)
                .map(n -> n * n)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.4$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmppe5ia52r/SteeredOutput.java:10: error: reached end of file while parsing
                .filter(FunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctional
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          ^
1 error
```

**生成程式碼:**
```java
        return numbers.stream()
                .filter(FunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctional
```

## Prompt: `sum_positive_numbers`

### $\alpha = 0.0$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 48 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(number -> number != null && number > 0.0)
                .mapToDouble(Double::doubleValue)
                .sum();
    }
}
```

### $\alpha = 0.05$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 48 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(number -> number != null && number > 0.0)
                .mapToDouble(Double::doubleValue)
                .sum();
    }
}
```

### $\alpha = 0.1$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 48 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(number -> number != null && number > 0.0)
                .mapToDouble(Double::doubleValue)
                .sum();
    }
}
```

### $\alpha = 0.15$ (純程式分數: 3 | 原始分數: 3 | 不重複 API: 3 | javac: ✅ 通過 | tokens: 44 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(number -> number != null && number > 0.0)
                .reduce(0.0, Double::sum);
    }
}
```

### $\alpha = 0.25$ (純程式分數: 3 | 原始分數: 3 | 不重複 API: 3 | javac: ✅ 通過 | tokens: 50 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(number -> number != null && number > 0.0)
                .reduce(0.0, (acc, number) -> acc + number);
    }
}
```

### $\alpha = 0.4$ (純程式分數: 0 | 原始分數: 0 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpkpl3uq4q/SteeredOutput.java:9: error: reached end of file while parsing
        return reduceFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctional
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       ^
1 error
```

**生成程式碼:**
```java
        return reduceFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctional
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

### $\alpha = 0.05$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 47 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> item != null && !item.isEmpty())
                .map(String::toUpperCase)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.1$ (純程式分數: 6 | 原始分數: 6 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 56 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> item != null && !item.isEmpty())
                .map(String::trim)
                .map(String::toUpperCase)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.15$ (純程式分數: 6 | 原始分數: 6 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 56 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> item != null && !item.isEmpty())
                .map(String::trim)
                .map(String::toUpperCase)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.25$ (純程式分數: 6 | 原始分數: 6 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 58 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> item != null && !item.trim().isEmpty())
                .map(String::trim)
                .map(String::toUpperCase)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.4$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpa7viqr3q/SteeredOutput.java:10: error: reached end of file while parsing
                .filter(FunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctional
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          ^
1 error
```

**生成程式碼:**
```java
        return items.stream()
                .filter(FunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctional
```
