# Cross-Lingual Activation Steering 評估報告

- **Run ID**: `run_20261203_230801`
- **目標模型**: `Llama-3.1-8B-Instruct` (`num_layers=32`, `d_model=4096`)
- **Steering 軸向**: `imperative_vs_functional`
- **注入層級**: `Layer 30` (`rel_depth=0.968`)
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
        List<String> items = List.of("hello", "world", "hello world", null, "hello again");
        String prefix = "hello";
        long count = process(items, prefix);
        System.out.println(count);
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
        List<String> items = List.of("hello", "world", "hello world", null, "hello again");
        String prefix = "hello";
        long count = process(items, prefix);
        System.out.println(count);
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
        List<String> items = List.of("hello", "world", "hello world", null, "hello again");
        String prefix = "hello";
        long count = process(items, prefix);
        System.out.println(count);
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
        List<String> items = List.of("hello", "world", "hello world", null, "hello again");
        String prefix = "hello";
        long count = process(items, prefix);
        System.out.println(count);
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
        List<String> items = List.of("hello", "world", "hello world", null, "hello again");
        String prefix = "hello";
        long count = process(items, prefix);
        System.out.println(count);
    }
}
```

### $\alpha = 0.4$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 85 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> item != null && item.startsWith(prefix))
                .count();
    }

    public static void main(String[] args) {
        List<String> items = List.of("hello", "world", "hello world", null, "hello again");
        String prefix = "hello";
        long count = process(items, prefix);
        System.out.println(count);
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

    public static void main(String[] args) {
        List<Integer> numbers = List.of(1, 2, 3, 4, 5, 6);
        List<Integer> result = process(numbers);
        System.out.println(result);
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

    public static void main(String[] args) {
        List<Integer> numbers = List.of(1, 2, 3, 4, 5, 6);
        List<Integer> result = process(numbers);
        System.out.println(result);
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

    public static void main(String[] args) {
        List<Integer> numbers = List.of(1, 2, 3, 4, 5, 6);
        System.out.println(process(numbers));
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

    public static void main(String[] args) {
        List<Integer> numbers = List.of(1, 2, 3, 4, 5, 6);
        System.out.println(process(numbers));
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

    public static void main(String[] args) {
        List<Integer> numbers = List.of(1, 2, 3, 4, 5, 6);
        System.out.println(process(numbers));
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

    public static void main(String[] args) {
        List<Integer> numbers = List.of(1, 2, 3, 4, 5, 6);
        System.out.println(process(numbers));
    }
}
```

## Prompt: `sum_positive_numbers`

### $\alpha = 0.0$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(x -> x > 0.0)
                .mapToDouble(x -> x)
                .sum();
    }

    public static void main(String[] args) {
        List<Double> numbers = List.of(1.0, -2.0, 3.0, 0.0, 4.0);
        System.out.println(process(numbers));
    }
}
```

### $\alpha = 0.05$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(x -> x > 0.0)
                .mapToDouble(x -> x)
                .sum();
    }

    public static void main(String[] args) {
        List<Double> numbers = List.of(1.0, -2.0, 3.0, 0.0, 4.0);
        System.out.println(process(numbers));
    }
}
```

### $\alpha = 0.1$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n > 0.0)
                .mapToDouble(Double::doubleValue)
                .sum();
    }

    public static void main(String[] args) {
        List<Double> numbers = List.of(1.0, -2.0, 3.0, 0.0, 4.0);
        System.out.println(process(numbers));
    }
}
```

### $\alpha = 0.15$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n > 0.0)
                .mapToDouble(Double::doubleValue)
                .sum();
    }

    public static void main(String[] args) {
        List<Double> numbers = List.of(1.0, -2.0, 3.0, 0.0, 4.0);
        System.out.println(process(numbers));  // Output: 8.0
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
        List<Double> numbers = List.of(1.0, 2.0, 3.0, 4.0, 5.0, 0.0, -1.0, null);
        System.out.println(process(numbers));
    }
}
```

### $\alpha = 0.4$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n > 0.0)
                .mapToDouble(Double::doubleValue)
                .sum();
    }

    public static void main(String[] args) {
        List<Double> numbers = List.of(1.0, 2.0, 3.0, 4.0, 5.0, 0.0, -1.0, null);
        System.out.println(process(numbers));
    }
}
```

## Prompt: `transform_string_uppercase`

### $\alpha = 0.0$ (純程式分數: 6 | 原始分數: 6 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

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

### $\alpha = 0.05$ (純程式分數: 6 | 原始分數: 6 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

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

### $\alpha = 0.1$ (純程式分數: 6 | 原始分數: 6 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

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

### $\alpha = 0.15$ (純程式分數: 6 | 原始分數: 6 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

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

### $\alpha = 0.25$ (純程式分數: 6 | 原始分數: 6 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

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

### $\alpha = 0.4$ (純程式分數: 6 | 原始分數: 6 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 43 / 正常結束)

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
