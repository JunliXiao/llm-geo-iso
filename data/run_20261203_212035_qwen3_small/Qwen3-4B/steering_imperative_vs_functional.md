# Cross-Lingual Activation Steering 評估報告

- **Run ID**: `run_20261203_212035`
- **目標模型**: `Qwen3-4B` (`num_layers=36`, `d_model=2560`)
- **Steering 軸向**: `imperative_vs_functional`
- **注入層級**: `Layer 10` (`rel_depth=0.286`)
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
        List<String> items = List.of("apple", "banana", "apricot", null, "application", "app");
        String prefix = "app";
        long count = process(items, prefix);
        System.out.println("Number of items with prefix '" + prefix + "': " + count);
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
        List<String> items = List.of("apple", "banana", "apricot", null, "application", "app");
        String prefix = "app";
        long count = process(items, prefix);
        System.out.println("Number of items with prefix '" + prefix + "': " + count);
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
        List<String> items = List.of("apple", "banana", "apricot", null, "application", "app");
        String prefix = "app";
        long count = process(items, prefix);
        System.out.println("Number of items with prefix '" + prefix + "': " + count);
    }
}
```

### $\alpha = 0.15$ (純程式分數: 4 | 原始分數: 4 | 不重複 API: 4 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> item != null && item.startsWith(prefix))
                .collect(Collectors.toList()).size();
    }
}
```

### $\alpha = 0.25$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        // Check if the list is not empty
        if (items == null || items.isEmpty()) {
            return 0;
        }

        // Use stream to filter items that start with the prefix
        long count = items.stream()
                .filter(item -> item.startsWith(prefix))
                .count();

        return count;
    }

    // Example usage
    public static void main(String[] args) {
        List<String> items = List.of("apple", "banana", "apricot", "cherry", "avocado", "blueberry");
        String prefix = "a";
        long result = process(items, prefix);
        System.out.println("Number of items matching the prefix: " + result);
    }
}
```

### $\alpha = 0.4$ (純程式分數: 0 | 原始分數: 0 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmp905jvvdx/SteeredOutput.java:14: error: method process in class count_matching_prefixes cannot be applied to given types;
        long count = process(items);
                     ^
  required: List<String>,String
  found:    List<String>
  reason: actual and formal argument lists differ in length
1 error
```

**生成程式碼:**
```java
        return 0;
    }

    public static void main(String[] args) {
        List<String> items = List.of("apple", "banana", "cherry", "date", "elderberry");
        long count = process(items);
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

    // Example usage
    public static void main(String[] args) {
        List<Integer> input = List.of(2, 3, 4, 5, 6);
        List<Integer> result = process(input);
        System.out.println(result);  // Output: [4, 16, 36]
    }
}
```

### $\alpha = 0.4$ (純程式分數: 0 | 原始分數: 0 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        // The list is empty, so we need to return the original list
        return numbers;
    }

    public static void main(String[] args) {
        // Example usage
        List<Integer> numbers = List.of(1, 2, 3, 4, 5);
        List<Integer> result = process(numbers);
        System.out.println(result);
    }
}
```

## Prompt: `sum_positive_numbers`

### $\alpha = 0.0$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n != null && n > 0.0)
                .mapToDouble(Double::doubleValue)
                .sum();
    }
}
```

### $\alpha = 0.05$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n != null && n > 0.0)
                .mapToDouble(Double::doubleValue)
                .sum();
    }

    public static void main(String[] args) {
        List<Double> numbers = List.of(1.0, 2.0, 3.0, 4.0, 5.0);
        double sum = process(numbers);
        System.out.println("Sum of positive numbers: " + sum);
    }
}
```

### $\alpha = 0.1$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n != null && n > 0.0)
                .mapToDouble(Double::doubleValue)
                .sum();
    }

    public static void main(String[] args) {
        List<Double> numbers = List.of(1.0, 2.0, 3.0, 4.0, 5.0);
        double sum = process(numbers);
        System.out.println("Sum of positive numbers: " + sum);
    }
}
```

### $\alpha = 0.15$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n != null && n > 0.0)
                .mapToDouble(Double::doubleValue)
                .sum();
    }

    public static void main(String[] args) {
        List<Double> numbers = List.of(1.1, 2.2, -3.3, 4.4, null, 5.5);
        double result = process(numbers);
        System.out.println("Sum of positive numbers: " + result);
    }
}
```

### $\alpha = 0.25$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n > 0)
                .mapToDouble(Double::doubleValue)
                .sum();
    }

    public static void main(String[] args) {
        List<Double> numbers = List.of(1.5, -2.3, 4.0, 0.0, 3.7);
        double result = process(numbers);
        System.out.println("Sum of positive numbers: " + result);
    }
}
```

### $\alpha = 0.4$ (純程式分數: 1 | 原始分數: 1 | 不重複 API: 1 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        return numbers.stream().mapToDouble(Double::doubleValue).sum();
    }

    public static void main(String[] args) {
        List<Double> numbers = List.of(1.0, 2.0, 3.0);
        double sum = process(numbers);
        System.out.println(sum); // Output: 6.0
    }
}
```

## Prompt: `transform_string_uppercase`

### $\alpha = 0.0$ (純程式分數: 6 | 原始分數: 6 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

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

### $\alpha = 0.05$ (純程式分數: 6 | 原始分數: 6 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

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

### $\alpha = 0.1$ (純程式分數: 6 | 原始分數: 6 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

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

### $\alpha = 0.15$ (純程式分數: 6 | 原始分數: 6 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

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

### $\alpha = 0.4$ (純程式分數: 0 | 原始分數: 0 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        // Create a list of strings that are all uppercase
        List<String> strings = List.of("A", "B", "C", "D", "E", "F", "G", "H", "I", "J");
        // Return the list of strings
        return strings;
    }
}
```
