# Cross-Lingual Activation Steering 評估報告

- **Run ID**: `run_20261203_230801`
- **目標模型**: `Llama-3.2-3B-Instruct` (`num_layers=28`, `d_model=3072`)
- **Steering 軸向**: `imperative_vs_functional`
- **注入層級**: `Layer 27` (`rel_depth=1.000`)
- **掃描係數**: `[0.0, 0.05, 0.1, 0.15, 0.25, 0.4]`
- **MAX_NEW_TOKENS**: `160`

---

## Prompt: `count_matching_prefixes`

### $\alpha = 0.0$ (純程式分數: 4 | 原始分數: 4 | 不重複 API: 4 | javac: ✅ 通過 | tokens: 120 / 正常結束)

**生成程式碼:**
```java
        // Filter the list to include only non-null strings that start with the given prefix
        List<String> filteredItems = items.stream()
                .filter(item -> item != null && item.startsWith(prefix))
                .collect(Collectors.toList());

        // Return the count of the filtered list
        return filteredItems.size();
    }

    public static void main(String[] args) {
        List<String> items = List.of("apple", "banana", "cherry", "date", "elderberry");
        String prefix = "a";
        System.out.println(process(items, prefix));
    }
}
```

### $\alpha = 0.05$ (純程式分數: 4 | 原始分數: 4 | 不重複 API: 4 | javac: ✅ 通過 | tokens: 120 / 正常結束)

**生成程式碼:**
```java
        // Filter the list to include only non-null strings that start with the given prefix
        List<String> filteredItems = items.stream()
                .filter(item -> item != null && item.startsWith(prefix))
                .collect(Collectors.toList());

        // Return the count of the filtered list
        return filteredItems.size();
    }

    public static void main(String[] args) {
        List<String> items = List.of("apple", "banana", "cherry", "date", "elderberry");
        String prefix = "a";
        System.out.println(process(items, prefix));
    }
}
```

### $\alpha = 0.1$ (純程式分數: 4 | 原始分數: 4 | 不重複 API: 4 | javac: ✅ 通過 | tokens: 128 / 正常結束)

**生成程式碼:**
```java
        // Filter the list to include only non-null strings that start with the given prefix
        List<String> filteredItems = items.stream()
                .filter(item -> item != null && item.startsWith(prefix))
                .collect(Collectors.toList());

        // Return the count of the filtered list
        return filteredItems.size();
    }
}
```

### $\alpha = 0.15$ (純程式分數: 4 | 原始分數: 4 | 不重複 API: 4 | javac: ✅ 通過 | tokens: 128 / 正常結束)

**生成程式碼:**
```java
        // Filter the list to include only non-null strings that start with the given prefix
        List<String> filteredItems = items.stream()
                .filter(item -> item != null && item.startsWith(prefix))
                .collect(Collectors.toList());

        // Return the count of the filtered list
        return filteredItems.size();
    }
}
```

### $\alpha = 0.25$ (純程式分數: 4 | 原始分數: 4 | 不重複 API: 4 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        // Filter the list to include only non-null strings that start with the given prefix
        List<String> filteredItems = items.stream()
                .filter(item -> item != null && item.startsWith(prefix))
                .collect(Collectors.toList());

        // Return the count of the filtered list
        return filteredItems.size();
    }
}
```

### $\alpha = 0.4$ (純程式分數: 4 | 原始分數: 4 | 不重複 API: 4 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        // Filter the items to include only those that start with the given prefix
        List<String> filteredItems = items.stream()
                .filter(item -> item != null && item.startsWith(prefix))
                .collect(Collectors.toList());
        // Return the count of the filtered items
        return filteredItems.size();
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
        System.out.println(process(numbers));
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
        System.out.println(process(numbers));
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
        System.out.println(filter_even_squares.process(numbers));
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
        List<Integer> numbers = List.of(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);
        System.out.println(filter_even_squares.process(numbers));
    }
}
```

## Prompt: `sum_positive_numbers`

### $\alpha = 0.0$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 96 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n > 0.0)
                .mapToDouble(Double::doubleValue)
                .sum();
    }

    public static void main(String[] args) {
        List<Double> numbers = List.of(1.0, -2.0, 3.0, 0.0, 4.0, -5.0, 6.0);
        System.out.println(process(numbers));
    }
}
```

### $\alpha = 0.05$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 96 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n > 0.0)
                .mapToDouble(Double::doubleValue)
                .sum();
    }

    public static void main(String[] args) {
        List<Double> numbers = List.of(1.0, -2.0, 3.0, 0.0, 4.0, -5.0, 6.0);
        System.out.println(process(numbers));
    }
}
```

### $\alpha = 0.1$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 96 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n > 0.0)
                .mapToDouble(Double::doubleValue)
                .sum();
    }

    public static void main(String[] args) {
        List<Double> numbers = List.of(1.0, -2.0, 3.0, 0.0, 4.0, -5.0, 6.0);
        System.out.println(process(numbers));
    }
}
```

### $\alpha = 0.15$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 96 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n > 0.0)
                .mapToDouble(Double::doubleValue)
                .sum();
    }

    public static void main(String[] args) {
        List<Double> numbers = List.of(1.0, -2.0, 3.0, 0.0, 4.0, -5.0, 6.0);
        System.out.println(process(numbers));
    }
}
```

### $\alpha = 0.25$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 119 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n > 0.0)
                .mapToDouble(Double::doubleValue)
                .sum();
    }
}
```

### $\alpha = 0.4$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n > 0.0 && n != null)
                .mapToDouble(Double::doubleValue)
                .sum();
    }
}
```

## Prompt: `transform_string_uppercase`

### $\alpha = 0.0$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> item != null && !item.isEmpty())
                .map(String::toUpperCase)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.05$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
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
                .filter(item -> item != null && !item.isEmpty())
                .map(String::toUpperCase)
                .collect(Collectors.toList());
    }
}
```
