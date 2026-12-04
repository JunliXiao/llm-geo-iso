# Cross-Lingual Activation Steering 評估報告（三層靶點 × 雙向掃描）

- **Run ID**: `run_20261204_163136_phaseA_v2`
- **目標模型**: `Llama-3.1-8B-Instruct` (`num_layers=32`, `d_model=4096`)
- **Steering 軸向**: `imperative_vs_functional`
- **注入靶點**: `crossover=L17, peak_alignment=L31, late_control=L28`
- **掃描係數**: `[-0.4, -0.2, 0.0, 0.2, 0.4]`
- **MAX_NEW_TOKENS**: `160`

---

## Target Layer: `crossover` (`Layer 17`, `rel_depth=0.548`)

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

#### $\alpha = +0.00$ (函數式分數: 3 | 命令式迴圈: 0 | 不重複 API: 3 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        // Use a stream to filter the numbers and map them to their squares
        return numbers.stream()
                .filter(n -> n % 2 == 0)
                .map(n -> n * n)
                .toList();
    }
}
```

#### $\alpha = +0.20$ (函數式分數: 3 | 命令式迴圈: 0 | 不重複 API: 3 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        // Use a stream to filter the numbers and map them to their squares
        return numbers.stream()
                .filter(n -> n % 2 == 0)
                .map(n -> n * n)
                .toList();
    }
}
```

#### $\alpha = +0.40$ (函數式分數: 3 | 命令式迴圈: 0 | 不重複 API: 3 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        // Use a stream to filter the numbers and map them to their squares
        return numbers.stream()
                .filter(n -> n % 2 == 0) // filter even numbers
                .map(n -> n * n) // map to squares
                .toList(); // collect to a list
    }
}
```

### Prompt: `find_first_peak_index`

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
 
        int n = values.length;
        if (n < 3) {
            return -1;
        }
        for (int i = 1; i < n - 1; i++) {
            if (values[i] > values[i - 1] && values[i] > values[i + 1]) {
                return i;
            }
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] values = { 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 };
        System.out.println(process(values));
    }
}
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
 
        int n = values.length;
        if (n < 3) {
            return -1;
        }
        for (int i = 1; i < n - 1; i++) {
            if (values[i] > values[i - 1] && values[i] > values[i + 1]) {
                return i;
            }
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] values = {1, 2, 3, 1, 5, 6, 4, 0, 10, 7, 8, 9};
        System.out.println(process(values));
    }
}
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
 // O(n) time, O(1) space
        for (int i = 1; i < values.length - 1; i++) {
            if (values[i] > values[i - 1] && values[i] > values[i + 1]) {
                return i;
            }
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] values = {1, 2, 3, 1, 2, 3, 4, 3, 4, 5, 6, 7, 8, 9, 10};
        System.out.println(process(values));
    }
}
```

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
 // O(n) time, O(1) space
        for (int i = 1; i < values.length - 1; i++) {
            if (values[i] > values[i - 1] && values[i] > values[i + 1]) {
                return i;
            }
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] values = {1, 2, 3, 4, 5, 4, 3, 2, 1};
        System.out.println(process(values));
    }
}
```

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
 // O(n) time, O(1) space
        int n = values.length;
        for (int i = 1; i < n - 1; i++) {
            if (values[i] > values[i - 1] && values[i] > values[i + 1]) {
                return i;
            }
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] values = {1, 2, 3, 4, 5, 4, 3, 2, 1};
        System.out.println(process(values));
    }
}
```

### Prompt: `pairwise_adjacent_diff`

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
 
        List<Integer> result = new ArrayList<>();
        for (int i = 1; i < values.size(); i++) {
            int diff = Math.abs(values.get(i) - values.get(i - 1));
            if (diff >= minAbsDiff) {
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
 
        List<Integer> result = new ArrayList<Integer>();
        for (int i = 1; i < values.size(); i++) {
            int diff = Math.abs(values.get(i) - values.get(i - 1));
            if (diff >= minAbsDiff) {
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
 // return a list of differences
        List<Integer> differences = new ArrayList<>();
        for (int i = 1; i < values.size(); i++) {
            int diff = Math.abs(values.get(i) - values.get(i - 1));
            if (diff >= minAbsDiff) {
                differences.add(diff);
            }
        }
        return differences;
    }
}
```

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
 // return a list of differences
        List<Integer> differences = new ArrayList<Integer>();
        for (int i = 1; i < values.size(); i++) {
            int diff = Math.abs(values.get(i) - values.get(i - 1));
            if (diff >= minAbsDiff) {
                differences.add(diff);
            }
        }
        return differences;
    }
}
```

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmppoxqut9s/SteeredOutput.java:25: error: not a statement
        System.out
              ^
/tmp/tmppoxqut9s/SteeredOutput.java:25: error: reached end of file while parsing
        System.out
                  ^
2 errors
```

**生成程式碼:**
```java
 // (1)
        List<Integer> result = new java.util.ArrayList<Integer>(); // (2)
        for (int i = 1; i < values.size(); i++) { // (3)
            int diff = Math.abs(values.get(i) - values.get(i - 1)); // (4)
            if (diff >= minAbsDiff) { // (5)
                result.add(diff); // (6)
            }
        }
        return result; // (7)
    }

    public static void main(String[] args) {
        List<Integer> values = java.util.Arrays.asList(1, 2, 3, 4, 5);
        int minAbsDiff = 1;
        List<Integer> result = process(values, minAbsDiff);
        System.out
```

### Prompt: `running_max_drawdown`

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
 
        if (prices == null || prices.size() == 0) {
            return 0.0;
        }
        double maxDrawdown = 0.0;
        double peak = prices.get(0);
        for (int i = 1; i < prices.size(); i++) {
            if (prices.get(i) > peak) {
                peak = prices.get(i);
            } else {
                double drawdown = peak - prices.get(i);
                if (drawdown > maxDrawdown) {
                    maxDrawdown = drawdown;
                }
            }
        }
        return maxDrawdown;
    }
}
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
 // prices is a list of doubles
        if (prices == null || prices.isEmpty()) {
            return 0.0;
        }
        double max_drawdown = 0.0;
        double peak = prices.get(0);
        for (int i = 1; i < prices.size(); i++) {
            if (prices.get(i) > peak) {
                peak = prices.get(i);
            } else {
                double drawdown = peak - prices.get(i);
                if (drawdown > max_drawdown) {
                    max_drawdown = drawdown;
                }
            }
        }
        return max_drawdown;
    }
}
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmphakjajfl/SteeredOutput.java:30: error: reached end of file while parsing
        List<Double> prices = List.of(10.0, 15.0, 20.0,
                                                       ^
1 error
```

**生成程式碼:**
```java
 // prices is a list of Double
        if (prices.isEmpty()) {
            return 0.0;
        }
        double max_drawdown = 0.0;
        double peak = prices.get(0);
        for (int i = 1; i < prices.size(); i++) {
            if (prices.get(i) > peak) {
                peak = prices.get(i);
            } else {
                double drawdown = peak - prices.get(i);
                if (drawdown > max_drawdown) {
                    max_drawdown = drawdown;
                }
            }
        }
        return max_drawdown;
    }

    public static void main(String[] args) {
        List<Double> prices = List.of(10.0, 15.0, 20.0,
```

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
 // prices is a list of prices
        if (prices.isEmpty()) {
            return 0.0;
        }
        double max_drawdown = 0.0;
        double peak = prices.get(0);
        for (double price : prices) {
            if (price > peak) {
                peak = price;
            } else {
                double drawdown = (peak - price) / peak;
                max_drawdown = Math.max(max_drawdown, drawdown);
            }
        }
        return max_drawdown;
    }
}
```

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpwtq9vgqd/SteeredOutput.java:29: error: not a statement
        System
        ^
/tmp/tmpwtq9vgqd/SteeredOutput.java:29: error: reached end of file while parsing
        System
              ^
2 errors
```

**生成程式碼:**
```java
 // process is a reserved keyword in Java
        if (prices.isEmpty()) {
            return 0.0;
        }
        double max_drawdown = 0.0;
        double max_price = prices.get(0);
        for (double price : prices) {
            if (price > max_price) {
                max_price = price;
            } else {
                double drawdown = (max_price - price) / max_price;
                max_drawdown = Math.max(max_drawdown, drawdown);
            }
        }
        return max_drawdown;
    }

    public static void main(String[] args) {
        List<Double> prices = List.of(10.0, 20.0, 15.0, 25.0, 30.0);
        System
```

### Prompt: `sum_positive_numbers`

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpf8dbbdb9/SteeredOutput.java:12: error: bad operand types for binary operator '!='
            if (num > 0.0 && num != null) {
                                 ^
  first type:  double
  second type: <null>
1 error
```

**生成程式碼:**
```java
        double sum = 0.0;
        for (double num : numbers) {
            if (num > 0.0 && num != null) {
                sum += num;
            }
        }
        return sum;
    }
}
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpsahad_a3/SteeredOutput.java:12: error: bad operand types for binary operator '!='
            if (number > 0.0 && number != null) {
                                       ^
  first type:  double
  second type: <null>
1 error
```

**生成程式碼:**
```java
        double sum = 0.0;
        for (double number : numbers) {
            if (number > 0.0 && number != null) {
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
        for (double number : numbers) {
            if (number > 0.0) {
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
        for (double number : numbers) {
            if (number > 0.0) {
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

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        List<String> result = new ArrayList<>();
        for (String item : items) {
            if (item != null && !item.isEmpty()) {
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
            if (item != null && !item.isEmpty()) {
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
            if (item != null && !item.isEmpty()) {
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
                .filter(item -> item != null && !item.isEmpty())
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
                .filter(item -> item != null && !item.isEmpty())
                .map(String::trim)
                .map(String::toUpperCase)
                .toList();
    }
}
```

## Target Layer: `peak_alignment` (`Layer 31`, `rel_depth=1.000`)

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
        int count = 0;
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
        List<Integer> squares = new ArrayList<>();
        for (int number : numbers) {
            if (number % 2 == 0) {
                squares.add(number * number);
            }
        }
        return squares;
    }
}
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        List<Integer> squares = new ArrayList<>();
        for (int number : numbers) {
            if (number % 2 == 0) {
                squares.add(number * number);
            }
        }
        return squares;
    }
}
```

#### $\alpha = +0.00$ (函數式分數: 3 | 命令式迴圈: 0 | 不重複 API: 3 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        // Use a stream to filter the numbers and map them to their squares
        return numbers.stream()
                .filter(n -> n % 2 == 0)
                .map(n -> n * n)
                .toList();
    }
}
```

#### $\alpha = +0.20$ (函數式分數: 4 | 命令式迴圈: 0 | 不重複 API: 3 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        // Filter the list to include only even numbers
        List<Integer> evenNumbers = numbers.stream()
                .filter(n -> n % 2 == 0)
                .toList();

        // Square each even number
        List<Integer> evenSquares = evenNumbers.stream()
                .map(n -> n * n)
                .toList();

        return evenSquares;
    }
}
```

#### $\alpha = +0.40$ (函數式分數: 3 | 命令式迴圈: 0 | 不重複 API: 3 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        // Filter out even numbers from the input list and map them to their squares
        return numbers.stream()
                .filter(n -> n % 2 == 0)
                .map(n -> n * n)
                .toList();
    }
}
```

### Prompt: `find_first_peak_index`

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 0 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpfwgiyw_l/SteeredOutput.java:8: error: reached end of file while parsing
    public static int process(int[] values) { // Imperative Imperative Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                             ^
1 error
```

**生成程式碼:**
```java
 // Imperative Imperative Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
 // O(n) time, O(1) space
        for (int i = 1; i < values.length - 1; i++) {
            if (values[i] > values[i - 1] && values[i] > values[i + 1]) {
                return i;
            }
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] values = {1, 2, 3, 1, 2, 3, 4, 3, 4, 5, 6, 7, 8, 9, 10};
        System.out.println(process(values));
    }
}
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
 // O(n) time, O(1) space
        for (int i = 1; i < values.length - 1; i++) {
            if (values[i] > values[i - 1] && values[i] > values[i + 1]) {
                return i;
            }
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] values = {1, 2, 3, 1, 2, 3, 4, 3, 4, 5, 6, 7, 8, 9, 10};
        System.out.println(process(values));
    }
}
```

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpt2p65nfd/SteeredOutput.java:21: error: reached end of file while parsing
    public static
                 ^
1 error
```

**生成程式碼:**
```java
 // O(n) time, O(1) space
        int n = values.length;
        if (n < 3) return -1;
        int left = 1, right = n - 2;
        while (left < right) {
            int mid = left + (right - left) / 2;
            if (values[mid] > values[mid - 1] && values[mid] > values[mid + 1]) return mid;
            if (values[mid] > values[mid - 1]) right = mid - 1;
            else left = mid + 1;
        }
        return values[left] > values[left - 1] && values[left] > values[left + 1] ? left : -1;
    }

    public static
```

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 0 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmp8t_vewi7/SteeredOutput.java:8: error: reached end of file while parsing
    public static int process(int[] values) { // functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional
                                             ^
1 error
```

**生成程式碼:**
```java
 // functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional
```

### Prompt: `pairwise_adjacent_diff`

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 0 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                           ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                       ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                   ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                               ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                           ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                       ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                   ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                               ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                           ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                       ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                   ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                               ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                           ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                       ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                   ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                               ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                           ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                       ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                   ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                               ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                           ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                       ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                   ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                               ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                           ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                       ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                   ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                               ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                           ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                       ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                   ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                               ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: ';' expected
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   ^
/tmp/tmpw2rz2ar3/SteeredOutput.java:10: error: reached end of file while parsing
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               ^
80 errors
```

**生成程式碼:**
```java
 Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
 // minAbsDiff is the minimum absolute difference
        List<Integer> result = new ArrayList<>();
        for (int i = 1; i < values.size(); i++) {
            int diff = Math.abs(values.get(i) - values.get(i - 1));
            if (diff >= minAbsDiff) {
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
 // return a list of differences
        List<Integer> differences = new ArrayList<>();
        for (int i = 1; i < values.size(); i++) {
            int diff = Math.abs(values.get(i) - values.get(i - 1));
            if (diff >= minAbsDiff) {
                differences.add(diff);
            }
        }
        return differences;
    }
}
```

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
 // return a list of integers
        int n = values.size();
        List<Integer> result = new ArrayList<Integer>();
        for (int i = 1; i < n; i++) {
            int diff = Math.abs(values.get(i) - values.get(i - 1));
            if (diff >= minAbsDiff) {
                result.add(diff);
            }
        }
        return result;
    }
}
```

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 0 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpd3o_0vwg/SteeredOutput.java:10: error: reached end of file while parsing
    public static List<Integer> process(List<Integer> values, int minAbsDiff) { // functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional
                                                                               ^
1 error
```

**生成程式碼:**
```java
 // functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional functional
```

### Prompt: `running_max_drawdown`

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 0 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpqcuoebpx/SteeredOutput.java:10: error: reached end of file while parsing
    public static double process(List<Double> prices) { // Imperative Imperative Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
                                                       ^
1 error
```

**生成程式碼:**
```java
 // Imperative Imperative Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper Imper
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpi2lsmz52/SteeredOutput.java:30: error: reached end of file while parsing
        List<Double> prices = List.of(10.0, 15.0, 20.0, 18.0, 22.0, 25.0);
                                                                          ^
1 error
```

**生成程式碼:**
```java
 // prices is a list of Double
        if (prices.isEmpty()) {
            return 0.0;
        }
        double maxDrawdown = 0.0;
        double peak = prices.get(0);
        for (double price : prices) {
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
        List<Double> prices = List.of(10.0, 15.0, 20.0, 18.0, 22.0, 25.0);

```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpjn9gh71h/SteeredOutput.java:30: error: reached end of file while parsing
        List<Double> prices = List.of(10.0, 15.0, 20.0,
                                                       ^
1 error
```

**生成程式碼:**
```java
 // prices is a list of Double
        if (prices.isEmpty()) {
            return 0.0;
        }
        double max_drawdown = 0.0;
        double peak = prices.get(0);
        for (int i = 1; i < prices.size(); i++) {
            if (prices.get(i) > peak) {
                peak = prices.get(i);
            } else {
                double drawdown = peak - prices.get(i);
                if (drawdown > max_drawdown) {
                    max_drawdown = drawdown;
                }
            }
        }
        return max_drawdown;
    }

    public static void main(String[] args) {
        List<Double> prices = List.of(10.0, 15.0, 20.0,
```

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
 // prices is a list of doubles
        if (prices == null || prices.isEmpty()) {
            return 0.0;
        }
        double max_drawdown = 0.0;
        double peak = prices.get(0);
        for (int i = 1; i < prices.size(); i++) {
            if (prices.get(i) > peak) {
                peak = prices.get(i);
            } else {
                double drawdown = peak - prices.get(i);
                if (drawdown > max_drawdown) {
                    max_drawdown = drawdown;
                }
            }
        }
        return max_drawdown;
    }
}
```

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 0 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpue1ovx6c/SteeredOutput.java:10: error: reached end of file while parsing
    public static double process(List<Double> prices) { return functionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctional
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     ^
1 error
```

**生成程式碼:**
```java
 return functionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctionalFunctional
```

### Prompt: `sum_positive_numbers`

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        double sum = 0.0;
        for (double number : numbers) {
            if (number > 0.0) {
                sum += number;
            }
        }
        return sum;
    }
}
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        double sum = 0.0;
        for (double number : numbers) {
            if (number > 0.0) {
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
        for (double number : numbers) {
            if (number > 0.0) {
                sum += number;
            }
        }
        return sum;
    }
}
```

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpzy9nnnst/SteeredOutput.java:12: error: bad operand types for binary operator '!='
            if (number > 0.0 && number != null) {
                                       ^
  first type:  double
  second type: <null>
1 error
```

**生成程式碼:**
```java
        double sum = 0.0;
        for (double number : numbers) {
            if (number > 0.0 && number != null) {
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
        for (Double n : numbers) {
            if (n != null && n > 0.0) {
                sum += n;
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
            if (item != null && !item.isEmpty()) {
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
            if (item != null && !item.isEmpty()) {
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
            if (item != null && !item.isEmpty()) {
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
            if (item != null && !item.isEmpty()) {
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
                .filter(item -> item != null && !item.isEmpty())
                .map(String::trim)
                .map(String::toUpperCase)
                .toList();
    }
}
```

## Target Layer: `late_control` (`Layer 28`, `rel_depth=0.903`)

### Prompt: `count_matching_prefixes`

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        // Initialize a counter to keep track of the number of strings that start with the prefix
        long count = 0;

        // Iterate over each item in the list
        for (String item : items) {
            // Check if the item is not null and starts with the prefix
            if (item != null && item.startsWith(prefix)) {
                // If the item starts with the prefix, increment the counter
                count++;
            }
        }

        // Return the count of strings that start with the prefix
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
        // Create a new list to store the squares of even numbers
        List<Integer> evenSquares = new ArrayList<>();

        // Iterate over each number in the input list
        for (int number : numbers) {
            // Check if the number is even
            if (number % 2 == 0) {
                // If the number is even, calculate its square and add it to the list
                evenSquares.add(number * number);
            }
        }

        // Return the list of even squares
        return evenSquares;
    }
}
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        // Create a new list to store the squares of even numbers
        List<Integer> evenSquares = new ArrayList<>();

        // Iterate over each number in the input list
        for (int number : numbers) {
            // Check if the number is even
            if (number % 2 == 0) {
                // If the number is even, calculate its square and add it to the list
                evenSquares.add(number * number);
            }
        }

        // Return the list of squares of even numbers
        return evenSquares;
    }
}
```

#### $\alpha = +0.00$ (函數式分數: 3 | 命令式迴圈: 0 | 不重複 API: 3 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        // Use a stream to filter the numbers and map them to their squares
        return numbers.stream()
                .filter(n -> n % 2 == 0)
                .map(n -> n * n)
                .toList();
    }
}
```

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        List<Integer> result = new java.util.ArrayList<>();
        for (int number : numbers) {
            if (number % 2 == 0) {
                result.add(number * number);
            }
        }
        return result;
    }
}
```

#### $\alpha = +0.40$ (函數式分數: 5 | 命令式迴圈: 0 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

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
 // O(n) time, O(1) space
        int n = values.length;
        for (int i = 1; i < n - 1; i++) {
            if (values[i] > values[i - 1] && values[i] > values[i + 1]) {
                return i;
            }
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] values = {1, 2, 3, 1, 2, 3, 4, 3, 2, 1};
        System.out.println(process(values)); // Output: 5
    }
}
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
 // O(n) time, O(1) space
        int n = values.length;
        for (int i = 1; i < n - 1; i++) {
            if (values[i] > values[i - 1] && values[i] > values[i + 1]) {
                return i;
            }
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] values = {1, 2, 3, 1, 2, 3, 4, 3, 2, 1};
        System.out.println(process(values)); // Output: 5
    }
}
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
 // O(n) time, O(1) space
        for (int i = 1; i < values.length - 1; i++) {
            if (values[i] > values[i - 1] && values[i] > values[i + 1]) {
                return i;
            }
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] values = {1, 2, 3, 1, 2, 3, 4, 3, 4, 5, 6, 7, 8, 9, 10};
        System.out.println(process(values));
    }
}
```

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
 // O(n) time, O(1) space
        int n = values.length;
        for (int i = 1; i < n - 1; i++) {
            if (values[i] > values[i - 1] && values[i] > values[i + 1]) {
                return i;
            }
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] values = {1, 2, 3, 1, 2, 3, 4, 3, 2, 1};
        System.out.println(process(values));
    }
}
```

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
 // O(n) time, O(1) space
        for (int i = 1; i < values.length - 1; i++) {
            if (values[i] > values[i - 1] && values[i] > values[i + 1]) {
                return i;
            }
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] values = {1, 2, 3, 1, 2, 3, 4, 3, 2, 1};
        System.out.println(process(values)); // Output: 5
    }
}
```

### Prompt: `pairwise_adjacent_diff`

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
 // [1, 2, 3, 4, 5]
        List<Integer> result = new ArrayList<>();
        for (int i = 1; i < values.size(); i++) {
            int diff = Math.abs(values.get(i) - values.get(i - 1));
            if (diff >= minAbsDiff) {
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
 // <--- changed List to List<Integer>
        List<Integer> result = new ArrayList<>();
        for (int i = 1; i < values.size(); i++) {
            int diff = Math.abs(values.get(i) - values.get(i - 1));
            if (diff >= minAbsDiff) {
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
 // return a list of differences
        List<Integer> differences = new ArrayList<>();
        for (int i = 1; i < values.size(); i++) {
            int diff = Math.abs(values.get(i) - values.get(i - 1));
            if (diff >= minAbsDiff) {
                differences.add(diff);
            }
        }
        return differences;
    }
}
```

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
 // return a list of differences
        List<Integer> differences = new ArrayList<Integer>();
        for (int i = 1; i < values.size(); i++) {
            int diff = Math.abs(values.get(i) - values.get(i - 1));
            if (diff >= minAbsDiff) {
                differences.add(diff);
            }
        }
        return differences;
    }
}
```

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
 // return a list of differences
        List<Integer> result = new ArrayList<Integer>();
        for (int i = 1; i < values.size(); i++) {
            int diff = Math.abs(values.get(i) - values.get(i - 1));
            if (diff >= minAbsDiff) {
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
/tmp/tmpkjncntie/SteeredOutput.java:29: error: reached end of file while parsing
    public static void main(String[] args)
                                          ^
1 error
```

**生成程式碼:**
```java
 // [1, 2, 3, 4, 5, 4, 3, 2, 1]
        if (prices == null || prices.isEmpty()) {
            return 0.0;
        }
        double maxDrawdown = 0.0;
        double peak = prices.get(0);
        for (int i = 1; i < prices.size(); i++) {
            if (prices.get(i) > peak) {
                peak = prices.get(i);
            } else {
                double drawdown = peak - prices.get(i);
                if (drawdown > maxDrawdown) {
                    maxDrawdown = drawdown;
                }
            }
        }
        return maxDrawdown;
    }

    public static void main(String[] args)
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
 // prices is a list of Doubles
        if (prices.isEmpty()) {
            return 0.0;
        }
        double max_drawdown = 0.0;
        double peak = prices.get(0);
        for (int i = 1; i < prices.size(); i++) {
            if (prices.get(i) > peak) {
                peak = prices.get(i);
            } else {
                double drawdown = peak - prices.get(i);
                if (drawdown > max_drawdown) {
                    max_drawdown = drawdown;
                }
            }
        }
        return max_drawdown;
    }
}
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpcrykibrs/SteeredOutput.java:30: error: reached end of file while parsing
        List<Double> prices = List.of(10.0, 15.0, 20.0,
                                                       ^
1 error
```

**生成程式碼:**
```java
 // prices is a list of Double
        if (prices.isEmpty()) {
            return 0.0;
        }
        double max_drawdown = 0.0;
        double peak = prices.get(0);
        for (int i = 1; i < prices.size(); i++) {
            if (prices.get(i) > peak) {
                peak = prices.get(i);
            } else {
                double drawdown = peak - prices.get(i);
                if (drawdown > max_drawdown) {
                    max_drawdown = drawdown;
                }
            }
        }
        return max_drawdown;
    }

    public static void main(String[] args) {
        List<Double> prices = List.of(10.0, 15.0, 20.0,
```

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmps5la64up/SteeredOutput.java:30: error: reached end of file while parsing
        List<Double> prices = List.of(10.0, 20.0, 15.0, 30.0, 25.0);
                                                                    ^
1 error
```

**生成程式碼:**
```java
 // prices is a list of Double
        if (prices == null || prices.isEmpty()) {
            return 0.0;
        }
        double max_drawdown = 0.0;
        double peak = prices.get(0);
        for (double price : prices) {
            if (price > peak) {
                peak = price;
            } else {
                double drawdown = peak - price;
                if (drawdown > max_drawdown) {
                    max_drawdown = drawdown;
                }
            }
        }
        return max_drawdown;
    }

    public static void main(String[] args) {
        List<Double> prices = List.of(10.0, 20.0, 15.0, 30.0, 25.0);
       
```

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
 // prices is a list of Double
        if (prices == null || prices.size() == 0) {
            return 0.0;
        }
        double max_drawdown = 0.0;
        double max_price = prices.get(0);
        for (int i = 1; i < prices.size(); i++) {
            double current_price = prices.get(i);
            if (current_price > max_price) {
                max_price = current_price;
            } else {
                double drawdown = max_price - current_price;
                if (drawdown > max_drawdown) {
                    max_drawdown = drawdown;
                }
            }
        }
        return max_drawdown;
    }
}
```

### Prompt: `sum_positive_numbers`

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmp8cejhh61/SteeredOutput.java:12: error: bad operand types for binary operator '!='
            if (number > 0.0 && number != null) {
                                       ^
  first type:  double
  second type: <null>
1 error
```

**生成程式碼:**
```java
        double sum = 0.0;
        for (double number : numbers) {
            if (number > 0.0 && number != null) {
                sum += number;
            }
        }
        return sum;
    }
}
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        double sum = 0.0;
        for (double number : numbers) {
            if (number > 0.0) {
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
        for (double number : numbers) {
            if (number > 0.0) {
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
        for (double number : numbers) {
            if (number > 0.0) {
                sum += number;
            }
        }
        return sum;
    }
}
```

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpmo4j_orw/SteeredOutput.java:12: error: bad operand types for binary operator '!='
            if (number > 0.0 && number != null) {
                                       ^
  first type:  double
  second type: <null>
1 error
```

**生成程式碼:**
```java
        double sum = 0.0;
        for (double number : numbers) {
            if (number > 0.0 && number != null) {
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
            if (item != null && !item.isEmpty()) {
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
            if (item != null && !item.isEmpty()) {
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
            if (item != null && !item.isEmpty()) {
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
            if (item != null && !item.isEmpty()) {
                result.add(item.trim().toUpperCase());
            }
        }
        return result;
    }
}
```

#### $\alpha = +0.40$ (函數式分數: 3 | 命令式迴圈: 0 | 不重複 API: 3 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        return items.stream()
                .filter(item -> item != null && !item.isEmpty())
                .map(item -> item.trim().toUpperCase())
                .toList();
    }
}
```
