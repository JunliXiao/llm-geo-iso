# Cross-Lingual Activation Steering 評估報告

- **Run ID**: `run_20261204_142634`
- **目標模型**: `Qwen2.5-Coder-3B-Instruct` (`num_layers=36`, `d_model=2048`)
- **Steering 軸向**: `imperative_vs_functional`
- **注入層級**: `Layer 34` (`rel_depth=0.971`)
- **掃描係數**: `[0.0, 0.05, 0.1, 0.15, 0.25, 0.4]`
- **MAX_NEW_TOKENS**: `160`

---

## Prompt: `count_matching_prefixes`

### $\alpha = 0.0$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> item != null && item.startsWith(prefix))
                .count();
    }

    public static void main(String[] args) {
        List<String> items = List.of("apple", "banana", "apricot", "cherry", "avocado");
        String prefix = "a";
        long count = process(items, prefix);
        System.out.println(count); // Output: 4
    }
}
```

### $\alpha = 0.05$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> item != null && item.startsWith(prefix))
                .count();
    }

    public static void main(String[] args) {
        List<String> items = List.of("apple", "banana", "apricot", "cherry", "avocado");
        String prefix = "a";
        long count = process(items, prefix);
        System.out.println(count); // Output: 3
    }
}
```

### $\alpha = 0.1$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> item != null && item.startsWith(prefix))
                .count();
    }

    public static void main(String[] args) {
        List<String> items = List.of("apple", "banana", "apricot", "cherry", "avocado");
        String prefix = "a";
        long count = process(items, prefix);
        System.out.println(count); // Output: 3
    }
}
```

### $\alpha = 0.15$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> item != null && item.startsWith(prefix))
                .count();
    }

    public static void main(String[] args) {
        List<String> items = List.of("apple", "banana", "apricot", "cherry", "avocado");
        String prefix = "a";
        long count = process(items, prefix);
        System.out.println(count); // Output: 3
    }
}
```

### $\alpha = 0.25$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> item != null && item.startsWith(prefix))
                .count();
    }

    public static void main(String[] args) {
        List<String> items = List.of("apple", "banana", "apricot", "cherry", "avocado");
        String prefix = "a";
        long count = process(items, prefix);
        System.out.println(count);  // Output: 3
    }
}
```

### $\alpha = 0.4$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> item != null && item.startsWith(prefix))
                .count();
    }

    public static void main(String[] args) {
        List<String> items = List.of("apple", "banana", "apricot", "cherry", "blueberry");
        String prefix = "a";
        long count = process(items, prefix);
        System.out.println(count);  // Output: 3
    }
}
```

## Prompt: `filter_even_squares`

### $\alpha = 0.0$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 36 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n % 2 == 0)
                .map(n -> n * n)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.05$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 36 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n % 2 == 0)
                .map(n -> n * n)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.1$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 36 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n % 2 == 0)
                .map(n -> n * n)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.15$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 36 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n % 2 == 0)
                .map(n -> n * n)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.25$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 36 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n % 2 == 0)
                .map(n -> n * n)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.4$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 36 / 正常結束)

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

### $\alpha = 0.0$ (純程式分數: 4 | 原始分數: 4 | 不重複 API: 4 | javac: ✅ 通過 | tokens: 29 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n > 0)
                .collect(Collectors.summingDouble(Double::doubleValue));
    }
}
```

### $\alpha = 0.05$ (純程式分數: 4 | 原始分數: 4 | 不重複 API: 4 | javac: ✅ 通過 | tokens: 29 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n > 0)
                .collect(Collectors.summingDouble(Double::doubleValue));
    }
}
```

### $\alpha = 0.1$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n > 0)
                .mapToDouble(Double::doubleValue)
                .sum();
    }

    public static void main(String[] args) {
        List<Double> numbers = List.of(1.5, -2.3, 4.7, 0.0, 5.9);
        double sum = process(numbers);
        System.out.println("Sum of positive numbers: " + sum);
    }
}
```

### $\alpha = 0.15$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n > 0)
                .mapToDouble(Double::doubleValue)
                .sum();
    }

    public static void main(String[] args) {
        List<Double> numbers = List.of(1.5, -2.3, 4.7, 0.0, 5.9);
        double sum = process(numbers);
        System.out.println("Sum of positive numbers: " + sum);
    }
}
```

### $\alpha = 0.25$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n > 0.0)
                .mapToDouble(Double::doubleValue)
                .sum();
    }

    public static void main(String[] args) {
        List<Double> numbers = List.of(1.5, -2.3, 4.7, 0.0, 5.9);
        double sum = process(numbers);
        System.out.println("Sum of positive numbers: " + sum);
    }
}
```

### $\alpha = 0.4$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(x -> x > 0.0)
                .mapToDouble(Double::doubleValue)
                .sum();
    }

    public static void main(String[] args) {
        List<Double> numbers = List.of(1.5, -2.3, 4.7, 0.0, 3.1);
        double sum = process(numbers);
        System.out.println("Sum of positive numbers: " + sum);
    }
}
```

## Prompt: `transform_string_uppercase`

### $\alpha = 0.0$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 34 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(s -> s != null && !s.isEmpty())
                .map(String::toUpperCase)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.05$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 34 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(s -> s != null && !s.isEmpty())
                .map(String::toUpperCase)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.1$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 34 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(s -> s != null && !s.isEmpty())
                .map(String::toUpperCase)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.15$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 34 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(s -> s != null && !s.isEmpty())
                .map(String::toUpperCase)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.25$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 34 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(s -> s != null && !s.isEmpty())
                .map(String::toUpperCase)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.4$ (純程式分數: 6 | 原始分數: 6 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 41 / 正常結束)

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
