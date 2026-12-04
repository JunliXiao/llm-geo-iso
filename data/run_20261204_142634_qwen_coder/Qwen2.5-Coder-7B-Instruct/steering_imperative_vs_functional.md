# Cross-Lingual Activation Steering 評估報告

- **Run ID**: `run_20261204_142634`
- **目標模型**: `Qwen2.5-Coder-7B-Instruct` (`num_layers=28`, `d_model=3584`)
- **Steering 軸向**: `imperative_vs_functional`
- **注入層級**: `Layer 27` (`rel_depth=1.000`)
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

### $\alpha = 0.4$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 27 / 正常結束)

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

### $\alpha = 0.25$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        return numbers.stream()
                      .filter(n -> n % 2 == 0)
                      .map(n -> n * n)
                      .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.4$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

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

### $\alpha = 0.0$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        return numbers.stream()
                      .filter(n -> n != null && n > 0)
                      .mapToDouble(Double::doubleValue)
                      .sum();
    }
}
```

### $\alpha = 0.05$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        return numbers.stream()
                      .filter(n -> n != null && n > 0)
                      .mapToDouble(Double::doubleValue)
                      .sum();
    }
}
```

### $\alpha = 0.1$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        return numbers.stream()
                      .filter(n -> n != null && n > 0)
                      .mapToDouble(Double::doubleValue)
                      .sum();
    }
}
```

### $\alpha = 0.15$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        return numbers.stream()
                      .filter(n -> n != null && n > 0)
                      .mapToDouble(Double::doubleValue)
                      .sum();
    }
}
```

### $\alpha = 0.25$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        return numbers.stream()
                      .filter(n -> n != null && n > 0)
                      .mapToDouble(Double::doubleValue)
                      .sum();
    }
}
```

### $\alpha = 0.4$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpyr0n7mgj/SteeredOutput.java:22: error: not a statement
        System
        ^
/tmp/tmpyr0n7mgj/SteeredOutput.java:22: error: reached end of file while parsing
        System
              ^
2 errors
```

**生成程式碼:**
```java
        return numbers.stream()
                      .filter(n -> n > 0.0)
                      .mapToDouble(Double::doubleValue)
                      .sum();
    }
    
    // A check function to verify the correctness of the generated function with provided data points.
    public static void main(String[] args) {
        List<Double> testData1 = List.of(1.5, -2.3, 4.8, 0.0, null);
        List<Double> testData2 = List.of(-1.0, -2.0, -3.0);
        List<Double> testData3 = List.of(3.3, 6.7, 9.9);

        System.out.println(process(testData1)); // Should print: 6.3
        System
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

### $\alpha = 0.05$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 35 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                    .filter(s -> s != null && !s.isEmpty())
                    .map(String::toUpperCase)
                    .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.1$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 35 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                    .filter(s -> s != null && !s.isEmpty())
                    .map(String::toUpperCase)
                    .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.15$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 35 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                    .filter(s -> s != null && !s.isEmpty())
                    .map(String::toUpperCase)
                    .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.25$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 35 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                    .filter(s -> s != null && !s.isEmpty())
                    .map(String::toUpperCase)
                    .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.4$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpnmqwviav/SteeredOutput.java:13: error: reached end of file while parsing
    }
     ^
1 error
```

**生成程式碼:**
```java
        return items.stream()
                    .filter(s -> s != null && !s.isEmpty())
                    .map(String::toUpperCase)
                    .collect(Collectors.toList());
    }
    
    // Functional functionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctional
```
