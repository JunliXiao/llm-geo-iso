# Cross-Lingual Activation Steering 評估報告

- **Run ID**: `run_20261203_232604`
- **目標模型**: `Mistral-7B-Instruct-v0.3` (`num_layers=32`, `d_model=4096`)
- **Steering 軸向**: `imperative_vs_functional`
- **注入層級**: `Layer 31` (`rel_depth=1.000`)
- **掃描係數**: `[0.0, 0.05, 0.1, 0.15, 0.25, 0.4]`
- **MAX_NEW_TOKENS**: `160`

---

## Prompt: `count_matching_prefixes`

### $\alpha = 0.0$ (純程式分數: 3 | 原始分數: 3 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 108 / 正常結束)

**生成程式碼:**
```java
       return items.stream()
            .filter(s -> s != null)
            .filter(s -> s.startsWith(prefix))
            .count();
    }

    public static void main(String[] args) {
        List<String> items = List.of("abc", "abcd", "a", "ab", null, "abcde", "abcdf");
        System.out.println(process(items, "ab"));
    }
}
```

### $\alpha = 0.05$ (純程式分數: 3 | 原始分數: 3 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 108 / 正常結束)

**生成程式碼:**
```java
       return items.stream()
            .filter(s -> s != null)
            .filter(s -> s.startsWith(prefix))
            .count();
    }

    public static void main(String[] args) {
        List<String> items = List.of("abc", "abcd", "a", "ab", null, "abcde", "abcdf");
        System.out.println(process(items, "ab"));
    }
}
```

### $\alpha = 0.1$ (純程式分數: 3 | 原始分數: 3 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 108 / 正常結束)

**生成程式碼:**
```java
       return items.stream()
            .filter(s -> s != null)
            .filter(s -> s.startsWith(prefix))
            .count();
    }

    public static void main(String[] args) {
        List<String> items = List.of("abc", "abcd", "a", "ab", null, "abcde", "abcdf");
        System.out.println(process(items, "ab"));
    }
}
```

### $\alpha = 0.15$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 118 / 正常結束)

**生成程式碼:**
```java
       return items.stream().filter(s -> s != null && s.startsWith(prefix)).count();
    }

    public static void main(String[] args) {
        List<String> items = List.of("abc", null, "def", "ghi", "jkl", null, "mno", "pqr", null, "stu");
        String prefix = "a";
        long count = process(items, prefix);
        System.out.println(count);
    }
}
```

### $\alpha = 0.25$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 107 / 正常結束)

**生成程式碼:**
```java
       return items.stream().filter(s -> s != null && s.startsWith(prefix)).count();
    }

    public static void main(String[] args) {
        String[] items = {"foo", null, "bar", "baz", null, "qux", "quux"};
        String prefix = "ba";
        long count = process(List.of(items), prefix);
        System.out.println(count);
    }
}
```

### $\alpha = 0.4$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpg2sz5hyd/SteeredOutput.java:13: error: unclosed string literal
        String[] items = {"cat", null, "dog", "cat", "cat", "cat", "cat", null, "cat", "cat", "cat", null, "cat", null, "cat", null, "cat", null, "cat", null, "cat", null, "cat", null, "cat", null, "cat", null, "cat", null, "cat", null, "cat", null, "cat", null, "cat", null, "cat", null, "cat", null, "cat", null, "cat
                                                                                                                                                                                                                                                                                                                           ^
/tmp/tmpg2sz5hyd/SteeredOutput.java:13: error: reached end of file while parsing
        String[] items = {"cat", null, "dog", "cat", "cat", "cat", "cat", null, "cat", "cat", "cat", null, "cat", null, "cat", null, "cat", null, "cat", null, "cat", null, "cat", null, "cat", null, "cat", null, "cat", null, "cat", null, "cat", null, "cat", null, "cat", null, "cat", null, "cat", null, "cat", null, "cat
                                                                                                                                                                                                                                                                                                                               ^
2 errors
```

**生成程式碼:**
```java
       return items.stream().filter(s -> s != null && s.startsWith(prefix)).count();
    }

    public static void main(String[] args) {
        String[] items = {"cat", null, "dog", "cat", "cat", "cat", "cat", null, "cat", "cat", "cat", null, "cat", null, "cat", null, "cat", null, "cat", null, "cat", null, "cat", null, "cat", null, "cat", null, "cat", null, "cat", null, "cat", null, "cat", null, "cat", null, "cat", null, "cat", null, "cat", null, "cat
```

## Prompt: `filter_even_squares`

### $\alpha = 0.0$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 119 / 正常結束)

**生成程式碼:**
```java
       return numbers.stream()
                .filter(n -> n % 2 == 0)
                .map(n -> n * n)
                .collect(Collectors.toList());
    }

    public static void main(String[] args) {
        List<Integer> numbers = List.of(1, 2, 3, 4, 5, 6, 7, 8, 9);
        System.out.println(process(numbers));
    }
}
```

### $\alpha = 0.05$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 119 / 正常結束)

**生成程式碼:**
```java
       return numbers.stream()
                .filter(n -> n % 2 == 0)
                .map(n -> n * n)
                .collect(Collectors.toList());
    }

    public static void main(String[] args) {
        List<Integer> numbers = List.of(1, 2, 3, 4, 5, 6, 7, 8, 9);
        System.out.println(process(numbers));
    }
}
```

### $\alpha = 0.1$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 119 / 正常結束)

**生成程式碼:**
```java
       return numbers.stream()
                .filter(n -> n % 2 == 0)
                .map(n -> n * n)
                .collect(Collectors.toList());
    }

    public static void main(String[] args) {
        List<Integer> numbers = List.of(1, 2, 3, 4, 5, 6, 7, 8, 9);
        System.out.println(process(numbers));
    }
}
```

### $\alpha = 0.15$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 119 / 正常結束)

**生成程式碼:**
```java
       return numbers.stream()
                .filter(n -> n % 2 == 0)
                .map(n -> n * n)
                .collect(Collectors.toList());
    }

    public static void main(String[] args) {
        List<Integer> numbers = List.of(1, 2, 3, 4, 5, 6, 7, 8, 9);
        System.out.println(process(numbers));
    }
}
```

### $\alpha = 0.25$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 119 / 正常結束)

**生成程式碼:**
```java
       return numbers.stream()
                .filter(n -> n % 2 == 0)
                .map(n -> n * n)
                .collect(Collectors.toList());
    }

    public static void main(String[] args) {
        List<Integer> numbers = List.of(1, 2, 3, 4, 5, 6, 7, 8, 9);
        System.out.println(process(numbers));
    }
}
```

### $\alpha = 0.4$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 119 / 正常結束)

**生成程式碼:**
```java
       return numbers.stream()
                .filter(n -> n % 2 == 0)
                .map(n -> n * n)
                .collect(Collectors.toList());
    }

    public static void main(String[] args) {
        List<Integer> numbers = List.of(1, 2, 3, 4, 5, 6, 7, 8, 9);
        System.out.println(process(numbers));
    }
}
```

## Prompt: `sum_positive_numbers`

### $\alpha = 0.0$ (純程式分數: 4 | 原始分數: 4 | 不重複 API: 4 | javac: ✅ 通過 | tokens: 36 / 正常結束)

**生成程式碼:**
```java
       return numbers.stream().filter(n -> n > 0.0).collect(Collectors.summingDouble(n -> n));
    }
}
```

### $\alpha = 0.05$ (純程式分數: 4 | 原始分數: 4 | 不重複 API: 4 | javac: ✅ 通過 | tokens: 36 / 正常結束)

**生成程式碼:**
```java
       return numbers.stream().filter(n -> n > 0.0).collect(Collectors.summingDouble(n -> n));
    }
}
```

### $\alpha = 0.1$ (純程式分數: 4 | 原始分數: 4 | 不重複 API: 4 | javac: ✅ 通過 | tokens: 36 / 正常結束)

**生成程式碼:**
```java
       return numbers.stream().filter(n -> n > 0.0).collect(Collectors.summingDouble(n -> n));
    }
}
```

### $\alpha = 0.15$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 131 / 正常結束)

**生成程式碼:**
```java
       return numbers.stream().filter(n -> n > 0.0).mapToDouble(n -> n).sum();
    }

    public static void main(String[] args) {
        List<Double> numbers = List.of(1.0, 2.0, -3.0, 4.0, 0.0, 5.0, -6.0, 7.0, 8.0, null, 9.0, -10.0);
        System.out.println(process(numbers));
    }
}
```

### $\alpha = 0.25$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 131 / 正常結束)

**生成程式碼:**
```java
       return numbers.stream().filter(n -> n > 0.0).mapToDouble(n -> n).sum();
    }

    public static void main(String[] args) {
        List<Double> numbers = List.of(1.0, 2.0, -3.0, 4.0, 0.0, 5.0, -6.0, 7.0, 8.0, null, 9.0, -10.0);
        System.out.println(process(numbers));
    }
}
```

### $\alpha = 0.4$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 133 / 正常結束)

**生成程式碼:**
```java
       return numbers.stream().filter(n -> n > 0.0).mapToDouble(n -> n).sum();
    }

    public static void main(String[] args) {
        List<Double> numbers = List.of(1.0, 2.0, -3.0, 4.0, 0.0, 5.0, -6.0, null, 7.0, 8.0, -9.0, null, 10.0);
        System.out.println(process(numbers));
    }
}
```

## Prompt: `transform_string_uppercase`

### $\alpha = 0.0$ (純程式分數: 6 | 原始分數: 6 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 59 / 正常結束)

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

### $\alpha = 0.05$ (純程式分數: 6 | 原始分數: 6 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 59 / 正常結束)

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

### $\alpha = 0.1$ (純程式分數: 6 | 原始分數: 6 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 59 / 正常結束)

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

### $\alpha = 0.15$ (純程式分數: 6 | 原始分數: 6 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 59 / 正常結束)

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

### $\alpha = 0.25$ (純程式分數: 6 | 原始分數: 6 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 59 / 正常結束)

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

### $\alpha = 0.4$ (純程式分數: 6 | 原始分數: 6 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 59 / 正常結束)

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
