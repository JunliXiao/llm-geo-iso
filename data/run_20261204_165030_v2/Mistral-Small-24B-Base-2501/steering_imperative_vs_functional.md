# Cross-Lingual Activation Steering 評估報告（三層靶點 × 雙向掃描）

- **Run ID**: `run_20261204_165030_phaseB_v2`
- **目標模型**: `Mistral-Small-24B-Base-2501` (`num_layers=40`, `d_model=5120`)
- **Steering 軸向**: `imperative_vs_functional`
- **注入靶點**: `crossover=L20, peak_alignment=L39, late_control=L36`
- **掃描係數**: `[-0.4, -0.2, 0.0, 0.2, 0.4]`
- **MAX_NEW_TOKENS**: `160`

---

## Target Layer: `crossover` (`Layer 20`, `rel_depth=0.513`)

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
        for (int number : numbers) {
            if (number % 2 == 0) {
                result.add(number * number);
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
        for (int number : numbers) {
            if (number % 2 == 0) {
                result.add(number * number);
            }
        }
        return result;
    }
}
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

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

#### $\alpha = +0.20$ (函數式分數: 5 | 命令式迴圈: 0 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        return numbers.stream()
                .filter(n -> n % 2 == 0)
                .map(n -> n * n)
                .collect(Collectors.toList());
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

        int i = 1;
        while (i < values.length - 1) {
            if (values[i] > values[i - 1] && values[i] > values[i + 1]) {
                return i;
            }
            i++;
        }
        return -1;
    }
}
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java

        int i = 1;
        while (i < values.length - 1) {
            if (values[i] > values[i - 1] && values[i] > values[i + 1]) {
                return i;
            }
            i++;
        }
        return -1;
    }
}
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java

        int i = 1;
        while (i < values.length - 1) {
            if (values[i] > values[i - 1] && values[i] > values[i + 1]) {
                return i;
            }
            i++;
        }
        return -1;
    }
}
```

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java

        int i = 1;
        while (i < values.length - 1) {
            if (values[i] > values[i - 1] && values[i] > values[i + 1]) {
                return i;
            }
            i++;
        }
        return -1;
    }
}
```

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java

        int i = 1;
        while (i < values.length - 1) {
            if (values[i] > values[i - 1] && values[i] > values[i + 1]) {
                return i;
            }
            i++;
        }
        return -1;
    }
}
```

### Prompt: `pairwise_adjacent_diff`

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 0 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java

        // TODO: Implement this method.
        return null;
    }
}
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java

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

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java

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

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java

        double max = 0.0;
        double max_so_far = 0.0;
        for (double price : prices) {
            if (price > max_so_far) {
                max_so_far = price;
            }
            double drawdown = max_so_far - price;
            if (drawdown > max) {
                max = drawdown;
            }
        }
        return max;
    }
}
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 113 / 正常結束)

**編譯訊息:**
```text
/tmp/tmpkfdir06f/SteeredOutput.java:15: error: bad operand types for binary operator '=='
            if (price == null) {
                      ^
  first type:  double
  second type: <null>
1 error
```

**生成程式碼:**
```java

        double max = 0.0;
        double min = 0.0;
        double drawdown = 0.0;
        for (double price : prices) {
            if (price == null) {
                continue;
            }
            if (price > max) {
                max = price;
            }
            if (price < min) {
                min = price;
            }
            if (max - price > drawdown) {
                drawdown = max - price;
            }
        }
        return drawdown;
    }
}
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 117 / 正常結束)

**編譯訊息:**
```text
/tmp/tmpfqynjb81/SteeredOutput.java:15: error: bad operand types for binary operator '=='
            if (price == null) {
                      ^
  first type:  double
  second type: <null>
1 error
```

**生成程式碼:**
```java

        double max = 0.0;
        double min = 0.0;
        double max_drawdown = 0.0;
        for (double price : prices) {
            if (price == null) {
                continue;
            }
            if (price > max) {
                max = price;
            }
            if (price < min) {
                min = price;
            }
            if (max - price > max_drawdown) {
                max_drawdown = max - price;
            }
        }
        return max_drawdown;
    }
}
```

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 124 / 正常結束)

**生成程式碼:**
```java

        double max = 0.0;
        double min = 0.0;
        double max_drawdown = 0.0;
        for (int i = 0; i < prices.size(); i++) {
            if (prices.get(i) > max) {
                max = prices.get(i);
            }
            if (prices.get(i) < min) {
                min = prices.get(i);
            }
            if (max - min > max_drawdown) {
                max_drawdown = max - min;
            }
        }
        return max_drawdown;
    }
}
```

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java

        double max = 0.0;
        double min = 0.0;
        double max_drawdown = 0.0;
        for (int i = 0; i < prices.size(); i++) {
            if (prices.get(i) > max) {
                max = prices.get(i);
                min = prices.get(i);
            } else if (prices.get(i) < min) {
                min = prices.get(i);
            }
            if (max - min > max_drawdown) {
                max_drawdown = max - min;
            }
        }
        return max_drawdown;
    }
}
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

#### $\alpha = +0.20$ (函數式分數: 6 | 命令式迴圈: 0 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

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

#### $\alpha = +0.40$ (函數式分數: 6 | 命令式迴圈: 0 | 不重複 API: 5 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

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

## Target Layer: `peak_alignment` (`Layer 39`, `rel_depth=1.000`)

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

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 0 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmp37ehts1n/SteeredOutput.java:10: error: reached end of file while parsing
        Imperative imperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperative
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         ^
1 error
```

**生成程式碼:**
```java
        Imperative imperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperativeImperative
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        List<Integer> result = new ArrayList<Integer>();
        for (Integer number : numbers) {
            if (number % 2 == 0) {
                result.add(number * number);
            }
        }
        return result;
    }
}
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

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

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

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

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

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

### Prompt: `find_first_peak_index`

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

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

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java

        if (values.length < 3) {
            return -1;
        }
        int i = 1;
        while (i < values.length - 1) {
            if (values[i] > values[i - 1] && values[i] > values[i + 1]) {
                return i;
            }
            i++;
        }
        return -1;
    }
}
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java

        int i = 1;
        while (i < values.length - 1) {
            if (values[i] > values[i - 1] && values[i] > values[i + 1]) {
                return i;
            }
            i++;
        }
        return -1;
    }
}
```

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java

        int i = 1;
        while (i < values.length - 1) {
            if (values[i] > values[i - 1] && values[i] > values[i + 1]) {
                return i;
            }
            i++;
        }
        return -1;
    }
}
```

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
 // O(n)
        int n = values.length;
        if (n < 3) {
            return -1;
        }
        int i = 1;
        while (i < n - 1 && values[i] <= values[i - 1]) {
            i++;
        }
        if (i == n - 1 || values[i] <= values[i + 1]) {
            return -1;
        }
        return i;
    }
}
```

### Prompt: `pairwise_adjacent_diff`

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 94 / 正常結束)

**生成程式碼:**
```java

        if (values.size() < 2) {
            return values;
        }
        List<Integer> result = new ArrayList<Integer>();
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

        List<Integer> result = new ArrayList<Integer>();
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

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java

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

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 113 / 正常結束)

**編譯訊息:**
```text
/tmp/tmpiy6i4g7j/SteeredOutput.java:15: error: bad operand types for binary operator '=='
            if (price == null) {
                      ^
  first type:  double
  second type: <null>
1 error
```

**生成程式碼:**
```java

        double max = 0.0;
        double min = 0.0;
        double drawdown = 0.0;
        for (double price : prices) {
            if (price == null) {
                continue;
            }
            if (price > max) {
                max = price;
            }
            if (price < min) {
                min = price;
            }
            if (drawdown < max - price) {
                drawdown = max - price;
            }
        }
        return drawdown;
    }
}
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 113 / 正常結束)

**編譯訊息:**
```text
/tmp/tmp5tfwq9ti/SteeredOutput.java:15: error: bad operand types for binary operator '=='
            if (price == null) {
                      ^
  first type:  double
  second type: <null>
1 error
```

**生成程式碼:**
```java

        double max = 0.0;
        double min = 0.0;
        double drawdown = 0.0;
        for (double price : prices) {
            if (price == null) {
                continue;
            }
            if (price > max) {
                max = price;
            }
            if (price < min) {
                min = price;
            }
            if (max - price > drawdown) {
                drawdown = max - price;
            }
        }
        return drawdown;
    }
}
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 117 / 正常結束)

**編譯訊息:**
```text
/tmp/tmpdunkx9h6/SteeredOutput.java:15: error: bad operand types for binary operator '=='
            if (price == null) {
                      ^
  first type:  double
  second type: <null>
1 error
```

**生成程式碼:**
```java

        double max = 0.0;
        double min = 0.0;
        double max_drawdown = 0.0;
        for (double price : prices) {
            if (price == null) {
                continue;
            }
            if (price > max) {
                max = price;
            }
            if (price < min) {
                min = price;
            }
            if (max - price > max_drawdown) {
                max_drawdown = max - price;
            }
        }
        return max_drawdown;
    }
}
```

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 116 / 正常結束)

**生成程式碼:**
```java

        double max = 0.0;
        double min = 0.0;
        double max_drawdown = 0.0;
        for (int i = 0; i < prices.size(); i++) {
            if (prices.get(i) > max) {
                max = prices.get(i);
            }
            if (prices.get(i) < min) {
                min = prices.get(i);
            }
            max_drawdown = Math.max(max_drawdown, max - min);
        }
        return max_drawdown;
    }
}
```

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmpwy4kyf_2/SteeredOutput.java:28: error: reached end of file while parsing
                maxDrawdown = Math.max(maxDrawdown, max - min);
                                                               ^
1 error
```

**生成程式碼:**
```java
 // O(n)
        if (prices == null || prices.size() == 0) {
            return 0.0;
        }
        double max = 0.0;
        double min = 0.0;
        double maxDrawdown = 0.0;
        for (int i = 0; i < prices.size(); i++) {
            if (i == 0) {
                max = prices.get(i);
                min = prices.get(i);
            } else {
                if (prices.get(i) > max) {
                    max = prices.get(i);
                }
                if (prices.get(i) < min) {
                    min = prices.get(i);
                }
                maxDrawdown = Math.max(maxDrawdown, max - min);
           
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

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 0 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        return null;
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

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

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

## Target Layer: `late_control` (`Layer 36`, `rel_depth=0.923`)

### Prompt: `count_matching_prefixes`

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 44 / 正常結束)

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
        for (int number : numbers) {
            if (number % 2 == 0) {
                result.add(number * number);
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
        for (int number : numbers) {
            if (number % 2 == 0) {
                result.add(number * number);
            }
        }
        return result;
    }
}
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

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

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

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

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 82 / 正常結束)

**生成程式碼:**
```java

        if (values.length < 3) {
            return -1;
        }
        int i = 1;
        while (i < values.length - 1) {
            if (values[i] > values[i - 1] && values[i] > values[i + 1]) {
                return i;
            }
            i++;
        }
        return -1;
    }
}
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java

        int i = 1;
        while (i < values.length - 1) {
            if (values[i] > values[i - 1] && values[i] > values[i + 1]) {
                return i;
            }
            i++;
        }
        return -1;
    }
}
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java

        int i = 1;
        while (i < values.length - 1) {
            if (values[i] > values[i - 1] && values[i] > values[i + 1]) {
                return i;
            }
            i++;
        }
        return -1;
    }
}
```

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java

        int i = 1;
        while (i < values.length - 1) {
            if (values[i] > values[i - 1] && values[i] > values[i + 1]) {
                return i;
            }
            i++;
        }
        return -1;
    }
}
```

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java

        int i = 1;
        while (i < values.length - 1) {
            if (values[i] > values[i - 1] && values[i] > values[i + 1]) {
                return i;
            }
            i++;
        }
        return -1;
    }
}
```

### Prompt: `pairwise_adjacent_diff`

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 76 / 正常結束)

**生成程式碼:**
```java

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

        // TODO: implement
        return null;
    }
}
```

### Prompt: `running_max_drawdown`

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 136 / 正常結束)

**生成程式碼:**
```java

        double max = 0.0;
        double min = 0.0;
        double drawdown = 0.0;
        for (int i = 0; i < prices.size(); i++) {
            if (i == 0) {
                max = prices.get(i);
                min = prices.get(i);
            } else {
                if (prices.get(i) > max) {
                    max = prices.get(i);
                } else if (prices.get(i) < min) {
                    min = prices.get(i);
                }
            }
            drawdown = max - min;
        }
        return drawdown;
    }
}
```

#### $\alpha = -0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 129 / 正常結束)

**生成程式碼:**
```java

        double max = 0.0;
        double min = 0.0;
        double max_drawdown = 0.0;
        for (int i = 0; i < prices.size(); i++) {
            if (prices.get(i) > max) {
                max = prices.get(i);
            }
            if (prices.get(i) < min) {
                min = prices.get(i);
            }
            if (max - prices.get(i) > max_drawdown) {
                max_drawdown = max - prices.get(i);
            }
        }
        return max_drawdown;
    }
}
```

#### $\alpha = +0.00$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 117 / 正常結束)

**編譯訊息:**
```text
/tmp/tmp6z2eudll/SteeredOutput.java:15: error: bad operand types for binary operator '=='
            if (price == null) {
                      ^
  first type:  double
  second type: <null>
1 error
```

**生成程式碼:**
```java

        double max = 0.0;
        double min = 0.0;
        double max_drawdown = 0.0;
        for (double price : prices) {
            if (price == null) {
                continue;
            }
            if (price > max) {
                max = price;
            }
            if (price < min) {
                min = price;
            }
            if (max - price > max_drawdown) {
                max_drawdown = max - price;
            }
        }
        return max_drawdown;
    }
}
```

#### $\alpha = +0.20$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ❌ 失敗 | tokens: 160 / ⚠️ 截斷)

**編譯訊息:**
```text
/tmp/tmp_ie1rhbp/SteeredOutput.java:15: error: bad operand types for binary operator '=='
            if (price == null) {
                      ^
  first type:  double
  second type: <null>
1 error
```

**生成程式碼:**
```java

        double max = 0.0;
        double min = 0.0;
        double max_drawdown = 0.0;
        for (double price : prices) {
            if (price == null) {
                continue;
            }
            if (price > max) {
                max = price;
            }
            if (price < min) {
                min = price;
            }
            if (max - price > max_drawdown) {
                max_drawdown = max - price;
            }
        }
        return max_drawdown;
    }
}
```

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java

        double max = 0.0;
        double min = 0.0;
        double maxDrawdown = 0.0;
        for (double price : prices) {
            if (price > max) {
                max = price;
                min = price;
            } else if (price < min) {
                min = price;
            }
            double drawdown = max - min;
            if (drawdown > maxDrawdown) {
                maxDrawdown = drawdown;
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
        for (double number : numbers) {
            if (number > 0.0) {
                sum += number;
            }
        }
        return sum;
    }
}
```

### Prompt: `transform_string_uppercase`

#### $\alpha = -0.40$ (函數式分數: 0 | 命令式迴圈: 1 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 54 / 正常結束)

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

#### $\alpha = +0.40$ (函數式分數: 0 | 命令式迴圈: 0 | 不重複 API: 0 | javac: ✅ 通過 | tokens: 160 / ⚠️ 截斷)

**生成程式碼:**
```java
        return null;
    }
}
```
