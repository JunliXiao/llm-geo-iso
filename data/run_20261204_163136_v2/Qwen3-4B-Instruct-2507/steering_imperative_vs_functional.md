# Cross-Lingual Activation Steering 評估報告（三層靶點 × 雙向掃描）

- **Run ID**: `run_20261204_163136_phaseA_v2`
- **目標模型**: `Qwen3-4B-Instruct-2507` (`num_layers=36`, `d_model=2560`)
- **Steering 軸向**: `imperative_vs_functional`
- **注入靶點**: `crossover=L24, peak_alignment=L35, late_control=L32`
- **掃描係數**: `[-0.4, -0.2, 0.0, 0.2, 0.4]`
- **MAX_NEW_TOKENS**: `160`

---

## Target Layer: `crossover` (`Layer 24`, `rel_depth=0.686`)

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

    // Example usage
    public static void main(String[] args) {
        List<String> items = List.of("apple", "banana", "apricot", null, "cherry", "apricot", "grape");

        long matchingCount = process(items, "ap");

        System.out.println("Count of strings starting with 'ap': " + matchingCount);

        // Expected output: Count of strings starting with 'ap': 2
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
        List<String> items = List.of("apple", "banana", "apricot", null, "cherry", "avocado", null, "apricot");

        long result = process(items, "ap");

        System.out.println("Count of strings starting with 'ap': " + result);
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
        List<Integer> result = new java.util.ArrayList<>();

        for (Integer num : numbers) {
            if (num != null && num % 2 == 0) {
                result.add(num * num);
            }
        }

        return result;
    }

    // Example usage
    public static void main(String[] args) {
        List<Integer> input = java.util.Arrays.asList(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);

        List<Integer> evenSquares = process(input);

        System.out.println("Even squares: " + evenSquares);
    }
}
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        List<Integer> result = new java.util.ArrayList<>();

        for (Integer num : numbers) {
            if (num != null && num % 2 == 0) {
                result.add(num * num);
            }
        }

        return result;
    }

    // Example usage
    public static void main(String[] args) {
        List<Integer> input = List.of(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);
        List<Integer> output = process(input);

        System.out.println("Input: " + input);
        System.out.println("Output: " + output);
    }
}
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        List<Integer> result = new java.util.ArrayList<>();
        for (Integer num : numbers) {
            if (num != null && num % 2 == 0) {
                result.add(num * num);
            }
        }
        return result;
    }
}
```

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        List<Integer> result = new java.util.ArrayList<>();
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
        List<Integer> result = new java.util.ArrayList<>();
        for (int n : numbers) {
            if (n % 2 == 0) {
                result.add(n * n);
            }
        }
        return result;
    }
}
```

### Prompt: `find_first_peak_index`

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmp7xb8sjml/SteeredOutput.java:29: error: reached end of file while parsing
        int[] values2
                     ^
1 error
```

**生成程式碼:**
```java

        // Check for edge cases
        if (values.length < 3) {
            return -1;
        }

        // Iterate through the array from index 1 to length - 2
        for (int i = 1; i < values.length - 1; i++) {
            // Check if current element is greater than both neighbors
            if (values[i] > values[i - 1] && values[i] > values[i + 1]) {
                return i;
            }
        }

        // No peak found
        return -1;
    }

    // Example usage
    public static void main(String[] args) {
        int[] values1 = {1, 2, 3, 4, 5};
        int[] values2
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmp0litxxp8/SteeredOutput.java:26: error: reached end of file while parsing
        int[] values4 = {1,
                           ^
1 error
```

**生成程式碼:**
```java

        if (values.length < 3) {
            return -1;
        }

        for (int i = 1; i < values.length - 1; i++) {
            if (values[i] > values[i - 1] && values[i] > values[i + 1]) {
                return i;
            }
        }

        return -1;
    }

    public static void main(String[] args) {
        int[] values1 = {1, 2, 3, 4, 5};
        int[] values2 = {5, 4, 3, 2, 1};
        int[] values3 = {1, 3, 2, 4, 1};
        int[] values4 = {1,
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java

        if (values.length < 3) {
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

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java

        if (values.length < 3) {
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

        if (values.length < 3) {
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

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpf72u3da8/SteeredOutput.java:30: error: unclosed string literal
        System.out.println("Input: [
                           ^
/tmp/tmpf72u3da8/SteeredOutput.java:30: error: reached end of file while parsing
        System.out.println("Input: [
                                    ^
2 errors
```

**生成程式碼:**
```java

        List<Integer> result = new java.util.ArrayList<>();

        for (int i = 1; i < values.size(); i++) {
            int diff = values.get(i) - values.get(i - 1);
            if (Math.abs(diff) >= minAbsDiff) {
                result.add(diff);
            }
        }

        return result;
    }

    // Example usage and test cases
    public static void main(String[] args) {
        // Test case 1: Basic adjacent differences
        List<Integer> values1 = List.of(1, 3, 5, 7, 9);
        int minAbsDiff1 = 2;

        List<Integer> result1 = process(values1, minAbsDiff1);
        System.out.println("Input: [
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpq9cudhqe/SteeredOutput.java:31: error: reached end of file while parsing
        System.out.println("Minimum absolute difference: " +
                                                            ^
1 error
```

**生成程式碼:**
```java

        List<Integer> result = new java.util.ArrayList<>();

        for (int i = 1; i < values.size(); i++) {
            int diff = values.get(i) - values.get(i - 1);
            if (Math.abs(diff) >= minAbsDiff) {
                result.add(diff);
            }
        }

        return result;
    }

    // Example usage and test
    public static void main(String[] args) {
        List<Integer> values = List.of(1, 3, 6, 10, 15);
        int minAbsDiff = 2;

        List<Integer> result = process(values, minAbsDiff);

        System.out.println("Original values: " + values);
        System.out.println("Minimum absolute difference: " +
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java

        List<Integer> result = new java.util.ArrayList<>();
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

        List<Integer> result = new java.util.ArrayList<>();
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

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java

        List<Integer> result = new java.util.ArrayList<>();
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
/tmp/tmptkgzvo_g/SteeredOutput.java:31: error: reached end of file while parsing
            }
             ^
1 error
```

**生成程式碼:**
```java

        if (prices == null || prices.isEmpty()) {
            return 0.0;
        }

        double maxPeak = prices.get(0);
        double minTrough = prices.get(0);
        double maxDrawdown = 0.0;

        for (int i = 1; i < prices.size(); i++) {
            double price = prices.get(i);

            // Update peak if current price is higher
            if (price > maxPeak) {
                maxPeak = price;
                minTrough = price; // Reset trough to current peak
            }

            // Update trough if current price is lower
            if (price < minTrough) {
                minTrough = price;
            }

            // Update maximum drawdown (peak - trough)

           
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpljyhoqsb/SteeredOutput.java:38: error: reached end of file while parsing
        List<Double> prices = List.of(100.0, 110.0, 10
                                                      ^
1 error
```

**生成程式碼:**
```java

        if (prices == null || prices.isEmpty()) {
            return 0.0;
        }

        double maxPeak = prices.get(0);
        double maxDrawdown = 0.0;

        for (Double price : prices) {
            if (price == null) {
                continue;
            }

            if (price > maxPeak) {
                maxPeak = price;
            }

            double trough = maxPeak - price;
            if (trough > maxDrawdown) {
                maxDrawdown = trough;
            }
        }

        return maxDrawdown;
    }

    // Example usage
    public static void main(String[] args) {
        List<Double> prices = List.of(100.0, 110.0, 10
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java

        if (prices == null || prices.isEmpty()) {
            return 0.0;
        }

        double maxPeak = prices.get(0);
        double maxDrawdown = 0.0;

        for (Double price : prices) {
            if (price == null) {
                continue;
            }

            if (price > maxPeak) {
                maxPeak = price;
            }

            double currentDrawdown = maxPeak - price;
            if (currentDrawdown > maxDrawdown) {
                maxDrawdown = currentDrawdown;
            }
        }

        return maxDrawdown;
    }
}
```

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java

        if (prices == null || prices.isEmpty()) {
            return 0.0;
        }

        double maxPeak = prices.get(0);
        double maxDrawdown = 0.0;
        for (int i = 1; i < prices.size(); i++) {
            double price = prices.get(i);
            if (price > maxPeak) {
                maxPeak = price;
            } else {
                double drawdown = maxPeak - price;
                maxDrawdown = Math.max(maxDrawdown, drawdown);
            }
        }
        return maxDrawdown;
    }
}
```

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java

        if (prices == null || prices.isEmpty()) {
            return 0.0;
        }
        double max = prices.get(0);
        double min = prices.get(0);
        double result = 0.0;
        for (int i = 1; i < prices.size(); i++) {
            double price = prices.get(i);
            if (price > max) {
                max = price;
            } else if (price < min) {
                min = price;
            }
            result = Math.max(result, max - price);
        }
        return result;
    }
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

    // Example usage
    public static void main(String[] args) {
        List<Double> numbers = List.of(1.0, -2.0, 3.0, null, 4.0, 0.0, 5.0);

        double result = process(numbers);

        System.out.println("Sum of positive numbers: " + result); // Output: 12.0
    }
}
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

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

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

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

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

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

#### $\alpha = -0.40$ (函數式分數: 3 | 命令式迴圈: 0 | 不重複 API: 3 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> item != null && !item.trim().isEmpty())
                .map(item -> item.trim().toUpperCase())
                .toList();
    }

    // Example usage
    public static void main(String[] args) {
        List<String> input = List.of("  hello  ", "world", null, "  java  ", "", "  python  ");


        List<String> result = process(input);

        System.out.println(result); // Output: [HELLO, WORLD, JAVA, PYTHON]
    }
}
```

#### $\alpha = -0.20$ (函數式分數: 4 | 命令式迴圈: 0 | 不重複 API: 3 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> item != null && !item.trim().isEmpty())
                .map(String::trim)
                .map(String::toUpperCase)
                .toList();
    }

    public static void main(String[] args) {
        List<String> input = List.of("  hello  ", "world", null, "  java  ", "", "  test  ");

        List<String> result = process(input);

        System.out.println(result); // Output: [HELLO, WORLD, JAVA, TEST]
    }
}
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        List<String> result = new java.util.ArrayList<>();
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
        List<String> result = new java.util.ArrayList<>();
        for (String item : items) {
            if (item != null && !item.trim().isEmpty()) {
                result.add(item.trim().toUpperCase());
            }
        }
        return result;
    }
}
```

#### $\alpha = +0.40$ (函數式分數: 4 | 命令式迴圈: 0 | 不重複 API: 3 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> item != null && !item.trim().isEmpty())
                .map(String::trim)
                .map(String::toUpperCase)
                .toList();
    }
}
```

## Target Layer: `peak_alignment` (`Layer 35`, `rel_depth=1.000`)

### Prompt: `count_matching_prefixes`

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                          ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                      ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                  ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                              ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                          ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                      ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                  ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                              ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                          ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                      ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                  ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                              ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                          ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                      ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                  ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                              ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                          ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                      ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                  ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                              ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                          ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                      ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                  ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                              ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                          ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                      ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                  ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                              ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                          ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                      ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                  ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                              ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                          ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                      ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                  ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                              ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                          ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: ';' expected
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              ^
/tmp/tmpbycui_z_/SteeredOutput.java:20: error: reached end of file while parsing
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          ^
53 errors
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
        List<String> imper Imper imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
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
        List<String> items = List.of("apple", "banana", "apricot", null, "avocado", "grape");
        System.out.println(process(items, "ap")); // Output: 3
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

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpjrk5u19b/SteeredOutput.java:19: error: reached end of file while parsing
    }
     ^
1 error
```

**生成程式碼:**
```java
        List<Integer> result = new java.util.ArrayList<>();

        for (Integer num : numbers) {
            if (num != null && num % 2 == 0) {
                result.add(num * num);
            }
        }

        return result;
    }

    // Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imper
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        List<Integer> result = new java.util.ArrayList<>();
        for (Integer num : numbers) {
            if (num != null && num % 2 == 0) {
                result.add(num * num);
            }
        }
        return result;
    }

    public static void main(String[] args) {
        List<Integer> input = List.of(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);
        List<Integer> output = process(input);
        System.out.println(output); // Output: [4, 16, 36, 64, 100]
    }
}
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        List<Integer> result = new java.util.ArrayList<>();
        for (Integer num : numbers) {
            if (num != null && num % 2 == 0) {
                result.add(num * num);
            }
        }
        return result;
    }
}
```

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        List<Integer> result = new java.util.ArrayList<>();
        for (int num : numbers) {
            if (num % 2 == 0) {
                result.add(num * num);
            }
        }
        return result;
    }
}
```

#### $\alpha = +0.40$ (函數式分數: 3 | 命令式迴圈: 0 | 不重複 API: 3 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n % 2 == 0)
                .map(n -> n * n)
                .toList();
    }
}
```

### Prompt: `find_first_peak_index`

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmp4msc0wsk/SteeredOutput.java:22: error: reached end of file while parsing
    public static void main(String[] args) {
                                            ^
1 error
```

**生成程式碼:**
```java

        if (values.length < 3) {
            return -1;
        }

        for (int i = 1; i < values.length - 1; i++) {
            if (values[i] > values[i - 1] && values[i] > values[i + 1]) {
                return i;
            }
        }

        return -1;
    }

    public static void main(String[] args) {
        // Imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpcdvjylg8/SteeredOutput.java:26: error: reached end of file while parsing
        System.out.println(process(new int[]{1
                                              ^
1 error
```

**生成程式碼:**
```java

        if (values.length < 3) {
            return -1;
        }

        for (int i = 1; i < values.length - 1; i++) {
            if (values[i] > values[i - 1] && values[i] > values[i + 1]) {
                return i;
            }
        }

        return -1;
    }

    public static void main(String[] args) {
        // Test cases
        System.out.println(process(new int[]{1, 2, 3, 4, 5})); // Expected: -1
        System.out.println(process(new int[]{5, 4, 3, 2, 1})); // Expected: -1
        System.out.println(process(new int[]{1
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java

        if (values.length < 3) {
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

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java

        if (values.length < 3) return -1;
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

        int len = values.length;
        if (len < 3) return -1;

        for (int i = 1; i < len - 1; i++) {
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
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                           ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                       ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                   ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                               ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                           ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                       ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                   ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                               ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                           ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                       ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                   ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                               ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                           ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                       ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                   ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                               ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                           ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                       ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                   ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                               ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                           ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                       ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                   ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                               ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                           ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                       ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                   ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                               ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                           ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                       ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                   ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                               ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                                           ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                                                       ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                   ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                               ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                           ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: ';' expected
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           ^
/tmp/tmpl_fu1idv/SteeredOutput.java:11: error: reached end of file while parsing
        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       ^
78 errors
```

**生成程式碼:**
```java

        List<Integer> imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper Imper imper
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java

        List<Integer> result = new java.util.ArrayList<>();

        for (int i = 1; i < values.size(); i++) {
            int diff = values.get(i) - values.get(i - 1);
            if (Math.abs(diff) >= minAbsDiff) {
                result.add(diff);
            }
        }

        return result;
    }

    // Example usage
    public static void main(String[] args) {
        List<Integer> values = List.of(1, 3, 6, 10, 15);
        int minAbsDiff = 2;

        List<Integer> result = process(values, minAbsDiff);
        System.out.println(result); // Output: [2, 3, 4, 5]
    }
}
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java

        List<Integer> result = new java.util.ArrayList<>();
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

        if (values == null || values.size() < 2) {
            return List.of();
        }

        List<Integer> result = new java.util.ArrayList<>();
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

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java

        if (values == null || values.size() < 2) return List.of();

        List<Integer> result = new java.util.ArrayList<>();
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
/tmp/tmplo7wefwr/SteeredOutput.java:34: error: reached end of file while parsing
    }
     ^
1 error
```

**生成程式碼:**
```java

        if (prices == null || prices.isEmpty()) {
            return 0.0;
        }

        double maxPeak = prices.get(0);
        double maxDrawdown = 0.0;

        for (Double price : prices) {
            if (price == null) {
                continue;
            }

            if (price > maxPeak) {
                maxPeak = price;
            }

            double currentDrawdown = maxPeak - price;
            if (currentDrawdown > maxDrawdown) {
                maxDrawdown = currentDrawdown;
            }
        }

        return maxDrawdown;
    }

    // Imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper imper
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmp9ajpo6rk/SteeredOutput.java:38: error: reached end of file while parsing
        List<Double> prices = List.of(10.0, 15.0,
                                                 ^
1 error
```

**生成程式碼:**
```java

        if (prices == null || prices.isEmpty()) {
            return 0.0;
        }

        double maxPeak = prices.get(0);
        double maxDrawdown = 0.0;

        for (Double price : prices) {
            if (price == null) {
                continue;
            }

            if (price > maxPeak) {
                maxPeak = price;
            }

            double currentDrawdown = maxPeak - price;
            if (currentDrawdown > maxDrawdown) {
                maxDrawdown = currentDrawdown;
            }
        }

        return maxDrawdown;
    }

    // Example usage
    public static void main(String[] args) {
        List<Double> prices = List.of(10.0, 15.0,
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java

        if (prices == null || prices.isEmpty()) {
            return 0.0;
        }

        double maxPeak = prices.get(0);
        double maxDrawdown = 0.0;

        for (Double price : prices) {
            if (price == null) {
                continue;
            }

            if (price > maxPeak) {
                maxPeak = price;
            }

            double currentDrawdown = maxPeak - price;
            if (currentDrawdown > maxDrawdown) {
                maxDrawdown = currentDrawdown;
            }
        }

        return maxDrawdown;
    }
}
```

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java

        if (prices == null || prices.isEmpty()) return 0.0;
        double maxPeak = prices.get(0);
        double maxDrawdown = 0.0;
        for (int i = 1; i < prices.size(); i++) {
            double price = prices.get(i);
            if (price > maxPeak) {
                maxPeak = price;
            }
            double drawdown = maxPeak - price;
            if (drawdown > maxDrawdown) {
                maxDrawdown = drawdown;
            }
        }
        return maxDrawdown;
    }
}
```

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java

        if (prices == null || prices.isEmpty()) return 0.0;
        double maxPeak = prices.get(0);
        double minTrough = prices.get(0);
        double maxDrawdown = 0.0;
        for (int i = 1; i < prices.size(); i++) {
            double price = prices.get(i);
            if (price > maxPeak) {
                maxPeak = price;
                minTrough = price;
            } else if (price < minTrough) {
                minTrough = price;
            }
            double drawdown = maxPeak - price;
            if (drawdown > maxDrawdown) {
                maxDrawdown = drawdown;
            }
        }
        return maxDrawdown;
    }
}
```

### Prompt: `sum_positive_numbers`

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                          ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                      ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                  ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                              ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                          ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                      ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                  ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                              ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                          ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                      ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                  ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                              ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                          ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                      ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                  ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                              ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                          ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                      ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                  ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                              ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                          ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                      ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                  ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                              ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                          ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                      ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                  ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                              ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                          ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                      ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                  ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                              ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                          ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                      ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                  ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                              ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                          ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: ';' expected
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: not a statement
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           ^
/tmp/tmpcl1vsmhj/SteeredOutput.java:22: error: reached end of file while parsing
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                ^
51 errors
```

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
        List<Double> imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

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

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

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

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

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

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpyh1yxvnp/SteeredOutput.java:19: error: reached end of file while parsing
    }
     ^
1 error
```

**生成程式碼:**
```java
        List<String> result = new java.util.ArrayList<>();

        for (String item : items) {
            if (item != null && !item.trim().isEmpty()) {
                result.add(item.trim().toUpperCase());
            }
        }

        return result;
    }

    // Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative Imperative
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        List<String> result = new java.util.ArrayList<>();

        for (String item : items) {
            if (item != null && !item.trim().isEmpty()) {
                result.add(item.trim().toUpperCase());
            }
        }

        return result;
    }

    public static void main(String[] args) {
        List<String> input = List.of("  hello  ", "world", null, "  java  ", "", "  test  ");
        List<String> output = process(input);

        System.out.println(output); // Output: [HELLO, WORLD, JAVA, TEST]
    }
}
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        List<String> result = new java.util.ArrayList<>();
        for (String item : items) {
            if (item != null && !item.trim().isEmpty()) {
                result.add(item.trim().toUpperCase());
            }
        }
        return result;
    }
}
```

#### $\alpha = +0.20$ (函數式分數: 4 | 命令式迴圈: 0 | 不重複 API: 3 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> item != null && !item.trim().isEmpty())
                .map(String::trim)
                .map(String::toUpperCase)
                .toList();
    }
}
```

#### $\alpha = +0.40$ (函數式分數: 4 | 命令式迴圈: 0 | 不重複 API: 3 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> item != null && !item.trim().isEmpty())
                .map(String::trim)
                .map(String::toUpperCase)
                .toList();
    }
}
```

## Target Layer: `late_control` (`Layer 32`, `rel_depth=0.914`)

### Prompt: `count_matching_prefixes`

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpalolhgqo/SteeredOutput.java:29: error: reached end of file while parsing
        System.out.println("Count of items starting with 'imper' in empty list = " + process(emptyList, "imper"));
                                                                                                                  ^
1 error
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
        List<String> items = List.of("apple", "banana", "apricot", null, "grape", "imperium", "imperative");

        System.out.println("Count of items starting with 'imper' = " + process(items, "imper"));

        // Test with an empty list
        List<String> emptyList = List.of();

        System.out.println("Count of items starting with 'imper' in empty list = " + process(emptyList, "imper"));

        // Test with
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
        List<String> items = List.of("apple", "banana", "apricot", null, "grape", "avocado", "apple pie");
        System.out.println(process(items, "ap")); // Output: 3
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

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 42 / 正常結束)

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
        List<Integer> result = new java.util.ArrayList<>();

        for (Integer num : numbers) {
            if (num != null && num % 2 == 0) {
                result.add(num * num);
            }
        }

        return result;
    }

    public static void main(String[] args) {
        List<Integer> input = List.of(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);

        List<Integer> output = process(input);

        System.out.println("Input: " + input);
        System.out.println("Output: " + output);
    }
}
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        List<Integer> result = new java.util.ArrayList<>();

        for (Integer num : numbers) {
            if (num != null && num % 2 == 0) {
                result.add(num * num);
            }
        }

        return result;
    }

    public static void main(String[] args) {
        List<Integer> input = List.of(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);
        List<Integer> output = process(input);

        System.out.println("Input: " + input);
        System.out.println("Output: " + output);
    }
}
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        List<Integer> result = new java.util.ArrayList<>();
        for (Integer num : numbers) {
            if (num != null && num % 2 == 0) {
                result.add(num * num);
            }
        }
        return result;
    }
}
```

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 159 / 正常結束)

**生成程式碼:**
```java
        List<Integer> result = new java.util.ArrayList<>();
        for (Integer num : numbers) {
            if (num != null && num % 2 == 0) {
                result.add(num * num);
            }
        }
        return result;
    }
}
```

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 50 / 正常結束)

**生成程式碼:**
```java
        List<Integer> result = new java.util.ArrayList<>();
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

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpr_4uul5h/SteeredOutput.java:30: error: reached end of file while parsing
            System.out.println("First peak index: " +
                                                     ^
1 error
```

**生成程式碼:**
```java

        if (values.length < 3) {
            return -1;
        }

        for (int i = 1; i < values.length - 1; i++) {
            if (values[i] > values[i - 1] && values[i] > values[i + 1]) {
                return i;
            }
        }

        return -1;
    }

    public static void main(String[] args) {
        int[] values = {1, 2, 3, 4, 5, 4, 3, 2, 1};

        int index = process(values);

        if (index == -1) {
            System.out.println("No peak found.");
        } else {
            System.out.println("First peak index: " +
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java

        if (values.length < 3) {
            return -1;
        }

        for (int i = 1; i < values.length - 1; i++) {
            if (values[i] > values[i - 1] && values[i] > values[i + 1]) {
                return i;
            }
        }

        return -1;
    }

    public static void main(String[] args) {
        int[] values = {1, 2, 3, 4, 5, 4, 3, 2, 1};
        System.out.println("First peak index: " + process(values));
    }
}
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java

        if (values.length < 3) {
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

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java

        if (values.length < 3) {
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

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 79 / 正常結束)

**生成程式碼:**
```java

        if (values.length < 3) {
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

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpl9r4bbz2/SteeredOutput.java:32: error: reached end of file while parsing
        List<Integer> result = process(values, minAbsDiff);
                                                           ^
1 error
```

**生成程式碼:**
```java

        if (values == null || values.size() < 2) {
            return List.of();
        }

        List<Integer> result = new java.util.ArrayList<>();

        for (int i = 1; i < values.size(); i++) {
            int diff = values.get(i) - values.get(i - 1);
            if (Math.abs(diff) >= minAbsDiff) {
                result.add(diff);
            }
        }

        return result;
    }

    // Example usage and test
    public static void main(String[] args) {
        List<Integer> values = List.of(1, 3, 6, 10, 15);
        int minAbsDiff = 2;

        List<Integer> result = process(values, minAbsDiff);

       
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java

        List<Integer> result = new java.util.ArrayList<>();

        for (int i = 1; i < values.size(); i++) {
            int diff = values.get(i) - values.get(i - 1);
            if (Math.abs(diff) >= minAbsDiff) {
                result.add(diff);
            }
        }

        return result;
    }

    public static void main(String[] args) {
        List<Integer> values = List.of(1, 3, 6, 10, 15);
        int minAbsDiff = 2;

        List<Integer> result = process(values, minAbsDiff);
        System.out.println(result); // Output: [2, 3, 4, 5]
    }
}
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java

        List<Integer> result = new java.util.ArrayList<>();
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

        List<Integer> result = new java.util.ArrayList<>();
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

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 112 / 正常結束)

**生成程式碼:**
```java

        if (values == null || values.size() < 2) {
            return List.of(); // Return empty list if values is null or has less than 2 elements
        }

        List<Integer> result = new java.util.ArrayList<>();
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
/tmp/tmp0qmbjc06/SteeredOutput.java:37: error: reached end of file while parsing
        List<Double> prices = List.of(100.
                                          ^
1 error
```

**生成程式碼:**
```java

        if (prices == null || prices.isEmpty()) {
            return 0.0;
        }

        double maxPeak = prices.get(0);
        double maxDrawdown = 0.0;

        for (int i = 1; i < prices.size(); i++) {
            double currentPrice = prices.get(i);

            if (currentPrice > maxPeak) {
                maxPeak = currentPrice;
            }

            double currentDrawdown = maxPeak - currentPrice;

            if (currentDrawdown > maxDrawdown) {
                maxDrawdown = currentDrawdown;
            }
        }

        return maxDrawdown;
    }

    // Example usage
    public static void main(String[] args) {
        List<Double> prices = List.of(100.
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpzlxv7nyc/SteeredOutput.java:39: error: reached end of file while parsing
        List<Double
                   ^
/tmp/tmpzlxv7nyc/SteeredOutput.java:39: error: not a statement
        List<Double
            ^
2 errors
```

**生成程式碼:**
```java

        if (prices == null || prices.isEmpty()) {
            return 0.0;
        }

        double maxPeak = prices.get(0);
        double maxDrawdown = 0.0;

        for (Double price : prices) {
            if (price == null) {
                continue;
            }

            if (price > maxPeak) {
                maxPeak = price;
            }

            double currentDrawdown = maxPeak - price;
            if (currentDrawdown > maxDrawdown) {
                maxDrawdown = currentDrawdown;
            }
        }

        return maxDrawdown;
    }

    // Example usage and test cases
    public static void main(String[] args) {
        // Test case 1: Normal case with positive drawdown
        List<Double
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java

        if (prices == null || prices.isEmpty()) {
            return 0.0;
        }

        double maxPeak = prices.get(0);
        double maxDrawdown = 0.0;

        for (Double price : prices) {
            if (price == null) {
                continue;
            }

            if (price > maxPeak) {
                maxPeak = price;
            }

            double currentDrawdown = maxPeak - price;
            if (currentDrawdown > maxDrawdown) {
                maxDrawdown = currentDrawdown;
            }
        }

        return maxDrawdown;
    }
}
```

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java

        if (prices == null || prices.isEmpty()) {
            return 0.0;
        }

        double maxPeak = prices.get(0);
        double maxDrawdown = 0.0;

        for (double price : prices) {
            if (price > maxPeak) {
                maxPeak = price;
            } else {
                double drawdown = maxPeak - price;
                maxDrawdown = Math.max(maxDrawdown, drawdown);
            }
        }

        return maxDrawdown;
    }
}
```

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 114 / 正常結束)

**生成程式碼:**
```java

        if (prices == null || prices.isEmpty()) {
            return 0.0;
        }
        double maxPeak = prices.get(0);
        double maxDrawdown = 0.0;
        for (double price : prices) {
            if (price > maxPeak) {
                maxPeak = price;
            } else {
                double drawdown = maxPeak - price;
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
            if (number != null && number > 0.0) {
                sum += number;
            }
        }

        return sum;
    }

    public static void main(String[] args) {
        List<Double> numbers = List.of(1.0, -2.0, 3.0, null, 4.0, 0.0, -1.0);

        double result = process(numbers);

        System.out.println("Sum of positive numbers: " + result);
    }
}
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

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

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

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

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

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

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 49 / 正常結束)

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
        List<String> result = new java.util.ArrayList<>();

        for (String item : items) {
            if (item != null && !item.trim().isEmpty()) {
                result.add(item.trim().toUpperCase());
            }
        }

        return result;
    }

    public static void main(String[] args) {
        List<String> input = List.of("  hello  ", "world", null, "  java  ", "", "IMPERATIVE");

        List<String> output = process(input);

        System.out.println(output); // Output: [HELLO, WORLD, JAVA, IMPERATIVE]
    }
}
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        List<String> result = new java.util.ArrayList<>();

        for (String item : items) {
            if (item != null && !item.trim().isEmpty()) {
                result.add(item.trim().toUpperCase());
            }
        }

        return result;
    }

    public static void main(String[] args) {
        List<String> input = List.of("  hello  ", "world", null, "  java  ", "", "  test  ");

        List<String> output = process(input);

        System.out.println(output);
    }
}
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        List<String> result = new java.util.ArrayList<>();
        for (String item : items) {
            if (item != null && !item.trim().isEmpty()) {
                result.add(item.trim().toUpperCase());
            }
        }
        return result;
    }
}
```

#### $\alpha = +0.20$ (函數式分數: 4 | 命令式迴圈: 0 | 不重複 API: 3 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> item != null && !item.trim().isEmpty())
                .map(String::trim)
                .map(String::toUpperCase)
                .toList();
    }
}
```

#### $\alpha = +0.40$ (函數式分數: 4 | 命令式迴圈: 0 | 不重複 API: 3 | javac: ✅ 通過 | tokens: 56 / 正常結束)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> item != null && !item.trim().isEmpty())
                .map(String::trim) // trim the strings
                .map(String::toUpperCase) // convert to uppercase
                .toList(); // convert to list
    }
}
```
