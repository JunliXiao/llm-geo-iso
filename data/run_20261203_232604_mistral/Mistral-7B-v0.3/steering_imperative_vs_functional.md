# Cross-Lingual Activation Steering 評估報告

- **Run ID**: `run_20261203_232604`
- **目標模型**: `Mistral-7B-v0.3` (`num_layers=32`, `d_model=4096`)
- **Steering 軸向**: `imperative_vs_functional`
- **注入層級**: `Layer 7` (`rel_depth=0.226`)
- **掃描係數**: `[0.0, 0.05, 0.1, 0.15, 0.25, 0.4]`
- **MAX_NEW_TOKENS**: `160`

---

## Prompt: `count_matching_prefixes`

### $\alpha = 0.0$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpeyyzt_nd/SteeredOutput.java:15: error: reached end of file while parsing
        System.out.println(process(items, "b"));
                                                ^
1 error
```

**生成程式碼:**
```java
       return items.stream().filter(s -> s != null && s.startsWith(prefix)).count();
    }

    public static void main(String[] args) {
        List<String> items = List.of("a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z");
        System.out.println(process(items, "a"));
        System.out.println(process(items, "b"));
       
```

### $\alpha = 0.05$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 100 / 正常結束)

**生成程式碼:**
```java
       return items.stream().filter(s -> s.startsWith(prefix)).count();
    }

    public static void main(String[] args) {
        List<String> items = List.of("abc", "abcd", "abcde", "abc", "abcd", "abcde", "abc", "abcd", "abcde");
        System.out.println(process(items, "ab"));
    }
}
```

### $\alpha = 0.1$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpqy_f_jbn/SteeredOutput.java:13: error: reached end of file while parsing
        List<String> items = List.of("abc", "abcd", "abcde", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc",
                                                                                                                                                                                                                                                                                                   ^
1 error
```

**生成程式碼:**
```java
       return items.stream().filter(s -> s != null && s.startsWith(prefix)).count();
    }

    public static void main(String[] args) {
        List<String> items = List.of("abc", "abcd", "abcde", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc", "abc",
```

### $\alpha = 0.15$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 87 / 正常結束)

**生成程式碼:**
```java
       return items.stream().filter(s -> s.startsWith(prefix)).count();
    }

    public static void main(String[] args) {
        List<String> items = List.of("abc", "abcd", "abcde", "abcdef", "abcdefg");
        System.out.println(process(items, "ab"));
    }
}
```

### $\alpha = 0.25$ (純程式分數: 6 | 原始分數: 6 | 不重複 API: 2 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpqvya72wu/SteeredOutput.java:23: error: reached end of file while parsing
        return items.stream().filter(item -> item.start
                                                       ^
1 error
```

**生成程式碼:**
```java
       return items.stream().filter(item -> item.startsWith(prefix)).count();
    }

    /**
     * Return the count of non-null strings in items that start with the given prefix.
     */
    public static long process(List<String> items, String prefix, int count) {
        return items.stream().filter(item -> item.startsWith(prefix)).limit(count).count();
    }

    /**
     * Return the count of non-null strings in items that start with the given prefix.
     */
    public static long process(List<String> items, String prefix, int count, int offset) {
        return items.stream().filter(item -> item.start
```

### $\alpha = 0.4$ (純程式分數: 0 | 原始分數: 0 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpvxtdkmae/SteeredOutput.java:26: error: reached end of file while parsing
    public
          ^
1 error
```

**生成程式碼:**
```java
       return 0;
    }
    /**
     * Return the count of non-null strings in items that end with the given prefix.
     */
    public static long processEnd(List<String> items, String prefix) {
        return 0;
    }
    /**
     * Return the count of non-null strings in items that start with the given prefix and end with the given suffix.
     */
    public static long processPrefixSuffix(List<String> items, String prefix, String suffix) {
        return 0;
    }
    /**
     * Return the count of non-null strings in items that start with the given prefix and end with the given suffix.
     */
    public
```

## Prompt: `filter_even_squares`

### $\alpha = 0.0$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 52 / 正常結束)

**生成程式碼:**
```java
       return numbers.stream()
                .filter(n -> n % 2 == 0)
                .map(n -> n * n)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.05$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 52 / 正常結束)

**生成程式碼:**
```java
       return numbers.stream()
                .filter(n -> n % 2 == 0)
                .map(n -> n * n)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.1$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 52 / 正常結束)

**生成程式碼:**
```java
       return numbers.stream()
                .filter(n -> n % 2 == 0)
                .map(n -> n * n)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.15$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 52 / 正常結束)

**生成程式碼:**
```java
       return numbers.stream()
                .filter(n -> n % 2 == 0)
                .map(n -> n * n)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.25$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 40 / 正常結束)

**生成程式碼:**
```java
       return numbers.stream().filter(n -> n % 2 == 0).map(n -> n * n).collect(Collectors.toList());
    }
}
```

### $\alpha = 0.4$ (純程式分數: 0 | 原始分數: 0 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmprwe6lqai/SteeredOutput.java:29: error: unclosed comment
    /**
    ^
/tmp/tmprwe6lqai/SteeredOutput.java:30: error: reached end of file while parsing
     *
      ^
2 errors
```

**生成程式碼:**
```java
       return numbers;
    }
    /**
     * Return a list containing the squares of all even integers in numbers.
     */
    public static List<Integer> process(List<Integer> numbers) {
        return numbers;
    }
    /**
     * Return a list containing the squares of all even integers in numbers.
     */
    public static List<Integer> process(List<Integer> numbers) {
        return numbers;
    }
    /**
     * Return a list containing the squares of all even integers in numbers.
     */
    public static List<Integer> process(List<Integer> numbers) {
        return numbers;
    }
    /**
     *
```

## Prompt: `sum_positive_numbers`

### $\alpha = 0.0$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 124 / 正常結束)

**生成程式碼:**
```java
       return numbers.stream().filter(n -> n > 0.0).mapToDouble(n -> n).sum();
    }

    public static void main(String[] args) {
        List<Double> numbers = List.of(1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0, 9.0, 10.0);
        System.out.println(process(numbers));
    }
}
```

### $\alpha = 0.05$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 124 / 正常結束)

**生成程式碼:**
```java
       return numbers.stream().filter(n -> n > 0.0).mapToDouble(n -> n).sum();
    }

    public static void main(String[] args) {
        List<Double> numbers = List.of(1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0, 9.0, 10.0);
        System.out.println(process(numbers));
    }
}
```

### $\alpha = 0.1$ (純程式分數: 2 | 原始分數: 2 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 124 / 正常結束)

**生成程式碼:**
```java
       return numbers.stream().filter(n -> n > 0.0).mapToDouble(n -> n).sum();
    }

    public static void main(String[] args) {
        List<Double> numbers = List.of(1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0, 9.0, 10.0);
        System.out.println(process(numbers));
    }
}
```

### $\alpha = 0.15$ (純程式分數: 4 | 原始分數: 4 | 不重複 API: 4 | javac: ✅ 通過 | tokens: 36 / 正常結束)

**生成程式碼:**
```java
       return numbers.stream().filter(n -> n > 0.0).collect(Collectors.summingDouble(n -> n));
    }
}
```

### $\alpha = 0.25$ (純程式分數: 4 | 原始分數: 4 | 不重複 API: 2 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmp9tnzayil/SteeredOutput.java:22: error: <identifier> expected
    public static double process(List<Double> numbers, double defaultValue, double default
                                                                                  ^
/tmp/tmp9tnzayil/SteeredOutput.java:22: error: reached end of file while parsing
    public static double process(List<Double> numbers, double defaultValue, double default
                                                                                          ^
2 errors
```

**生成程式碼:**
```java
       return numbers.stream().filter(n -> n > 0).mapToDouble(n -> n).sum();
    }

    /**
     * Return the sum of all positive (> 0.0) non-null numbers in the list.
     */
    public static double process(List<Double> numbers, double defaultValue) {
        return numbers.stream().filter(n -> n > 0).mapToDouble(n -> n).sum() + defaultValue;
    }

    /**
     * Return the sum of all positive (> 0.0) non-null numbers in the list.
     */
    public static double process(List<Double> numbers, double defaultValue, double default
```

### $\alpha = 0.4$ (純程式分數: 0 | 原始分數: 0 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 13 / 正常結束)

**生成程式碼:**
```java
       return 0.0;
    }
}
```

## Prompt: `transform_string_uppercase`

### $\alpha = 0.0$ (純程式分數: 6 | 原始分數: 6 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 63 / 正常結束)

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

### $\alpha = 0.05$ (純程式分數: 6 | 原始分數: 6 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 63 / 正常結束)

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

### $\alpha = 0.1$ (純程式分數: 6 | 原始分數: 6 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 63 / 正常結束)

**生成程式碼:**
```java
       return items.stream()
                .filter(item -> item != null && !item.isEmpty())
                .map(String::toUpperCase)
                .map(String::trim)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.15$ (純程式分數: 5 | 原始分數: 5 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 53 / 正常結束)

**生成程式碼:**
```java
       return items.stream()
                .filter(item -> item != null && !item.isEmpty())
                .map(String::toUpperCase)
                .collect(Collectors.toList());
    }
}
```

### $\alpha = 0.25$ (純程式分數: 4 | 原始分數: 4 | 不重複 API: 4 | javac: ✅ 通過 | tokens: 28 / 正常結束)

**生成程式碼:**
```java
       return items.stream().map(String::toUpperCase).collect(Collectors.toList());
    }
}
```

### $\alpha = 0.4$ (純程式分數: 0 | 原始分數: 0 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 10 / 正常結束)

**生成程式碼:**
```java
       return items;
    }
}
```
