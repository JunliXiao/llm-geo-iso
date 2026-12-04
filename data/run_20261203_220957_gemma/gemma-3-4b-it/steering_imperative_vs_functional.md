# Cross-Lingual Activation Steering 評估報告

- **Run ID**: `run_20261203_220957`
- **目標模型**: `gemma-3-4b-it` (`num_layers=34`, `d_model=2560`)
- **Steering 軸向**: `imperative_vs_functional`
- **注入層級**: `Layer 31` (`rel_depth=0.939`)
- **掃描係數**: `[0.0, 0.05, 0.1, 0.15, 0.25, 0.4]`
- **MAX_NEW_TOKENS**: `160`

---

## Prompt: `count_matching_prefixes`

### $\alpha = 0.0$ (純程式分數: 4 | 原始分數: 4 | 不重複 API: 4 | javac: ✅ 通過 | tokens: 68 / 正常結束)

**生成程式碼:**
```java
        if (items == null || prefix == null) {
            return 0;
        }

        return items.stream()
                .filter(item -> item != null && item.startsWith(prefix))
                .collect(Collectors.toList())
                .size();
    }
}
```

### $\alpha = 0.05$ (純程式分數: 4 | 原始分數: 4 | 不重複 API: 4 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        if (items == null || prefix == null) {
            return 0;
        }

        return items.stream()
                .filter(item -> item != null && item.startsWith(prefix))
                .collect(Collectors.toList())
                .size();
    }
}
```

### $\alpha = 0.1$ (純程式分數: 4 | 原始分數: 4 | 不重複 API: 4 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        if (items == null || prefix == null) {
            return 0;
        }

        return items.stream()
                .filter(item -> item != null && item.startsWith(prefix))
                .collect(Collectors.toList())
                .size();
    }
}
```

### $\alpha = 0.15$ (純程式分數: 4 | 原始分數: 4 | 不重複 API: 4 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmphjjaglcr/SteeredOutput.java:15: error: cannot find symbol
                .collect(Collectors.toList().size());
                                            ^
  symbol:   method size()
  location: interface Collector<Object,CAP#1,List<Object>>
  where CAP#1 is a fresh type-variable:
    CAP#1 extends Object from capture of ?
1 error
```

**生成程式碼:**
```java
        if (items == null || prefix == null) {
            return 0;
        }

        return items.stream()
                .filter(item -> item != null && item.startsWith(prefix))
                .collect(Collectors.toList().size());
    }
}
```

### $\alpha = 0.25$ (純程式分數: 4 | 原始分數: 4 | 不重複 API: 4 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmp00unbud4/SteeredOutput.java:15: error: cannot find symbol
                .collect(Collectors.toList().size());
                                            ^
  symbol:   method size()
  location: interface Collector<Object,CAP#1,List<Object>>
  where CAP#1 is a fresh type-variable:
    CAP#1 extends Object from capture of ?
1 error
```

**生成程式碼:**
```java
        if (items == null || items.isEmpty()) {
            return 0;
        }

        return items.stream()
                .filter(item -> item != null && item.startsWith(prefix))
                .collect(Collectors.toList().size());
    }
}
```

### $\alpha = 0.4$ (純程式分數: 4 | 原始分數: 4 | 不重複 API: 4 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmp6g7eax6i/SteeredOutput.java:15: error: cannot find symbol
                .collect(Collectors.toList().size());
                                            ^
  symbol:   method size()
  location: interface Collector<Object,CAP#1,List<Object>>
  where CAP#1 is a fresh type-variable:
    CAP#1 extends Object from capture of ?
1 error
```

**生成程式碼:**
```java
        if (items == null || items.isEmpty()) {
            return 0;
        }

        return items.stream()
                .filter(item -> item != null && item.startsWith(prefix))
                .collect(Collectors.toList().size());
    }
}
```

## Prompt: `filter_even_squares`

### $\alpha = 0.0$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n % 2 == 0)
                .map(n -> n * n)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.05$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n % 2 == 0)
                .map(n -> n * n)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.1$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n % 2 == 0)
                .map(n -> n * n)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.15$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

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
                .filter(number -> number % 2 == 0)
                .map(number -> number * number)
                .collect(Collectors.toList());
    }
}
```

## Prompt: `sum_positive_numbers`

### $\alpha = 0.0$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        if (numbers == null || numbers.isEmpty()) {
            return 0.0;
        }

        return numbers.stream()
                .filter(number -> number > 0.0)
                .mapToDouble(Double::doubleValue)
                .sum();
    }
}
```

### $\alpha = 0.05$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        if (numbers == null || numbers.isEmpty()) {
            return 0.0;
        }

        return numbers.stream()
                .filter(number -> number > 0.0)
                .mapToDouble(Double::doubleValue)
                .sum();
    }
}
```

### $\alpha = 0.1$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        if (numbers == null || numbers.isEmpty()) {
            return 0.0;
        }

        return numbers.stream()
                .filter(number -> number > 0.0)
                .mapToDouble(Double::doubleValue)
                .sum();
    }
}
```

### $\alpha = 0.15$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        if (numbers == null || numbers.isEmpty()) {
            return 0.0;
        }

        return numbers.stream()
                .filter(number -> number > 0.0)
                .mapToDouble(Double::doubleValue)
                .sum();
    }
}
```

### $\alpha = 0.25$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        if (numbers == null || numbers.isEmpty()) {
            return 0.0;
        }

        return numbers.stream()
                .filter(number -> number > 0.0)
                .mapToDouble(Double::doubleValue)
                .sum();
    }
}
```

### $\alpha = 0.4$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        if (numbers == null || numbers.isEmpty()) {
            return 0.0;
        }

        return numbers.stream()
                .filter(number -> number > 0.0)
                .mapToDouble(Double::doubleValue)
                .sum();
    }
}
```

## Prompt: `transform_string_uppercase`

### $\alpha = 0.0$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 66 / 正常結束)

**生成程式碼:**
```java
        if (items == null) {
            return null;
        }

        return items.stream()
                .filter(s -> s != null && !s.isEmpty())
                .map(String::toUpperCase)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.05$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        if (items == null) {
            return null;
        }

        return items.stream()
                .filter(item -> item != null && !item.isEmpty())
                .map(String::toUpperCase)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.1$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        if (items == null) {
            return null;
        }

        return items.stream()
                .filter(item -> item != null && !item.isEmpty())
                .map(String::toUpperCase)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.15$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        if (items == null) {
            return null;
        }

        return items.stream()
                .filter(item -> item != null && !item.isEmpty())
                .map(String::toUpperCase)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.25$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        if (items == null) {
            return null;
        }

        return items.stream()
                .filter(item -> item != null && !item.isEmpty())
                .map(String::toUpperCase)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.4$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        return items.stream()
                .map(item -> item.trim().toUpperCase())
                .filter(item -> item.length() > 0)
                .collect(Collectors.toList());
    }
}
```
