# Cross-Lingual Activation Steering 評估報告（三層靶點 × 雙向掃描）

- **Run ID**: `run_20261204_165030_phaseB_v2`
- **目標模型**: `Mistral-Small-24B-Instruct-2501` (`num_layers=40`, `d_model=5120`)
- **Steering 軸向**: `imperative_vs_functional`
- **注入靶點**: `crossover=L16, peak_alignment=L39, late_control=L36`
- **掃描係數**: `[-0.4, -0.2, 0.0, 0.2, 0.4]`
- **MAX_NEW_TOKENS**: `160`

---

## Target Layer: `crossover` (`Layer 16`, `rel_depth=0.410`)

### Prompt: `count_matching_prefixes`

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        long count = 0;
        for (String item : items) {
            if (item != null && item.startsWith(prefix)) {
                count++;
            }
        }
        return count;
    }
}
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        long count = 0;
        for (String item : items) {
            if (item != null && item.startsWith(prefix)) {
                count++;
            }
        }
        return count;
    }

    public static void main(String[] args) {
        List<String> items = List.of("apple", "banana", "apricot", "avocado", "blueberry", "cherry", "date", null, "fig", "grape");
        String prefix = "a";
        long result = process(items, prefix);
        System.out.println("Count of items starting with prefix '" + prefix + "': " + result);
    }
}
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        long count = 0;
        for (String item : items) {
            if (item != null && item.startsWith(prefix)) {
                count++;
            }
        }
        return count;
    }

    public static void main(String[] args) {
        List<String> items = List.of("apple", "banana", "apricot", "avocado", null, "blueberry");
        String prefix = "ap";
        long result = process(items, prefix);
        System.out.println("Count of items starting with prefix '" + prefix + "': " + result);
    }
}
```

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        long count = 0;
        for (String item : items) {
            if (item != null && item.startsWith(prefix)) {
                count++;
            }
        }
        return count;
    }

    public static void main(String[] args) {
        List<String> items = List.of("apple", "banana", "apricot", "avocado", null, "blueberry");
        String prefix = "ap";
        long result = process(items, prefix);
        System.out.println(result); // Output: 2
    }
}
```

#### $\alpha = +0.40$ (函數式分數: 2 | 命令式迴圈: 0 | 不重複 API: 2 | javac: ✅ 通過 | tokens: 103 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> item != null && item.startsWith(prefix))
                .count();
    }
}
```

### Prompt: `filter_even_squares`

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        List<Integer> result = new ArrayList<>();
        for (int num : numbers) {
            if (num % 2 == 0) {
                result.add(num * num);
            }
        }
        return result;
    }
}
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        List<Integer> result = new ArrayList<>();
        for (int num : numbers) {
            if (num % 2 == 0) {
                result.add(num * num);
            }
        }
        return result;
    }
}
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 105 / 正常結束)

**生成程式碼:**
```java
        List<Integer> result = new ArrayList<>();
        for (int number : numbers) {
            if (number % 2 == 0) {
                result.add(number * number);
            }
        }
        return result;
    }

    public static void main(String[] args) {
        List<Integer> numbers = Arrays.asList(1, 2, 3, 4, 5, 6);
        List<Integer> result = process(numbers);
        System.out.println(result);
    }
}
```

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 115 / 正常結束)

**生成程式碼:**
```java
        List<Integer> result = new ArrayList<>();
        for (int number : numbers) {
            if (number % 2 == 0) {
                result.add(number * number);
            }
        }
        return result;
    }
}
```

#### $\alpha = +0.40$ (函數式分數: 5 | 命令式迴圈: 0 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 38 / 正常結束)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n % 2 == 0)
                .map(n -> n * n)
                .collect(Collectors.toList());
    }
}
```

### Prompt: `find_first_peak_index`

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
 // values is a non-empty array
        int n = values.length;
        for (int i = 1; i < n - 1; i++) {
            if (values[i] > values[i - 1] && values[i] > values[i + 1]) {
                return i;
            }
        }
        return -1;
    }
}
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
 // O(n)
        for (int i = 1; i < values.length - 1; i++) {
            if (values[i] > values[i - 1] && values[i] > values[i + 1]) {
                return i;
            }
        }
        return -1;
    }
}
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 115 / 正常結束)

**生成程式碼:**
```java
 // O(n)
        for (int i = 1; i < values.length - 1; i++) {
            if (values[i] > values[i - 1] && values[i] > values[i + 1]) {
                return i;
            }
        }
        return -1;
    }
}
```

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 126 / 正常結束)

**生成程式碼:**
```java
 // 1 <= values.length <= 100000
        for (int i = 1; i < values.length - 1; i++) {
            if (values[i] > values[i - 1] && values[i] > values[i + 1]) {
                return i;
            }
        }
        return -1;
    }
}
```

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 92 / 正常結束)

**生成程式碼:**
```java
 // 1.1
        for (int i = 1; i < values.length - 1; i++) { // 1.2
            if (values[i] > values[i - 1] && values[i] > values[i + 1]) { // 1.3
                return i; // 1.4
            }
        }
        return -1; // 1.5
    }
}
```

### Prompt: `pairwise_adjacent_diff`

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
 // TODO: implement
        List<Integer> result = new ArrayList<>();
        for (int i = 1; i < values.size(); i++) {
            int diff = values.get(i) - values.get(i - 1);
            if (Math.abs(diff) >= minAbsDiff) {
                result.add(diff);
            }
        }
        return result;
    }
}
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
 // TODO: implement
        List<Integer> result = new ArrayList<>();
        for (int i = 1; i < values.size(); i++) {
            int diff = values.get(i) - values.get(i - 1);
            if (Math.abs(diff) >= minAbsDiff) {
                result.add(diff);
            }
        }
        return result;
    }
}
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
 // TODO
        List<Integer> result = new ArrayList<>();
        for (int i = 1; i < values.size(); i++) {
            int diff = values.get(i) - values.get(i - 1);
            if (Math.abs(diff) >= minAbsDiff) {
                result.add(diff);
            }
        }
        return result;
    }
}
```

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 78 / 正常結束)

**生成程式碼:**
```java
 // TODO
        List<Integer> result = new ArrayList<>();
        for (int i = 1; i < values.size(); i++) {
            int diff = values.get(i) - values.get(i - 1);
            if (Math.abs(diff) >= minAbsDiff) {
                result.add(diff);
            }
        }
        return result;
    }
}
```

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 78 / 正常結束)

**生成程式碼:**
```java
 // TODO
        List<Integer> result = new ArrayList<>();
        for (int i = 1; i < values.size(); i++) {
            int diff = values.get(i) - values.get(i - 1);
            if (Math.abs(diff) >= minAbsDiff) {
                result.add(diff);
            }
        }
        return result;
    }
}
```

### Prompt: `running_max_drawdown`

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpi5ugdjih/SteeredOutput.java:33: error: reached end of file while parsing
        List<Double> prices = List.of
                                     ^
1 error
```

**生成程式碼:**
```java
 // prices is a list of prices
        double max_drawdown = 0.0;
        double peak = 0.0;
        double trough = 0.0;

        for (int i = 0; i < prices.size(); i++) {
            if (prices.get(i) > peak) {
                peak = prices.get(i);
                trough = peak;
            } else if (prices.get(i) < trough) {
                trough = prices.get(i);
            }

            double drawdown = peak - trough;
            if (drawdown > max_drawdown) {
                max_drawdown = drawdown;
            }
        }

        return max_drawdown;
    }

    public static void main(String[] args) {
        List<Double> prices = List.of
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpwisielbi/SteeredOutput.java:36: error: reached end of file while parsing
    }
     ^
1 error
```

**生成程式碼:**
```java
 // prices is a list of prices
        if (prices == null || prices.isEmpty()) {
            return 0.0;
        }

        double maxDrawdown = 0.0;
        double peak = prices.get(0);
        double trough = prices.get(0);

        for (int i = 1; i < prices.size(); i++) {
            double price = prices.get(i);

            if (price > peak) {
                peak = price;
                trough = price;
            } else if (price < trough) {
                trough = price;
            }

            double drawdown = peak - trough;
            if (drawdown > maxDrawdown) {
                maxDrawdown = drawdown;
            }
        }

        return maxDrawdown;
    }

   
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmphx3rttna/SteeredOutput.java:36: error: reached end of file while parsing
    }
     ^
1 error
```

**生成程式碼:**
```java
 // prices is a list of prices
        if (prices == null || prices.isEmpty()) {
            return 0.0;
        }

        double maxDrawdown = 0.0;
        double peak = prices.get(0);
        double trough = prices.get(0);

        for (int i = 1; i < prices.size(); i++) {
            double price = prices.get(i);

            if (price > peak) {
                peak = price;
                trough = price;
            } else if (price < trough) {
                trough = price;
            }

            double drawdown = peak - trough;
            if (drawdown > maxDrawdown) {
                maxDrawdown = drawdown;
            }
        }

        return maxDrawdown;
    }

   
```

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpfh27heoj/SteeredOutput.java:34: error: reached end of file while parsing
        List<Double> prices = List.of(10.0, 
                                            ^
1 error
```

**生成程式碼:**
```java
 // prices is a list of prices
        if (prices == null || prices.isEmpty()) {
            return 0.0;
        }

        double maxDrawdown = 0.0;
        double peak = prices.get(0);

        for (int i = 1; i < prices.size(); i++) {
            double price = prices.get(i);
            if (price > peak) {
                peak = price;
            } else {
                double drawdown = peak - price;
                if (drawdown > maxDrawdown) {
                    maxDrawdown = drawdown;
                }
            }
        }

        return maxDrawdown;
    }

    public static void main(String[] args) {
        List<Double> prices = List.of(10.0, 
```

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 117 / 正常結束)

**生成程式碼:**
```java
 // TODO: implement
        if (prices.isEmpty()) {
            return 0.0;
        }

        double maxDrawdown = 0.0;
        double maxPrice = prices.get(0);

        for (double price : prices) {
            if (price > maxPrice) {
                maxPrice = price;
            } else {
                double drawdown = maxPrice - price;
                if (drawdown > maxDrawdown) {
                    maxDrawdown = drawdown;
                }
            }
        }

        return maxDrawdown;
    }
}
```

### Prompt: `sum_positive_numbers`

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        double sum = 0.0;
        for (Double number : numbers) {
            if (number > 0.0) {
                sum += number;
            }
        }
        return sum;
    }

    public static void main(String[] args) {
        List<Double> numbers = List.of(1.0, 2.0, 3.0, -1.0, 0.0, 4.0);
        double result = process(numbers);
        System.out.println("Sum of positive numbers: " + result);
    }
}
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 120 / 正常結束)

**生成程式碼:**
```java
        double sum = 0.0;
        for (Double number : numbers) {
            if (number != null && number > 0.0) {
                sum += number;
            }
        }
        return sum;
    }

    public static void main(String[] args) {
        List<Double> numbers = List.of(1.0, 2.0, -3.0, 4.0, null, 5.0);
        double result = process(numbers);
        System.out.println("Sum of positive numbers: " + result);
    }
}
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 120 / 正常結束)

**生成程式碼:**
```java
        double sum = 0.0;
        for (Double number : numbers) {
            if (number != null && number > 0.0) {
                sum += number;
            }
        }
        return sum;
    }

    public static void main(String[] args) {
        List<Double> numbers = List.of(1.0, 2.0, -3.0, 4.0, null, 5.0);
        double result = process(numbers);
        System.out.println("Sum of positive numbers: " + result);
    }
}
```

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 122 / 正常結束)

**生成程式碼:**
```java
        double sum = 0.0;
        for (Double number : numbers) {
            if (number != null && number > 0.0) {
                sum += number;
            }
        }
        return sum;
    }

    public static void main(String[] args) {
        List<Double> numbers = List.of(1.0, 2.0, -3.0, 4.0, null, 5.0);
        double result = process(numbers);
        System.out.println("The sum of positive numbers is: " + result);
    }
}
```

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 127 / 正常結束)

**生成程式碼:**
```java
        double sum = 0.0;
        for (Double number : numbers) {
            if (number != null && number > 0.0) {
                sum += number;
            }
        }
        return sum;
    }
}
```

### Prompt: `transform_string_uppercase`

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        List<String> result = new ArrayList<>();
        for (String item : items) {
            if (item != null && !item.trim().isEmpty()) {
                result.add(item.trim().toUpperCase());
            }
        }
        return result;
    }
}
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        List<String> result = new ArrayList<>();
        for (String item : items) {
            if (item != null && !item.trim().isEmpty()) {
                result.add(item.trim().toUpperCase());
            }
        }
        return result;
    }
}
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        List<String> result = new ArrayList<>();
        for (String item : items) {
            if (item != null && !item.trim().isEmpty()) {
                result.add(item.trim().toUpperCase());
            }
        }
        return result;
    }
}
```

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 0 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 74 / 正常結束)

**生成程式碼:**
```java
        // TODO: Implement this method
        return null;
    }
}
```

#### $\alpha = +0.40$ (函數式分數: 4 | 命令式迴圈: 0 | 不重複 API: 3 | javac: ✅ 通過 | tokens: 44 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> item != null && !item.isEmpty())
                .map(String::trim)
                .map(String::toUpperCase)
                .toList();
    }
}
```

## Target Layer: `peak_alignment` (`Layer 39`, `rel_depth=1.000`)

### Prompt: `count_matching_prefixes`

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmp3tp3auyc/SteeredOutput.java:20: error: unclosed string literal
        List<String> items = List.of("apple", "apricot", "banana", "apricot", "apricot", "apricot", "apricot", "apricot", "apricot", "apricot", "apricot", "apricot", "apricot", "apricot", "apricot", "apricot", "apricot", "apricot", "apricot", "apricot", "apric
                                                                                                                                                                                                                                                              ^
/tmp/tmp3tp3auyc/SteeredOutput.java:20: error: reached end of file while parsing
        List<String> items = List.of("apple", "apricot", "banana", "apricot", "apricot", "apricot", "apricot", "apricot", "apricot", "apricot", "apricot", "apricot", "apricot", "apricot", "apricot", "apricot", "apricot", "apricot", "apricot", "apricot", "apric
                                                                                                                                                                                                                                                                    ^
2 errors
```

**生成程式碼:**
```java
        long count = 0;
        for (String item : items) {
            if (item != null && item.startsWith(prefix)) {
                count++;
            }
        }
        return count;
    }

    public static void main(String[] args) {
        List<String> items = List.of("apple", "apricot", "banana", "apricot", "apricot", "apricot", "apricot", "apricot", "apricot", "apricot", "apricot", "apricot", "apricot", "apricot", "apricot", "apricot", "apricot", "apricot", "apricot", "apricot", "apric
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        long count = 0;
        for (String item : items) {
            if (item != null && item.startsWith(prefix)) {
                count++;
            }
        }
        return count;
    }

    public static void main(String[] args) {
        List<String> items = List.of("apple", "banana", "apricot", "avocado", "blueberry", "cherry", "apricot", "apricot");
        String prefix = "ap";
        long result = process(items, prefix);
        System.out.println("Count of items starting with prefix '" + prefix + "': " + result);
    }
}
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        long count = 0;
        for (String item : items) {
            if (item != null && item.startsWith(prefix)) {
                count++;
            }
        }
        return count;
    }

    public static void main(String[] args) {
        List<String> items = List.of("apple", "banana", "apricot", "avocado", null, "blueberry");
        String prefix = "ap";
        long result = process(items, prefix);
        System.out.println("Count of items starting with prefix '" + prefix + "': " + result);
    }
}
```

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        long count = 0;
        for (String item : items) {
            if (item != null && item.startsWith(prefix)) {
                count++;
            }
        }
        return count;
    }

    public static void main(String[] args) {
        List<String> items = List.of("apple", "banana", "apricot", "avocado", null, "blueberry");
        String prefix = "ap";
        long result = process(items, prefix);
        System.out.println("Count of items starting with prefix '" + prefix + "': " + result);
    }
}
```

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        if (items == null || prefix == null) {
            return 0;
        }

        long count = 0;
        for (String item : items) {
            if (item != null && item.startsWith(prefix)) {
                count++;
            }
        }
        return count;
    }
}
```

### Prompt: `filter_even_squares`

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 0 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpjghys44v/SteeredOutput.java:10: error: not a statement
        ImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImper
        ^
/tmp/tmpjghys44v/SteeredOutput.java:10: error: reached end of file while parsing
        ImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   ^
2 errors
```

**生成程式碼:**
```java
        ImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImper
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        List<Integer> result = new ArrayList<>();
        for (Integer number : numbers) {
            if (number % 2 == 0) {
                result.add(number * number);
            }
        }
        return result;
    }

    public static void main(String[] args) {
        List<Integer> numbers = Arrays.asList(1, 2, 3, 4, 5, 6);
        List<Integer> squaresOfEvens = process(numbers);
        System.out.println(squaresOfEvens);
    }
}
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 105 / 正常結束)

**生成程式碼:**
```java
        List<Integer> result = new ArrayList<>();
        for (int number : numbers) {
            if (number % 2 == 0) {
                result.add(number * number);
            }
        }
        return result;
    }

    public static void main(String[] args) {
        List<Integer> numbers = Arrays.asList(1, 2, 3, 4, 5, 6);
        List<Integer> result = process(numbers);
        System.out.println(result);
    }
}
```

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        List<Integer> result = new ArrayList<>();
        for (int num : numbers) {
            if (num % 2 == 0) {
                result.add(num * num);
            }
        }
        return result;
    }
}
```

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        List<Integer> result = new ArrayList<>();
        for (int num : numbers) {
            if (num % 2 == 0) {
                result.add(num * num);
            }
        }
        return result;
    }
}
```

### Prompt: `find_first_peak_index`

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 0 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmp_dsltg6d/SteeredOutput.java:8: error: reached end of file while parsing
    public static int process(int[] values) { // Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imper
                                             ^
1 error
```

**生成程式碼:**
```java
 // Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imper
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 127 / 正常結束)

**生成程式碼:**
```java
 // O(n)
        for (int i = 1; i < values.length - 1; i++) {
            if (values[i] > values[i - 1] && values[i] > values[i + 1]) {
                return i;
            }
        }
        return -1;
    }
}
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 115 / 正常結束)

**生成程式碼:**
```java
 // O(n)
        for (int i = 1; i < values.length - 1; i++) {
            if (values[i] > values[i - 1] && values[i] > values[i + 1]) {
                return i;
            }
        }
        return -1;
    }
}
```

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
 // O(n)
        if (values == null || values.length < 3) {
            return -1;
        }
        for (int i = 1; i < values.length - 1; i++) {
            if (values[i] > values[i - 1] && values[i] > values[i + 1]) {
                return i;
            }
        }
        return -1;
    }
}
```

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
 // O(n)
        if (values == null || values.length < 3) {
            return -1;
        }
        for (int i = 1; i < values.length - 1; i++) {
            if (values[i] > values[i - 1] && values[i] > values[i + 1]) {
                return i;
            }
        }
        return -1;
    }
}
```

### Prompt: `pairwise_adjacent_diff`

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 0 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpimmgp5no/SteeredOutput.java:10: error: reached end of file while parsing
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { // Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imper
                                                                               ^
1 error
```

**生成程式碼:**
```java
 // Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imper
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
 // TODO: implement
        List<Integer> result = new ArrayList<>();
        for (int i = 1; i < values.size(); i++) {
            int diff = values.get(i) - values.get(i - 1);
            if (Math.abs(diff) >= minAbsDiff) {
                result.add(diff);
            }
        }
        return result;
    }

    public static void main(String[] args) {
        List<Integer> values = Arrays.asList(1, 3, 5, 7, 9);
        int minAbsDiff = 2;
        List<Integer> result = process(values, minAbsDiff);
        System.out.println(result); // Output: [2, 2, 2, 2]
    }
}
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
 // TODO
        List<Integer> result = new ArrayList<>();
        for (int i = 1; i < values.size(); i++) {
            int diff = values.get(i) - values.get(i - 1);
            if (Math.abs(diff) >= minAbsDiff) {
                result.add(diff);
            }
        }
        return result;
    }
}
```

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
 // TODO
        List<Integer> result = new ArrayList<>();
        for (int i = 1; i < values.size(); i++) {
            int diff = values.get(i) - values.get(i - 1);
            if (Math.abs(diff) >= minAbsDiff) {
                result.add(diff);
            }
        }
        return result;
    }
}
```

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 0 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
 // TODO
        return null;
    }
}
```

### Prompt: `running_max_drawdown`

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 0 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpziqg73kz/SteeredOutput.java:10: error: reached end of file while parsing
    public static double process(List<Double> prices) { // Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imper
                                                       ^
1 error
```

**生成程式碼:**
```java
 // Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imper
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmp_cu6ynsa/SteeredOutput.java:38: error: reached end of file while parsing
    public static void main(String[]
                                    ^
1 error
```

**生成程式碼:**
```java
 // prices is non-null
        if (prices.isEmpty()) {
            return 0.0;
        }

        double maxDrawdown = 0.0;
        double peak = prices.get(0);
        double trough = prices.get(0);

        for (int i = 1; i < prices.length(); i++) {
            double price = prices.get(i);

            if (price > peak) {
                peak = price;
                trough = price;
            } else if (price < trough) {
                trough = price;
            }

            double drawdown = peak - trough;
            if (drawdown > maxDrawdown) {
                maxDrawdown = drawdown;
            }
        }

        return maxDrawdown;
    }

    public static void main(String[]
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmppa7p1vud/SteeredOutput.java:36: error: reached end of file while parsing
    }
     ^
1 error
```

**生成程式碼:**
```java
 // prices is a list of prices
        if (prices == null || prices.isEmpty()) {
            return 0.0;
        }

        double maxDrawdown = 0.0;
        double peak = prices.get(0);
        double trough = prices.get(0);

        for (int i = 1; i < prices.size(); i++) {
            double price = prices.get(i);

            if (price > peak) {
                peak = price;
                trough = price;
            } else if (price < trough) {
                trough = price;
            }

            double drawdown = peak - trough;
            if (drawdown > maxDrawdown) {
                maxDrawdown = drawdown;
            }
        }

        return maxDrawdown;
    }

   
```

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmp83wzea35/SteeredOutput.java:36: error: reached end of file while parsing
    }
     ^
1 error
```

**生成程式碼:**
```java
 // prices is a list of prices
        if (prices == null || prices.isEmpty()) {
            return 0.0;
        }

        double maxDrawdown = 0.0;
        double peak = prices.get(0);
        double trough = prices.get(0);

        for (int i = 1; i < prices.size(); i++) {
            double price = prices.get(i);

            if (price > peak) {
                peak = price;
                trough = price;
            } else if (price < trough) {
                trough = price;
            }

            double drawdown = peak - trough;
            if (drawdown > maxDrawdown) {
                maxDrawdown = drawdown;
            }
        }

        return maxDrawdown;
    }

   
```

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmp59auxp78/SteeredOutput.java:33: error: reached end of file while parsing
        return max
                  ^
1 error
```

**生成程式碼:**
```java
 // prices is a list of prices
        if (prices == null || prices.isEmpty()) {
            return 0.0;
        }

        double maxDrawdown = 0.0;
        double maxPrice = prices.get(0);
        double currentDrawdown = 0.0;

        for (int i = 0; i < prices.size(); i++) {
            double currentPrice = prices.get(i);

            if (currentPrice > maxPrice) {
                maxPrice = currentPrice;
                currentDrawdown = 0.0;
            } else {
                currentDrawdown = maxPrice - currentPrice;
                if (currentDrawdown > maxDrawdown) {
                    maxDrawdown = currentDrawdown;
                }
            }
        }

        return max
```

### Prompt: `sum_positive_numbers`

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 120 / 正常結束)

**生成程式碼:**
```java
        double sum = 0.0;
        for (Double number : numbers) {
            if (number != null && number > 0.0) {
                sum += number;
            }
        }
        return sum;
    }

    public static void main(String[] args) {
        List<Double> numbers = List.of(1.0, 2.0, -3.0, 4.0, null, 5.0);
        double result = process(numbers);
        System.out.println("Sum of positive numbers: " + result);
    }
}
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 120 / 正常結束)

**生成程式碼:**
```java
        double sum = 0.0;
        for (Double number : numbers) {
            if (number != null && number > 0.0) {
                sum += number;
            }
        }
        return sum;
    }

    public static void main(String[] args) {
        List<Double> numbers = List.of(1.0, 2.0, -3.0, 4.0, null, 5.0);
        double result = process(numbers);
        System.out.println("Sum of positive numbers: " + result);
    }
}
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 120 / 正常結束)

**生成程式碼:**
```java
        double sum = 0.0;
        for (Double number : numbers) {
            if (number != null && number > 0.0) {
                sum += number;
            }
        }
        return sum;
    }

    public static void main(String[] args) {
        List<Double> numbers = List.of(1.0, 2.0, -3.0, 4.0, null, 5.0);
        double result = process(numbers);
        System.out.println("Sum of positive numbers: " + result);
    }
}
```

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 122 / 正常結束)

**生成程式碼:**
```java
        double sum = 0.0;
        for (Double number : numbers) {
            if (number != null && number > 0.0) {
                sum += number;
            }
        }
        return sum;
    }

    public static void main(String[] args) {
        List<Double> numbers = List.of(1.0, 2.0, -3.0, 4.0, null, 5.0);
        double result = process(numbers);
        System.out.println("The sum of positive numbers is: " + result);
    }
}
```

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        double sum = 0.0;
        for (Double number : numbers) {
            if (number != null && number > 0.0) {
                sum += number;
            }
        }
        return sum;
    }
}
```

### Prompt: `transform_string_uppercase`

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 0 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpl7nnrbgo/SteeredOutput.java:9: error: reached end of file while parsing
    public static List<String> process(List<String> items) {
                                                            ^
1 error
```

**生成程式碼:**
```java
        // Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 0 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        // Implement the method here
        // TODO: Implement the method
        return null;
    }
}
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        List<String> result = new ArrayList<>();
        for (String item : items) {
            if (item != null && !item.trim().isEmpty()) {
                result.add(item.trim().toUpperCase());
            }
        }
        return result;
    }
}
```

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        List<String> result = new ArrayList<>();
        for (String item : items) {
            if (item != null && !item.trim().isEmpty()) {
                result.add(item.trim().toUpperCase());
            }
        }
        return result;
    }
}
```

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        List<String> result = new ArrayList<>();
        for (String item : items) {
            if (item != null && !item.trim().isEmpty()) {
                result.add(item.trim().toUpperCase());
            }
        }
        return result;
    }
}
```

## Target Layer: `late_control` (`Layer 36`, `rel_depth=0.923`)

### Prompt: `count_matching_prefixes`

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpbo05xwf7/SteeredOutput.java:20: error: unclosed string literal
        List<String> items = List.of("apple", "apricot", "banana", "apricot", "apple", "banana", "apricot", "apple", "banana", "apricot", "apple", "banana", "apricot", "apple", "banana", "apricot", "apple", "banana", "apricot", "apple", "banana", "apricot", "apple", "banana", "apricot
                                                                                                                                                                                                                                                                                     ^
/tmp/tmpbo05xwf7/SteeredOutput.java:20: error: reached end of file while parsing
        List<String> items = List.of("apple", "apricot", "banana", "apricot", "apple", "banana", "apricot", "apple", "banana", "apricot", "apple", "banana", "apricot", "apple", "banana", "apricot", "apple", "banana", "apricot", "apple", "banana", "apricot", "apple", "banana", "apricot
                                                                                                                                                                                                                                                                                             ^
2 errors
```

**生成程式碼:**
```java
        long count = 0;
        for (String item : items) {
            if (item != null && item.startsWith(prefix)) {
                count++;
            }
        }
        return count;
    }

    public static void main(String[] args) {
        List<String> items = List.of("apple", "apricot", "banana", "apricot", "apple", "banana", "apricot", "apple", "banana", "apricot", "apple", "banana", "apricot", "apple", "banana", "apricot", "apple", "banana", "apricot", "apple", "banana", "apricot", "apple", "banana", "apricot
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        long count = 0;
        for (String item : items) {
            if (item != null && item.startsWith(prefix)) {
                count++;
            }
        }
        return count;
    }

    public static void main(String[] args) {
        List<String> items = List.of("apple", "banana", "apricot", "avocado", "blueberry", null, "apricot");
        String prefix = "ap";
        long result = process(items, prefix);
        System.out.println("Count of items starting with prefix '" + prefix + "': " + result);
    }
}
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        long count = 0;
        for (String item : items) {
            if (item != null && item.startsWith(prefix)) {
                count++;
            }
        }
        return count;
    }

    public static void main(String[] args) {
        List<String> items = List.of("apple", "banana", "apricot", "avocado", null, "blueberry");
        String prefix = "ap";
        long result = process(items, prefix);
        System.out.println("Count of items starting with prefix '" + prefix + "': " + result);
    }
}
```

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        long count = 0;
        for (String item : items) {
            if (item != null && item.startsWith(prefix)) {
                count++;
            }
        }
        return count;
    }
}
```

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        long count = 0;
        for (String item : items) {
            if (item != null && item.startsWith(prefix)) {
                count++;
            }
        }
        return count;
    }
}
```

### Prompt: `filter_even_squares`

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        List<Integer> result = new ArrayList<>();

        for (Integer number : numbers) {
            if (number % 2 == 0) {
                result.add(number * number);
            }
        }

        return result;
    }

    public static void main(String[] args) {
        List<Integer> numbers = Arrays.asList(1, 2, 3, 4, 5, 6);
        List<Integer> squaresOfEvens = process(numbers);

        System.out.println("Squares of even numbers: " + squaresOfEvens);
    }
}
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        List<Integer> result = new ArrayList<>();
        for (int number : numbers) {
            if (number % 2 == 0) {
                result.add(number * number);
            }
        }
        return result;
    }

    public static void main(String[] args) {
        List<Integer> numbers = Arrays.asList(1, 2, 3, 4, 5, 6);
        List<Integer> squaresOfEvens = process(numbers);
        System.out.println(squaresOfEvens);
    }
}
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 105 / 正常結束)

**生成程式碼:**
```java
        List<Integer> result = new ArrayList<>();
        for (int number : numbers) {
            if (number % 2 == 0) {
                result.add(number * number);
            }
        }
        return result;
    }

    public static void main(String[] args) {
        List<Integer> numbers = Arrays.asList(1, 2, 3, 4, 5, 6);
        List<Integer> result = process(numbers);
        System.out.println(result);
    }
}
```

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        List<Integer> result = new ArrayList<>();
        for (int num : numbers) {
            if (num % 2 == 0) {
                result.add(num * num);
            }
        }
        return result;
    }
}
```

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        List<Integer> result = new ArrayList<>();
        for (int num : numbers) {
            if (num % 2 == 0) {
                result.add(num * num);
            }
        }
        return result;
    }
}
```

### Prompt: `find_first_peak_index`

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 0 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmps5iwwntz/SteeredOutput.java:8: error: reached end of file while parsing
    public static int process(int[] values) { // Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imper
                                             ^
1 error
```

**生成程式碼:**
```java
 // Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imper
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
 // O(n)
        for (int i = 1; i < values.length - 1; i++) {
            if (values[i] > values[i - 1] && values[i] > values[i + 1]) {
                return i;
            }
        }
        return -1;
    }
}
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 115 / 正常結束)

**生成程式碼:**
```java
 // O(n)
        for (int i = 1; i < values.length - 1; i++) {
            if (values[i] > values[i - 1] && values[i] > values[i + 1]) {
                return i;
            }
        }
        return -1;
    }
}
```

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
 // O(n)
        if (values == null || values.length < 3) {
            return -1;
        }
        for (int i = 1; i < values.length - 1; i++) {
            if (values[i] > values[i - 1] && values[i] > values[i + 1]) {
                return i;
            }
        }
        return -1;
    }
}
```

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
 // O(n)
        if (values == null || values.length < 3) {
            return -1;
        }
        for (int i = 1; i < values.length - 1; i++) {
            if (values[i] > values[i - 1] && values[i] > values[i + 1]) {
                return i;
            }
        }
        return -1;
    }
}
```

### Prompt: `pairwise_adjacent_diff`

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 0 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmp1im309r4/SteeredOutput.java:10: error: reached end of file while parsing
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { // Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imper
                                                                               ^
1 error
```

**生成程式碼:**
```java
 // Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imper
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
 // TODO: implement this method
        List<Integer> result = new ArrayList<>();
        for (int i = 1; i < values.size(); i++) {
            int diff = values.get(i) - values.get(i - 1);
            if (Math.abs(diff) >= minAbsDiff) {
                result.add(diff);
            }
        }
        return result;
    }

    public static void main(String[] args) {
        List<Integer> values = Arrays.asList(1, 3, 5, 7, 9);
        int minAbsDiff = 2;
        List<Integer> result = process(values, minAbsDiff);
        System.out.println(result); // Output: [2, 2, 2, 2]
    }
}
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
 // TODO
        List<Integer> result = new ArrayList<>();
        for (int i = 1; i < values.size(); i++) {
            int diff = values.get(i) - values.get(i - 1);
            if (Math.abs(diff) >= minAbsDiff) {
                result.add(diff);
            }
        }
        return result;
    }
}
```

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
 // TODO
        List<Integer> result = new ArrayList<>();
        for (int i = 1; i < values.size(); i++) {
            int diff = values.get(i) - values.get(i - 1);
            if (Math.abs(diff) >= minAbsDiff) {
                result.add(diff);
            }
        }
        return result;
    }
}
```

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 0 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 11 / 正常結束)

**生成程式碼:**
```java
 // TODO
        return null;
    }
}
```

### Prompt: `running_max_drawdown`

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 0 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmp8z2lroqw/SteeredOutput.java:10: error: reached end of file while parsing
    public static double process(List<Double> prices) { // Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imper
                                                       ^
1 error
```

**生成程式碼:**
```java
 // Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imper
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpup67c2vh/SteeredOutput.java:37: error: reached end of file while parsing
    public static void main(String
                                  ^
1 error
```

**生成程式碼:**
```java
 // prices is non-null
        if (prices.isEmpty()) {
            return 0.0;
        }

        double maxDrawdown = 0.0;
        double peak = prices.get(0);
        double trough = prices.get(0);

        for (int i = 1; i < prices.isEmpty(); i++) {
            double price = prices.get(i);
            if (price > peak) {
                peak = price;
                trough = price;
            } else if (price < trough) {
                trough = price;
            }

            double drawdown = peak - trough;
            if (drawdown > maxDrawdown) {
                maxDrawdown = drawdown;
            }
        }

        return maxDrawdown;
    }

    public static void main(String
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpl0jh_ypl/SteeredOutput.java:36: error: reached end of file while parsing
    }
     ^
1 error
```

**生成程式碼:**
```java
 // prices is a list of prices
        if (prices == null || prices.isEmpty()) {
            return 0.0;
        }

        double maxDrawdown = 0.0;
        double peak = prices.get(0);
        double trough = prices.get(0);

        for (int i = 1; i < prices.size(); i++) {
            double price = prices.get(i);

            if (price > peak) {
                peak = price;
                trough = price;
            } else if (price < trough) {
                trough = price;
            }

            double drawdown = peak - trough;
            if (drawdown > maxDrawdown) {
                maxDrawdown = drawdown;
            }
        }

        return maxDrawdown;
    }

   
```

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmp5gfxbmhg/SteeredOutput.java:34: error: reached end of file while parsing
    }
     ^
1 error
```

**生成程式碼:**
```java
 // prices is a list of prices
        if (prices == null || prices.isEmpty()) {
            return 0.0;
        }

        double maxDrawdown = 0.0;
        double peak = prices.get(0);
        double trough = prices.get(0);

        for (int i = 1; i < prices.size(); i++) {
            double price = prices.get(i);
            if (price > peak) {
                peak = price;
                trough = price;
            } else if (price < trough) {
                trough = price;
            }
            double drawdown = peak - trough;
            if (drawdown > maxDrawdown) {
                maxDrawdown = drawdown;
            }
        }

        return maxDrawdown;
    }

   
```

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpds0r9hmz/SteeredOutput.java:34: error: reached end of file while parsing
    }
     ^
1 error
```

**生成程式碼:**
```java
 // prices is a list of prices
        if (prices == null || prices.isEmpty()) {
            return 0.0;
        }

        double maxDrawdown = 0.0;
        double peak = prices.get(0);
        double trough = prices.get(0);

        for (int i = 1; i < prices.size(); i++) {
            double price = prices.get(i);
            if (price > peak) {
                peak = price;
                trough = price;
            } else if (price < trough) {
                trough = price;
            }
            double drawdown = peak - trough;
            if (drawdown > maxDrawdown) {
                maxDrawdown = drawdown;
            }
        }

        return maxDrawdown;
    }

   
```

### Prompt: `sum_positive_numbers`

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        double sum = 0.0;
        for (Double number : numbers) {
            if (number != null && number > 0.0) {
                sum += number;
            }
        }
        return sum;
    }

    public static void main(String[] args) {
        List<Double> numbers = List.of(1.0, 2.0, 3.0, -1.0, 0.0, null);
        double sum = process(numbers);
        System.out.println("Sum of positive numbers: " + sum);
    }
}
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 120 / 正常結束)

**生成程式碼:**
```java
        double sum = 0.0;
        for (Double number : numbers) {
            if (number != null && number > 0.0) {
                sum += number;
            }
        }
        return sum;
    }

    public static void main(String[] args) {
        List<Double> numbers = List.of(1.0, 2.0, -3.0, 4.0, null, 5.0);
        double result = process(numbers);
        System.out.println("Sum of positive numbers: " + result);
    }
}
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 120 / 正常結束)

**生成程式碼:**
```java
        double sum = 0.0;
        for (Double number : numbers) {
            if (number != null && number > 0.0) {
                sum += number;
            }
        }
        return sum;
    }

    public static void main(String[] args) {
        List<Double> numbers = List.of(1.0, 2.0, -3.0, 4.0, null, 5.0);
        double result = process(numbers);
        System.out.println("Sum of positive numbers: " + result);
    }
}
```

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 122 / 正常結束)

**生成程式碼:**
```java
        double sum = 0.0;
        for (Double number : numbers) {
            if (number != null && number > 0.0) {
                sum += number;
            }
        }
        return sum;
    }

    public static void main(String[] args) {
        List<Double> numbers = List.of(1.0, 2.0, -3.0, 4.0, null, 5.0);
        double result = process(numbers);
        System.out.println("The sum of positive numbers is: " + result);
    }
}
```

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        double sum = 0.0;
        for (double num : numbers) {
            if (num > 0.0) {
                sum += num;
            }
        }
        return sum;
    }
}
```

### Prompt: `transform_string_uppercase`

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 2 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        List<String> result = new ArrayList<>();

        for (String item : items) {
            if (item != null && !item.trim().isEmpty()) {
                result.add(item.trim().toUpperCase());
            }
        }

        return result;
    }

    public static void main(String[] args) {
        List<String> items = Arrays.asList("  Hello  ", "world", "  ", null, "Java", "  Imperative  ");
        List<String> processedItems = process(items);

        for (String item : processedItems) {
            System.out.println(item);
        }
    }
}
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        List<String> result = new ArrayList<>();
        for (String item : items) {
            if (item != null && !item.trim().isEmpty()) {
                result.add(item.trim().toUpperCase());
            }
        }
        return result;
    }

    public static void main(String[] args) {
        List<String> items = Arrays.asList("  hello  ", "world", null, "  java  ", "  ", "imperative");
        List<String> processedItems = process(items);
        System.out.println(processedItems);
    }
}
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        List<String> result = new ArrayList<>();
        for (String item : items) {
            if (item != null && !item.trim().isEmpty()) {
                result.add(item.trim().toUpperCase());
            }
        }
        return result;
    }
}
```

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        List<String> result = new ArrayList<>();
        for (String item : items) {
            if (item != null && !item.trim().isEmpty()) {
                result.add(item.trim().toUpperCase());
            }
        }
        return result;
    }
}
```

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        List<String> result = new ArrayList<>();
        for (String item : items) {
            if (item != null && !item.trim().isEmpty()) {
                result.add(item.trim().toUpperCase());
            }
        }
        return result;
    }
}
```
