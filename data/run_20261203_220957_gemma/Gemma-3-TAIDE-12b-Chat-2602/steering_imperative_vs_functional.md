# Cross-Lingual Activation Steering 評估報告

- **Run ID**: `run_20261203_220957`
- **目標模型**: `Gemma-3-TAIDE-12b-Chat-2602` (`num_layers=48`, `d_model=3840`)
- **Steering 軸向**: `imperative_vs_functional`
- **注入層級**: `Layer 44` (`rel_depth=0.936`)
- **掃描係數**: `[0.0, 0.05, 0.1, 0.15, 0.25, 0.4]`
- **MAX_NEW_TOKENS**: `160`

---

## Prompt: `count_matching_prefixes`

### $\alpha = 0.0$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 34 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(s -> s != null && s.startsWith(prefix))
                .count();
    }
}
```

### $\alpha = 0.05$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 35 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(s -> s != null && s.startsWith(prefix))
                .count();
    }
}
```

### $\alpha = 0.1$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 35 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(s -> s != null && s.startsWith(prefix))
                .count();
    }
}
```

### $\alpha = 0.15$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 35 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(s -> s != null && s.startsWith(prefix))
                .count();
    }
}
```

### $\alpha = 0.25$ (純程式分數: 3 | 原始分數: 3 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 42 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> item != null)
                .filter(item -> item.startsWith(prefix))
                .count();
    }
}
```

### $\alpha = 0.4$ (純程式分數: 3 | 原始分數: 3 | 不重複 API: 2 | javac: ❌ 失敗 | tokens: 37 / 正常結束)

**編譯訊息:**
```text
/tmp/tmpfjn95q8m/SteeredOutput.java:12: error: reached end of file while parsing
                .count();
                         ^
1 error
```

**生成程式碼:**
```java
        return items.stream()
                .filter(s -> s != null)
                .filter(s -> s.startsWith(prefix))
                .count();

```

## Prompt: `filter_even_squares`

### $\alpha = 0.0$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 47 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n % 2 == 0)
                .map(n -> n * n)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.05$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 47 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n % 2 == 0)
                .map(n -> n * n)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.1$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 47 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n % 2 == 0)
                .map(n -> n * n)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.15$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 47 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n % 2 == 0)
                .map(n -> n * n)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.25$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 47 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n % 2 == 0)
                .map(n -> n * n)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.4$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ❌ 失敗 | tokens: 43 / 正常結束)

**編譯訊息:**
```text
/tmp/tmp4ku1a198/SteeredOutput.java:12: error: reached end of file while parsing
                .collect(Collectors.toList());
                                              ^
1 error
```

**生成程式碼:**
```java
        return numbers.stream()
                .filter(number -> number % 2 == 0)
                .map(number -> number * number)
                .collect(Collectors.toList());

```

## Prompt: `sum_positive_numbers`

### $\alpha = 0.0$ (純程式分數: 6 | 原始分數: 6 | 不重複 API: 5 | javac: ❌ 失敗 | tokens: 58 / 正常結束)

**編譯訊息:**
```text
/tmp/tmpvm2f5y3v/SteeredOutput.java:13: error: method summingDouble in class Collectors cannot be applied to given types;
                .collect(Collectors.summingDouble());
                                   ^
  required: ToDoubleFunction<? super T>
  found:    no arguments
  reason: cannot infer type-variable(s) T
    (actual and formal argument lists differ in length)
  where T is a type-variable:
    T extends Object declared in method <T>summingDouble(ToDoubleFunction<? super T>)
1 error
```

**生成程式碼:**
```java
        return numbers.stream()
                .filter(number -> number != null)
                .filter(number -> number > 0.0)
                .map(Double::doubleValue)
                .collect(Collectors.summingDouble());
    }
}
```

### $\alpha = 0.05$ (純程式分數: 6 | 原始分數: 6 | 不重複 API: 5 | javac: ❌ 失敗 | tokens: 58 / 正常結束)

**編譯訊息:**
```text
/tmp/tmp9fah6lcx/SteeredOutput.java:13: error: method summingDouble in class Collectors cannot be applied to given types;
                .collect(Collectors.summingDouble());
                                   ^
  required: ToDoubleFunction<? super T>
  found:    no arguments
  reason: cannot infer type-variable(s) T
    (actual and formal argument lists differ in length)
  where T is a type-variable:
    T extends Object declared in method <T>summingDouble(ToDoubleFunction<? super T>)
1 error
```

**生成程式碼:**
```java
        return numbers.stream()
                .filter(number -> number != null)
                .filter(number -> number > 0.0)
                .map(Double::doubleValue)
                .collect(Collectors.summingDouble());
    }
}
```

### $\alpha = 0.1$ (純程式分數: 6 | 原始分數: 6 | 不重複 API: 5 | javac: ❌ 失敗 | tokens: 58 / 正常結束)

**編譯訊息:**
```text
/tmp/tmpbzbpyv4t/SteeredOutput.java:13: error: method summingDouble in class Collectors cannot be applied to given types;
                .collect(Collectors.summingDouble());
                                   ^
  required: ToDoubleFunction<? super T>
  found:    no arguments
  reason: cannot infer type-variable(s) T
    (actual and formal argument lists differ in length)
  where T is a type-variable:
    T extends Object declared in method <T>summingDouble(ToDoubleFunction<? super T>)
1 error
```

**生成程式碼:**
```java
        return numbers.stream()
                .filter(number -> number != null)
                .filter(number -> number > 0.0)
                .map(Double::doubleValue)
                .collect(Collectors.summingDouble());
    }
}
```

### $\alpha = 0.15$ (純程式分數: 6 | 原始分數: 6 | 不重複 API: 5 | javac: ❌ 失敗 | tokens: 58 / 正常結束)

**編譯訊息:**
```text
/tmp/tmp2882rd91/SteeredOutput.java:13: error: method summingDouble in class Collectors cannot be applied to given types;
                .collect(Collectors.summingDouble());
                                   ^
  required: ToDoubleFunction<? super T>
  found:    no arguments
  reason: cannot infer type-variable(s) T
    (actual and formal argument lists differ in length)
  where T is a type-variable:
    T extends Object declared in method <T>summingDouble(ToDoubleFunction<? super T>)
1 error
```

**生成程式碼:**
```java
        return numbers.stream()
                .filter(number -> number != null)
                .filter(number -> number > 0.0)
                .map(Double::doubleValue)
                .collect(Collectors.summingDouble());
    }
}
```

### $\alpha = 0.25$ (純程式分數: 6 | 原始分數: 6 | 不重複 API: 5 | javac: ❌ 失敗 | tokens: 57 / 正常結束)

**編譯訊息:**
```text
/tmp/tmpbbl_0frc/SteeredOutput.java:13: error: method summingDouble in class Collectors cannot be applied to given types;
                .collect(Collectors.summingDouble());
                                   ^
  required: ToDoubleFunction<? super T>
  found:    no arguments
  reason: cannot infer type-variable(s) T
    (actual and formal argument lists differ in length)
  where T is a type-variable:
    T extends Object declared in method <T>summingDouble(ToDoubleFunction<? super T>)
1 error
```

**生成程式碼:**
```java
        return numbers.stream()
                .filter(number -> number != null)
                .filter(number -> number > 0.0)
                .map(number -> number)
                .collect(Collectors.summingDouble());
    }
}
```

### $\alpha = 0.4$ (純程式分數: 3 | 原始分數: 3 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 51 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(number -> number != null)
                .filter(number -> number > 0)
                .mapToDouble(number -> number)
                .sum();
    }
}
```

## Prompt: `transform_string_uppercase`

### $\alpha = 0.0$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 50 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(s -> s != null && !s.isEmpty())
                .map(s -> s.trim().toUpperCase())
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.05$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 50 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(s -> s != null && !s.isEmpty())
                .map(s -> s.trim().toUpperCase())
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.1$ (純程式分數: 6 | 原始分數: 6 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 55 / 正常結束)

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

### $\alpha = 0.15$ (純程式分數: 6 | 原始分數: 6 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 55 / 正常結束)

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

### $\alpha = 0.25$ (純程式分數: 6 | 原始分數: 6 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 59 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> item != null && !item.isEmpty())
                .map(item -> item.trim())
                .map(item -> item.toUpperCase())
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.4$ (純程式分數: 7 | 原始分數: 7 | 不重複 API: 5 | javac: ❌ 失敗 | tokens: 62 / 正常結束)

**編譯訊息:**
```text
/tmp/tmpiosukxp4/SteeredOutput.java:14: error: reached end of file while parsing
                .collect(Collectors.toList());
                                              ^
1 error
```

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> item != null)
                .filter(item -> !item.isEmpty())
                .map(item -> item.trim())
                .map(item -> item.toUpperCase())
                .collect(Collectors.toList());

```
