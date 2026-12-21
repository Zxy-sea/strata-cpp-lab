window.tasks.push(...[
  {
    "id": "a01",
    "lesson": 7,
    "title": "矩阵边框求和",
    "source": "11 月 5 日作业 1",
    "question": "输入 4 行，每行 4 个绝对值不超过 1000 的整数。求四条边上的所有元素之和。每个角只计一次，输出一个整数。",
    "starter": "#include <iostream>\n\nint main() {\n    int a[4][4], sum = 0;\n    for (int i = 0; i < 4; ++i) {\n        for (int j = 0; j < 4; ++j) {\n            std::cin >> a[i][j];\n            // TODO 判断是否在边框上，再更新 sum。\n        }\n    }\n    std::cout << sum << '\\n';\n}\n",
    "solution": "#include <iostream>\n\nint main() {\n    int a[4][4], sum = 0;\n    for (int i = 0; i < 4; ++i) {\n        for (int j = 0; j < 4; ++j) {\n            std::cin >> a[i][j];\n            if (i == 0 || i == 3 || j == 0 || j == 3)\n                sum += a[i][j];\n        }\n    }\n    std::cout << sum << '\\n';\n}\n",
    "tests": [
      [
        "1 2 3 4\n5 6 7 8\n9 10 11 12\n13 14 15 16",
        "102"
      ],
      [
        "1 1 1 1\n1 1 1 1\n1 1 1 1\n1 1 1 1",
        "12"
      ],
      [
        "-1 0 0 2\n0 9 9 0\n0 9 9 0\n3 0 0 -4",
        "0"
      ],
      [
        "3 -1 0 5\n-7 100 1 -3\n8 20 1 1\n-1 9 8 -1",
        "21"
      ]
    ],
    "hint": "用一个 if 合并首行、末行、首列和末列四个条件。",
    "analysis": "第 0、3 行各取 4 个数，中间两行各取 2 个数，共取 12 个。若全 1 矩阵得到 16，说明角被重复计算。"
  },
  {
    "id": "a02",
    "lesson": 8,
    "title": "矩阵转置",
    "source": "11 月 5 日作业 2",
    "question": "编写转置函数并在 main 中调用。先输入 M、N（1 至 10），再逐行输入 M×N 个整数。输出转置后的 N 行，每行 M 个整数。元素绝对值不超过 1000。",
    "starter": "#include <iostream>\n\nvoid transpose(const int a[][10], int b[][10], int m, int n) {\n    // TODO 把 a 的每个元素写入 b 的对应位置。\n}\n\nint main() {\n    int m, n, a[10][10], b[10][10]{};\n    std::cin >> m >> n;\n    for (int i = 0; i < m; ++i)\n        for (int j = 0; j < n; ++j) std::cin >> a[i][j];\n    transpose(a, b, m, n);\n    // TODO 逐行输出转置结果。\n}\n",
    "solution": "#include <iostream>\n\nvoid transpose(const int a[][10], int b[][10], int m, int n) {\n    for (int i = 0; i < m; ++i)\n        for (int j = 0; j < n; ++j)\n            b[j][i] = a[i][j];\n}\n\nint main() {\n    int m, n, a[10][10], b[10][10]{};\n    std::cin >> m >> n;\n    for (int i = 0; i < m; ++i)\n        for (int j = 0; j < n; ++j) std::cin >> a[i][j];\n    transpose(a, b, m, n);\n    for (int i = 0; i < n; ++i) {\n        for (int j = 0; j < m; ++j) std::cout << b[i][j] << ' ';\n        std::cout << '\\n';\n    }\n}\n",
    "tests": [
      [
        "2 3\n1 2 3\n4 5 6",
        "1 4\n2 5\n3 6"
      ],
      [
        "3 1\n-2\n0\n9",
        "-2 0 9"
      ],
      [
        "2 2\n2 3\n8 5",
        "2 8\n3 5"
      ],
      [
        "1 1\n-4",
        "-4"
      ]
    ],
    "hint": "二维数组传给函数时保留列宽。原来的第 i 行第 j 列应写入第 j 行第 i 列。",
    "analysis": "转置只交换下标，数值本身不变。输出的外层循环跑 N 次，内层跑 M 次。用非方阵检查能否正确交换行列。"
  },
  {
    "id": "a03",
    "lesson": 8,
    "title": "矩阵加法",
    "source": "11 月 5 日作业 3",
    "question": "请写加法函数，存放结果后在主函数输出。输入正整数 M、N（不超过 10），依次输入两个 M 行 N 列的整数矩阵 A、B。每个元素绝对值不超过 1000。输出 A+B 的 M 行 N 列。",
    "starter": "#include <iostream>\n\nvoid add(const int a[][10], const int b[][10], int c[][10], int m, int n) {\n    // TODO 遍历 M 行 N 列，计算 c。\n}\n\nint main() {\n    int m, n, a[10][10], b[10][10], c[10][10]{};\n    std::cin >> m >> n;\n    for (int i = 0; i < m; ++i)\n        for (int j = 0; j < n; ++j) std::cin >> a[i][j];\n    for (int i = 0; i < m; ++i)\n        for (int j = 0; j < n; ++j) std::cin >> b[i][j];\n    add(a, b, c, m, n);\n    for (int i = 0; i < m; ++i) {\n        for (int j = 0; j < n; ++j) std::cout << c[i][j] << ' ';\n        std::cout << '\\n';\n    }\n}\n",
    "solution": "#include <iostream>\n\nvoid add(const int a[][10], const int b[][10], int c[][10], int m, int n) {\n    for (int i = 0; i < m; ++i)\n        for (int j = 0; j < n; ++j)\n            c[i][j] = a[i][j] + b[i][j];\n}\n\nint main() {\n    int m, n, a[10][10], b[10][10], c[10][10]{};\n    std::cin >> m >> n;\n    for (int i = 0; i < m; ++i)\n        for (int j = 0; j < n; ++j) std::cin >> a[i][j];\n    for (int i = 0; i < m; ++i)\n        for (int j = 0; j < n; ++j) std::cin >> b[i][j];\n    add(a, b, c, m, n);\n    for (int i = 0; i < m; ++i) {\n        for (int j = 0; j < n; ++j) std::cout << c[i][j] << ' ';\n        std::cout << '\\n';\n    }\n}\n",
    "tests": [
      [
        "2 2\n1 2\n3 4\n5 6\n7 8",
        "6 8\n10 12"
      ],
      [
        "1 3\n1 0 -3\n-1 4 3",
        "0 4 0"
      ],
      [
        "3 1\n-1\n0\n1\n2\n2\n2",
        "1\n2\n3"
      ]
    ],
    "hint": "两个矩阵同型，相同位置的元素直接相加。",
    "analysis": "对每一对 (i,j) 恰好计算一次。若写成 a[i][j]+b[j][i]，非方阵上的下标就可能超出有效区域。"
  },
  {
    "id": "a04",
    "lesson": 8,
    "title": "矩阵乘法",
    "source": "11 月 5 日作业 4",
    "question": "编写函数计算 A×B 并在 main 中测试。第一行输入 M、K、N（三者均为 1 至 10）。随后输入矩阵 A 的 M 行 K 列，再输入 B 的 K 行 N 列。各元素为绝对值不超过 1000 的整数。输出结果的 M 行 N 列。",
    "starter": "#include <iostream>\n\nvoid multiply(const int a[][10], const int b[][10], int c[][10],\n              int m, int k, int n) {\n    // TODO 定位结果元素，清零，再沿公共维累加乘积。\n}\n\nint main() {\n    int m, k, n, a[10][10], b[10][10], c[10][10]{};\n    std::cin >> m >> k >> n;\n    for (int i = 0; i < m; ++i)\n        for (int t = 0; t < k; ++t) std::cin >> a[i][t];\n    for (int t = 0; t < k; ++t)\n        for (int j = 0; j < n; ++j) std::cin >> b[t][j];\n    multiply(a, b, c, m, k, n);\n    for (int i = 0; i < m; ++i) {\n        for (int j = 0; j < n; ++j) std::cout << c[i][j] << ' ';\n        std::cout << '\\n';\n    }\n}\n",
    "solution": "#include <iostream>\n\nvoid multiply(const int a[][10], const int b[][10], int c[][10],\n              int m, int k, int n) {\n    for (int i = 0; i < m; ++i) {\n        for (int j = 0; j < n; ++j) {\n            c[i][j] = 0;\n            for (int t = 0; t < k; ++t)\n                c[i][j] += a[i][t] * b[t][j];\n        }\n    }\n}\n\nint main() {\n    int m, k, n, a[10][10], b[10][10], c[10][10]{};\n    std::cin >> m >> k >> n;\n    for (int i = 0; i < m; ++i)\n        for (int t = 0; t < k; ++t) std::cin >> a[i][t];\n    for (int t = 0; t < k; ++t)\n        for (int j = 0; j < n; ++j) std::cin >> b[t][j];\n    multiply(a, b, c, m, k, n);\n    for (int i = 0; i < m; ++i) {\n        for (int j = 0; j < n; ++j) std::cout << c[i][j] << ' ';\n        std::cout << '\\n';\n    }\n}\n",
    "tests": [
      [
        "2 3 2\n1 2 3\n4 5 6\n1 0\n0 1\n1 1",
        "4 5\n10 11"
      ],
      [
        "1 2 1\n3 -2\n4\n5",
        "2"
      ],
      [
        "2 1 3\n2\n-1\n0 1 3",
        "0 2 6\n0 -1 -3"
      ],
      [
        "2 2 2\n1 2\n3 4\n1 0\n0 1",
        "1 2\n3 4"
      ]
    ],
    "hint": "固定 i 和 j，取 A 的第 i 行和 B 的第 j 列，对应相乘再累加。",
    "analysis": "用第三个下标 t 走公共维度 K。每个 c[i][j] 在进入最内层之前清零。样例左上角为 1×1+2×0+3×1=4。"
  },
  {
    "id": "a05",
    "lesson": 7,
    "title": "手写字符串连接",
    "source": "11 月 23 日作业 1",
    "question": "写一个连接两个 C 字符串的函数，禁止使用 strcat。输入两行 ASCII 文本，每行不超过 100 字符，可含空格，可为空。把第二行接到第一行末尾，原样输出连接结果。",
    "starter": "#include <iostream>\n\nvoid append(char* dst, const char* src) {\n    // TODO 找到末尾，逐个复制，再写结束符。\n}\n\nint main() {\n    char a[201]{}, b[101]{};\n    std::cin.getline(a, 201);\n    std::cin.getline(b, 101);\n    append(a, b);\n    std::cout << a << '\\n';\n}\n",
    "solution": "#include <iostream>\n\nvoid append(char* dst, const char* src) {\n    while (*dst != '\\0') ++dst;\n    while (*src != '\\0') {\n        *dst = *src;\n        ++dst;\n        ++src;\n    }\n    *dst = '\\0';\n}\n\nint main() {\n    char a[201]{}, b[101]{};\n    std::cin.getline(a, 201);\n    std::cin.getline(b, 101);\n    append(a, b);\n    std::cout << a << '\\n';\n}\n",
    "tests": [
      [
        "hello\nworld\n",
        "helloworld"
      ],
      [
        "C plus\n plus\n",
        "C plus plus"
      ],
      [
        "\nabc\n",
        "abc"
      ],
      [
        "abc\n\n",
        "abc"
      ]
    ],
    "hint": "先找到目标串的结束符，再从该位置覆盖写入第二串。",
    "analysis": "第一个 while 结束时，指针恰好指向原字符串的结束符。复制完源串要补上新的结束符，目标容量至少为两串长度之和加 1。"
  },
  {
    "id": "a06",
    "lesson": 10,
    "title": "指针写回最大值和最小值",
    "source": "11 月 23 日作业 2",
    "question": "读入 n（1 至 100）及 n 个绝对值不超过 10000 的整数。编写函数，用指针遍历数组，并经两个指针参数把最大值、最小值传回主函数。依次输出最大值、最小值。",
    "starter": "#include <iostream>\n\nvoid extrema(const int* a, int n, int* hi, int* lo) {\n    // TODO 写入初值并用指针遍历。\n}\n\nint main() {\n    int a[100], n, hi = 0, lo = 0;\n    std::cin >> n;\n    for (int i = 0; i < n; ++i) std::cin >> a[i];\n    // TODO 传入两个变量的地址。\n    std::cout << hi << ' ' << lo << '\\n';\n}\n",
    "solution": "#include <iostream>\n\nvoid extrema(const int* a, int n, int* hi, int* lo) {\n    *hi = *lo = *a;\n    for (const int* p = a + 1; p < a + n; ++p) {\n        if (*p > *hi) *hi = *p;\n        if (*p < *lo) *lo = *p;\n    }\n}\n\nint main() {\n    int a[100], n, hi = 0, lo = 0;\n    std::cin >> n;\n    for (int i = 0; i < n; ++i) std::cin >> a[i];\n    extrema(a, n, &hi, &lo);\n    std::cout << hi << ' ' << lo << '\\n';\n}\n",
    "tests": [
      [
        "5\n3 7 -4 7 0",
        "7 -4"
      ],
      [
        "4\n-5 -3 -1 -3",
        "-1 -5"
      ],
      [
        "1\n42",
        "42 42"
      ]
    ],
    "hint": "用首元素同时初始化两个极值。*hi 表示写回的值，hi 是接收地址的参数。",
    "analysis": "初始化为 0 会在全正或全负数据上出错。p 可以移动到 a+n 用于结束判断，最后可读取的位置是 a+n-1。"
  },
  {
    "id": "a07",
    "lesson": 7,
    "title": "数组前段移到末尾",
    "source": "11 月 23 日作业 3",
    "question": "写函数 fun，把下标 0 到 p（包含 p）的全部元素移动到数组末尾，保持两段内部的顺序。输入 n、p 和 n 个整数，1≤n≤100，0≤p<n。输出移动后的全部元素。",
    "starter": "#include <iostream>\n\nvoid fun(int a[], int n, int p) {\n    // TODO 计算偏移并在旧数组中找出每个新位置的来源。\n}\n\nint main() {\n    int a[100], n, p;\n    std::cin >> n >> p;\n    for (int i = 0; i < n; ++i) std::cin >> a[i];\n    fun(a, n, p);\n    for (int i = 0; i < n; ++i) std::cout << a[i] << ' ';\n}\n",
    "solution": "#include <iostream>\n\nvoid fun(int a[], int n, int p) {\n    int old[100];\n    for (int i = 0; i < n; ++i) old[i] = a[i];\n    for (int i = 0; i < n; ++i) a[i] = old[(i + p + 1) % n];\n}\n\nint main() {\n    int a[100], n, p;\n    std::cin >> n >> p;\n    for (int i = 0; i < n; ++i) std::cin >> a[i];\n    fun(a, n, p);\n    for (int i = 0; i < n; ++i) std::cout << a[i] << ' ';\n}\n",
    "tests": [
      [
        "10 3\n1 2 3 4 5 6 7 8 9 10",
        "5 6 7 8 9 10 1 2 3 4"
      ],
      [
        "4 0\n7 8 9 -1",
        "8 9 -1 7"
      ],
      [
        "3 2\n-4 -2 9",
        "-4 -2 9"
      ],
      [
        "1 0\n0",
        "0"
      ]
    ],
    "hint": "要移动 p+1 个元素。先复制数组，再用取余让旧下标回绕。",
    "analysis": "若 p=3，新的第 0 个元素来自旧下标 4。写回前保存原始内容，避免后面的元素读到已经被改写的数据。p=n-1 时相当于整圈移动。"
  },
  {
    "id": "a08",
    "lesson": 7,
    "title": "一行文字有几个单词",
    "source": "11 月 23 日作业 4",
    "question": "写函数 fun 返回一行英文中单词的个数。输入一行 1 至 200 个字符，单词仅含小写字母，词间有一个或多个空格，开头没有空格。输出一个整数。",
    "starter": "#include <iostream>\n\nint fun(const char s[]) {\n    int count = 0;\n    // TODO 逐字符判断单词是否刚开始。\n    return count;\n}\n\nint main() {\n    char line[201];\n    std::cin.getline(line, 201);\n    std::cout << fun(line) << '\\n';\n}\n",
    "solution": "#include <iostream>\n\nint fun(const char s[]) {\n    int count = 0;\n    bool inWord = false;\n    for (int i = 0; s[i] != '\\0'; ++i) {\n        if (s[i] != ' ' && !inWord) ++count;\n        inWord = s[i] != ' ';\n    }\n    return count;\n}\n\nint main() {\n    char line[201];\n    std::cin.getline(line, 201);\n    std::cout << fun(line) << '\\n';\n}\n",
    "tests": [
      [
        "cat  dog apple",
        "3"
      ],
      [
        "aa",
        "1"
      ],
      [
        "one    two   ",
        "2"
      ],
      [
        "i am a student",
        "4"
      ]
    ],
    "hint": "记录上一个字符是否在单词里。只有从空格或行首进入字母时才计数。",
    "analysis": "用 getline 把空格一起读进来。遇到空格让 inWord 变为 false，遇到字母且 inWord 为 false 时给计数器加 1。"
  },
  {
    "id": "a09",
    "lesson": 10,
    "title": "奇数因子和个数",
    "source": "11 月 23 日作业 5",
    "question": "按原题签名 void fun(int y, int b[], int *m) 编写函数，把正整数 y（1 至 1000）的所有正奇数因子按升序存入 b，通过 m 写回个数。第一行输出个数，第二行输出各因子。",
    "starter": "#include <iostream>\n\nvoid fun(int y, int b[], int* m) {\n    // TODO 初始化计数，依次检查每个正奇数。\n}\n\nint main() {\n    int y, b[1000], n = 0;\n    std::cin >> y;\n    fun(y, b, &n);\n    std::cout << n << '\\n';\n    for (int i = 0; i < n; ++i) std::cout << b[i] << ' ';\n}\n",
    "solution": "#include <iostream>\n\nvoid fun(int y, int b[], int* m) {\n    *m = 0;\n    for (int d = 1; d <= y; d += 2) {\n        if (y % d == 0) {\n            b[*m] = d;\n            ++(*m);\n        }\n    }\n}\n\nint main() {\n    int y, b[1000], n = 0;\n    std::cin >> y;\n    fun(y, b, &n);\n    std::cout << n << '\\n';\n    for (int i = 0; i < n; ++i) std::cout << b[i] << ' ';\n}\n",
    "tests": [
      [
        "24",
        "2\n1 3"
      ],
      [
        "25",
        "3\n1 5 25"
      ],
      [
        "32",
        "1\n1"
      ],
      [
        "1",
        "1\n1"
      ],
      [
        "45",
        "6\n1 3 5 9 15 45"
      ]
    ],
    "hint": "从 1 走到 y，步长为 2。每次存入 b[*m] 后增加 *m。",
    "analysis": "初始 *m 为 0。奇数 y 本身也可能是答案，因此要检查 d==y。(*m)++ 增加计数，*m++ 会移动指针。"
  },
  {
    "id": "a10",
    "lesson": 8,
    "title": "海上重力剖面校正",
    "source": "11 月 23 日作业 6",
    "question": "输入 N（3 至 50），随后 N 行分别给出观测重力 g、测点高程 h，最后一行给出区域背景异常 R。仅 -1000<h<500 有效。自由空气校正为 0.3086h，布格校正为 0.04193×(2.67−1.03)×h。布格异常 B=g−980000+自由空气校正−布格校正，剩余异常 r=B−R。\n按原顺序每行输出从 1 开始的序号、h、g、B、r，浮点值保留两位小数。无效点 B 和 r 均为 -9999.00。末行输出有效点数 M、r 的均值及样本标准差（两位小数），M<2 时末行只输出 M 和 NA。在线样例按题面公式复算，省略表头。",
    "starter": "#include <iostream>\n#include <cmath>\n#include <iomanip>\n\nstruct Point {\n    double g, h, residual;\n    bool valid;\n};\n\nint main() {\n    int n, m = 0;\n    Point a[50]{};\n    double region, sum = 0;\n    std::cin >> n;\n    for (int i = 0; i < n; ++i) std::cin >> a[i].g >> a[i].h;\n    std::cin >> region;\n    std::cout << std::fixed << std::setprecision(2);\n    // TODO 输出每个测点，并累加有效剩余异常。\n    // TODO 检查有效数量，再算均值和样本标准差。\n}\n",
    "solution": "#include <iostream>\n#include <cmath>\n#include <iomanip>\n\nstruct Point {\n    double g, h, residual;\n    bool valid;\n};\n\nint main() {\n    int n, m = 0;\n    Point a[50]{};\n    double region, sum = 0;\n    std::cin >> n;\n    for (int i = 0; i < n; ++i) std::cin >> a[i].g >> a[i].h;\n    std::cin >> region;\n    std::cout << std::fixed << std::setprecision(2);\n    for (int i = 0; i < n; ++i) {\n        Point& p = a[i];\n        p.valid = -1000 < p.h && p.h < 500;\n        double b = -9999;\n        p.residual = -9999;\n        if (p.valid) {\n            double fa = 0.3086 * p.h;\n            double corr = 0.04193 * (2.67 - 1.03) * p.h;\n            b = p.g - 980000 + fa - corr;\n            p.residual = b - region;\n            sum += p.residual;\n            ++m;\n        }\n        std::cout << i + 1 << ' ' << p.h << ' ' << p.g\n                  << ' ' << b << ' ' << p.residual << '\\n';\n    }\n    std::cout << m << ' ';\n    if (m < 2) {\n        std::cout << \"NA\\n\";\n        return 0;\n    }\n    double mean = sum / m, squares = 0;\n    for (int i = 0; i < n; ++i) {\n        if (!a[i].valid) continue;\n        double d = a[i].residual - mean;\n        squares += d * d;\n    }\n    std::cout << mean << ' ' << std::sqrt(squares / (m - 1)) << '\\n';\n}\n",
    "tests": [
      [
        "5\n980042.5 12.6\n980066.1 25.3\n979988.2 -15.8\n980051.7 820\n980035.4 8.9\n15.2",
        "1 12.60 980042.50 45.52 30.32\n2 25.30 980066.10 72.17 56.97\n3 -15.80 979988.20 -15.59 -30.79\n4 820.00 980051.70 -9999.00 -9999.00\n5 8.90 980035.40 37.53 22.33\n4 19.71 36.78"
      ],
      [
        "3\n980001 0\n980004 0\n980006 0\n1",
        "1 0.00 980001.00 1.00 0.00\n2 0.00 980004.00 4.00 3.00\n3 0.00 980006.00 6.00 5.00\n3 2.67 2.52"
      ],
      [
        "3\n980012 -1000\n980015 500\n980000 0\n0",
        "1 -1000.00 980012.00 -9999.00 -9999.00\n2 500.00 980015.00 -9999.00 -9999.00\n3 0.00 980000.00 0.00 0.00\n1 NA"
      ],
      [
        "3\n980000 600\n980000 -1000\n980000 500\n0",
        "1 600.00 980000.00 -9999.00 -9999.00\n2 -1000.00 980000.00 -9999.00 -9999.00\n3 500.00 980000.00 -9999.00 -9999.00\n0 NA"
      ]
    ],
    "hint": "先读完输入再算剩余异常。只把有效点计入均值，随后在有效点中计算离差平方和。",
    "analysis": "样本标准差分母为 M−1。先保留完整精度求统计量，输出时才保留两位。按给定系数，原始输入首点 B=45.52、r=30.32，四个有效点均值 19.71，标准差 36.78。题面的印刷样例均值为 18.18，本站按公式验算。"
  },
  {
    "id": "a11",
    "lesson": 8,
    "title": "折射波走时直线拟合",
    "source": "11 月 23 日作业 7",
    "question": "输入 N（4 至 40），随后每行一组炮检距 x（米）和初至走时 t（毫秒）。仅 x>0 且 t>0 的点用于拟合 t=kx+b。设有效点数为 M，D=MΣx²−(Σx)²。计算 k=(MΣxt−ΣxΣt)/D，b=(Σt−kΣx)/M，视速度为 1/k 米每毫秒或 1000/k 米每秒，SSE=Σ(t−kx−b)²。\n依次输出每个点的序号（从 1 开始）、x、t 和状态（1 有效，0 无效）。末行依次输出 M、k、b、两种单位下的速度、SSE，结果保留六位小数。M<3 或 D<10⁻⁶ 时末行只输出 M 和 NA。|k|<10⁻¹² 时两种速度均填 NA。验算采用题面公式。",
    "starter": "#include <iostream>\n#include <cmath>\n#include <iomanip>\n\nint main() {\n    int n, m = 0;\n    double x[40], t[40];\n    double sx = 0, st = 0, sxx = 0, sxt = 0;\n    std::cin >> n;\n    std::cout << std::fixed << std::setprecision(6);\n    // TODO 输出每行数据，累计有效点的四个和。\n    // TODO 检查条件，求斜率、截距、视速度和 SSE。\n}\n",
    "solution": "#include <iostream>\n#include <cmath>\n#include <iomanip>\n\nint main() {\n    int n, m = 0;\n    double x[40], t[40];\n    double sx = 0, st = 0, sxx = 0, sxt = 0;\n    std::cin >> n;\n    std::cout << std::fixed << std::setprecision(6);\n    for (int i = 0; i < n; ++i) {\n        std::cin >> x[i] >> t[i];\n        bool valid = x[i] > 0 && t[i] > 0;\n        std::cout << i + 1 << ' ' << x[i] << ' ' << t[i] << ' '\n                  << valid << '\\n';\n        if (!valid) continue;\n        ++m;\n        sx += x[i];\n        st += t[i];\n        sxx += x[i] * x[i];\n        sxt += x[i] * t[i];\n    }\n    double d = m * sxx - sx * sx;\n    std::cout << m << ' ';\n    if (m < 3 || d < 1e-6) {\n        std::cout << \"NA\\n\";\n        return 0;\n    }\n    double k = (m * sxt - sx * st) / d;\n    double b = (st - k * sx) / m;\n    double sse = 0;\n    for (int i = 0; i < n; ++i) {\n        if (x[i] <= 0 || t[i] <= 0) continue;\n        double err = t[i] - (k * x[i] + b);\n        sse += err * err;\n    }\n    std::cout << k << ' ' << b << ' ';\n    if (std::abs(k) < 1e-12) std::cout << \"NA NA \";\n    else std::cout << 1 / k << ' ' << 1000 / k << ' ';\n    std::cout << sse << '\\n';\n}\n",
    "tests": [
      [
        "6\n100 22.1\n200 34.5\n300 47.2\n400 59.8\n-50 12.3\n500 72.5",
        "1 100.000000 22.100000 1\n2 200.000000 34.500000 1\n3 300.000000 47.200000 1\n4 400.000000 59.800000 1\n5 -50.000000 12.300000 0\n6 500.000000 72.500000 1\n5 0.126100 9.390000 7.930214 7930.214116 0.027000"
      ],
      [
        "4\n1 3\n2 5\n3 7\n4 9",
        "1 1.000000 3.000000 1\n2 2.000000 5.000000 1\n3 3.000000 7.000000 1\n4 4.000000 9.000000 1\n4 2.000000 1.000000 0.500000 500.000000 0.000000"
      ],
      [
        "4\n0 1\n-1 3\n20 5\n50 1",
        "1 0.000000 1.000000 0\n2 -1.000000 3.000000 0\n3 20.000000 5.000000 1\n4 50.000000 1.000000 1\n2 NA"
      ],
      [
        "4\n10 20\n10 30\n10 15\n-10 2",
        "1 10.000000 20.000000 1\n2 10.000000 30.000000 1\n3 10.000000 15.000000 1\n4 -10.000000 2.000000 0\n3 NA"
      ],
      [
        "4\n1 10\n2 10\n3 10\n4 10",
        "1 1.000000 10.000000 1\n2 2.000000 10.000000 1\n3 3.000000 10.000000 1\n4 4.000000 10.000000 1\n4 0.000000 10.000000 NA NA 0.000000"
      ]
    ],
    "hint": "累加四个和时跳过无效测点，先检查 M 和 D 再做除法。保留原数组供第二遍计算残差。",
    "analysis": "原始样例中 5 个有效点得到 k=0.1261、b=9.39、SSE=0.027。原题印刷样例写作 0.1260、9.51、0.14。计算速度和残差时使用尚未四舍五入的拟合参数。"
  },
  {
    "id": "a12",
    "lesson": 8,
    "title": "地磁日变插值",
    "source": "11 月 23 日作业 8",
    "question": "先输入日变采样数 K（2 至 100），然后 K 行输入严格递增的时刻与日变值。输入测点数 N（1 至 100）及背景场 Tbase，随后 N 行输入测点时刻 t、观测值 Tobs。对采样区间内的测点（含端点）做线性插值，求日变值 Td 和磁异常 Tobs−Tbase−Td。\n每行输出 t、Tobs、Td、磁异常及状态（1 有效，0 越界），越界点的 Td、磁异常都记 -9999.00。最后输出有效磁异常的最大、最小、平均值，无有效点只输出 NA。浮点数保留两位小数，按公式复算。",
    "starter": "#include <iostream>\n#include <iomanip>\n\nint main() {\n    int k, n, count = 0;\n    double x[100], y[100], base, hi = 0, lo = 0, sum = 0;\n    std::cin >> k;\n    for (int i = 0; i < k; ++i) std::cin >> x[i] >> y[i];\n    std::cin >> n >> base;\n    std::cout << std::fixed << std::setprecision(2);\n    for (int i = 0; i < n; ++i) {\n        double t, obs;\n        std::cin >> t >> obs;\n        // TODO 处理越界，定位插值区间，输出并更新有效点统计。\n    }\n    // TODO 输出最大、最小和平均磁异常。\n}\n",
    "solution": "#include <iostream>\n#include <iomanip>\n\nint main() {\n    int k, n, count = 0;\n    double x[100], y[100], base, hi = 0, lo = 0, sum = 0;\n    std::cin >> k;\n    for (int i = 0; i < k; ++i) std::cin >> x[i] >> y[i];\n    std::cin >> n >> base;\n    std::cout << std::fixed << std::setprecision(2);\n    for (int i = 0; i < n; ++i) {\n        double t, obs;\n        std::cin >> t >> obs;\n        std::cout << t << ' ' << obs << ' ';\n        if (t < x[0] || t > x[k-1]) {\n            std::cout << \"-9999.00 -9999.00 0\\n\";\n            continue;\n        }\n        int j = 0;\n        while (j + 1 < k - 1 && x[j+1] < t) ++j;\n        double r = (t - x[j]) / (x[j+1] - x[j]);\n        double td = y[j] + r * (y[j+1] - y[j]);\n        double anomaly = obs - base - td;\n        std::cout << td << ' ' << anomaly << \" 1\\n\";\n        if (count == 0 || anomaly > hi) hi = anomaly;\n        if (count == 0 || anomaly < lo) lo = anomaly;\n        sum += anomaly;\n        ++count;\n    }\n    if (count == 0) std::cout << \"NA\\n\";\n    else std::cout << hi << ' ' << lo << ' ' << sum / count << '\\n';\n}\n",
    "tests": [
      [
        "4\n8.0 48.2\n9.0 55.6\n10.0 61.3\n11.0 53.7\n3 49000.0\n8.5 49042.1\n9.2 49050.5\n12.0 49033.6",
        "8.50 49042.10 51.90 -9.80 1\n9.20 49050.50 56.74 -6.24 1\n12.00 49033.60 -9999.00 -9999.00 0\n-6.24 -9.80 -8.02"
      ],
      [
        "2\n0 1\n2 5\n3 100\n0 103\n1 102\n2 101",
        "0.00 103.00 1.00 2.00 1\n1.00 102.00 3.00 -1.00 1\n2.00 101.00 5.00 -4.00 1\n2.00 -4.00 -1.00"
      ],
      [
        "2\n1 4\n2 2\n2 12\n0 8\n3 9",
        "0.00 8.00 -9999.00 -9999.00 0\n3.00 9.00 -9999.00 -9999.00 0\nNA"
      ],
      [
        "3\n1 6\n2 3\n3 1\n1 15\n2 23",
        "2.00 23.00 3.00 5.00 1\n5.00 5.00 5.00"
      ]
    ],
    "hint": "找到一对相邻采样时刻 x[j]≤t≤x[j+1]，算出 t 在这段中的比例，再按同一比例插值。",
    "analysis": "越界点不参与最值和均值。全为负时，最大值不能从 0 开始。题面首个测点日变值印为 51.95，实际中点为 (48.2+55.6)/2=51.90，故异常为 -9.80，两个有效点均值 -8.02。"
  },
  {
    "id": "a13",
    "lesson": 12,
    "title": "复数的四则运算",
    "source": "12 月 14 日作业 1",
    "question": "定义类 complex，包含复数加、减、乘、除和显示功能。输入 a b c d，表示 z=a+bi、w=c+di，四个数为绝对值不超过 100 的整数。依次输出 z+w、z−w、z×w、z÷w，每行输出实部和虚部，保留六位小数。若 w 为零，最后一行输出 DIV0。",
    "starter": "#include <iostream>\n#include <iomanip>\n\nclass complex {\n    double re, im;\npublic:\n    complex(double a, double b) : re(a), im(b) {}\n    // TODO 定义 add、sub、mul、div 四个常成员函数，返回 complex。\n    void show() const {\n        std::cout << re << ' ' << im << '\\n';\n    }\n};\n\nint main() {\n    double a, b, c, d;\n    std::cin >> a >> b >> c >> d;\n    complex z(a, b), w(c, d);\n    std::cout << std::fixed << std::setprecision(6);\n    // TODO 调用成员函数，先判断除数再做除法。\n}\n",
    "solution": "#include <iostream>\n#include <iomanip>\n\nclass complex {\n    double re, im;\npublic:\n    complex(double a, double b) : re(a), im(b) {}\n    complex add(const complex& z) const {\n        return {re + z.re, im + z.im};\n    }\n    complex sub(const complex& z) const {\n        return {re - z.re, im - z.im};\n    }\n    complex mul(const complex& z) const {\n        return {re * z.re - im * z.im, re * z.im + im * z.re};\n    }\n    complex div(const complex& z) const {\n        double den = z.re * z.re + z.im * z.im;\n        return {(re * z.re + im * z.im) / den,\n                (im * z.re - re * z.im) / den};\n    }\n    void show() const {\n        std::cout << re << ' ' << im << '\\n';\n    }\n};\n\nint main() {\n    double a, b, c, d;\n    std::cin >> a >> b >> c >> d;\n    complex z(a, b), w(c, d);\n    std::cout << std::fixed << std::setprecision(6);\n    z.add(w).show();\n    z.sub(w).show();\n    z.mul(w).show();\n    if (c == 0 && d == 0) std::cout << \"DIV0\\n\";\n    else z.div(w).show();\n}\n",
    "tests": [
      [
        "3 2 1 -1",
        "4.000000 1.000000\n2.000000 3.000000\n5.000000 -1.000000\n0.500000 2.500000"
      ],
      [
        "1 1 0 0",
        "1.000000 1.000000\n1.000000 1.000000\n0.000000 0.000000\nDIV0"
      ],
      [
        "1 0 0 1",
        "1.000000 1.000000\n1.000000 -1.000000\n0.000000 1.000000\n0.000000 -1.000000"
      ],
      [
        "1 2 3 4",
        "4.000000 6.000000\n-2.000000 -2.000000\n-5.000000 10.000000\n0.440000 0.080000"
      ]
    ],
    "hint": "乘法中 i²=−1。除法把分子、分母同时乘以分母的共轭复数。",
    "analysis": "积为 (ac−bd)+(ad+bc)i。商的实部为 (ac+bd)/(c²+d²)，虚部为 (bc−ad)/(c²+d²)。成员函数通过 const 引用接收另一个对象，返回新的结果对象。"
  },
  {
    "id": "a14",
    "lesson": 12,
    "title": "矩阵类的四种操作",
    "source": "12 月 14 日作业 2",
    "question": "写一个 Matrix 类，支持矩阵加法、乘法、转置和显示。为方便同一组输入同时测试所有功能，在线版输入方阵阶数 n（1 至 10），接着逐行输入 n×n 的整数矩阵 A、B，元素绝对值不超过 100。依次输出 A+B、A×B、A 的转置，各占 n 行，不输出标题。",
    "starter": "#include <iostream>\n\nclass Matrix {\n    int n;\n    int a[10][10]{};\npublic:\n    Matrix(int size) : n(size) {}\n    void read() {\n        for (int i = 0; i < n; ++i)\n            for (int j = 0; j < n; ++j) std::cin >> a[i][j];\n    }\n    // TODO 编写 add、mul、transpose 和 show。\n};\n\nint main() {\n    int n;\n    std::cin >> n;\n    Matrix a(n), b(n);\n    a.read();\n    b.read();\n    // TODO 依次调用三个运算的结果并显示。\n}\n",
    "solution": "#include <iostream>\n\nclass Matrix {\n    int n;\n    int a[10][10]{};\npublic:\n    Matrix(int size) : n(size) {}\n    void read() {\n        for (int i = 0; i < n; ++i)\n            for (int j = 0; j < n; ++j) std::cin >> a[i][j];\n    }\n    Matrix add(const Matrix& b) const {\n        Matrix c(n);\n        for (int i = 0; i < n; ++i)\n            for (int j = 0; j < n; ++j)\n                c.a[i][j] = a[i][j] + b.a[i][j];\n        return c;\n    }\n    Matrix mul(const Matrix& b) const {\n        Matrix c(n);\n        for (int i = 0; i < n; ++i)\n            for (int j = 0; j < n; ++j)\n                for (int k = 0; k < n; ++k)\n                    c.a[i][j] += a[i][k] * b.a[k][j];\n        return c;\n    }\n    Matrix transpose() const {\n        Matrix c(n);\n        for (int i = 0; i < n; ++i)\n            for (int j = 0; j < n; ++j)\n                c.a[j][i] = a[i][j];\n        return c;\n    }\n    void show() const {\n        for (int i = 0; i < n; ++i) {\n            for (int j = 0; j < n; ++j) std::cout << a[i][j] << ' ';\n            std::cout << '\\n';\n        }\n    }\n};\n\nint main() {\n    int n;\n    std::cin >> n;\n    Matrix a(n), b(n);\n    a.read();\n    b.read();\n    a.add(b).show();\n    a.mul(b).show();\n    a.transpose().show();\n}\n",
    "tests": [
      [
        "2\n1 2\n3 4\n1 0\n0 1",
        "2 2\n3 5\n1 2\n3 4\n1 3\n2 4"
      ],
      [
        "1\n3\n-4",
        "-1\n-12\n3"
      ],
      [
        "2\n1 2\n3 4\n5 6\n7 8",
        "6 8\n10 12\n19 22\n43 50\n1 3\n2 4"
      ],
      [
        "2\n0 2\n1 3\n0 0\n0 0",
        "0 2\n1 3\n0 0\n0 0\n0 1\n2 3"
      ]
    ],
    "hint": "把 11 月 5 日作业中的循环移入成员函数。每个运算都返回自己的结果矩阵，保留原来的 A 和 B。",
    "analysis": "类内的 a[10][10]{} 令初值全零，乘法用 += 累加。单位阵适合检查乘法，非对称矩阵能检查是否真的交换了行列。"
  },
  {
    "id": "a15",
    "lesson": 13,
    "title": "构造 box 并显示体积",
    "source": "12 月 14 日作业 3",
    "question": "定义 box 类，构造函数接收三个 double 边长，计算并存储体积。成员函数 vol() 显示该对象的体积。在线版先输入盒子个数 n（1 至 20），之后每行输入三个大于 0 且不超过 100 的边长，每个盒子输出一行体积，保留六位小数。",
    "starter": "#include <iostream>\n#include <iomanip>\n\nclass box {\n    double volume;\npublic:\n    // TODO 构造时保存体积，并提供 vol()。\n};\n\nint main() {\n    int n;\n    std::cin >> n;\n    std::cout << std::fixed << std::setprecision(6);\n    for (int i = 0; i < n; ++i) {\n        double x, y, z;\n        std::cin >> x >> y >> z;\n        // TODO 创建对象并调用 vol()。\n    }\n}\n",
    "solution": "#include <iostream>\n#include <iomanip>\n\nclass box {\n    double volume;\npublic:\n    box(double x, double y, double z) : volume(x * y * z) {}\n    void vol() const {\n        std::cout << volume << '\\n';\n    }\n};\n\nint main() {\n    int n;\n    std::cin >> n;\n    std::cout << std::fixed << std::setprecision(6);\n    for (int i = 0; i < n; ++i) {\n        double x, y, z;\n        std::cin >> x >> y >> z;\n        box b(x, y, z);\n        b.vol();\n    }\n}\n",
    "tests": [
      [
        "2\n2 3 4\n1 2.5 4",
        "24.000000\n10.000000"
      ],
      [
        "1\n0.5 0.25 0.2",
        "0.025000"
      ],
      [
        "3\n1 1 1\n2 2 2\n3 3 3",
        "1.000000\n8.000000\n27.000000"
      ]
    ],
    "hint": "构造函数与类同名，初始化列表直接给体积赋初值。",
    "analysis": "一次循环内建立一个新对象，构造时自动完成乘法。vol() 不改变对象的体积，可以定义为 const 成员函数。"
  },
  {
    "id": "a16",
    "lesson": 12,
    "title": "自定义字符串类",
    "source": "第 3 章第 29 页作业 1",
    "question": "定义 string 类，至少含 contents 和 length 两个数据成员，实现显示、求长度和追加。输入两行长度最多各 100 的 ASCII 文本。先输出原始第一行文本，再输出它的长度。把第二行追加到第一行后，再输出新文本和新长度，共四行。",
    "starter": "#include <iostream>\n\nclass string {\n    char contents[201]{};\n    int length = 0;\npublic:\n    // TODO 定义 append、size、show，保持字符和长度一致。\n};\n\nint main() {\n    string text;\n    char line[101];\n    for (int i = 0; i < 2; ++i) {\n        std::cin.getline(line, 101);\n        // TODO 追加本行并依次显示内容与长度。\n    }\n}\n",
    "solution": "#include <iostream>\n\nclass string {\n    char contents[201]{};\n    int length = 0;\npublic:\n    void append(const char* s) {\n        while (*s != '\\0' && length < 200)\n            contents[length++] = *s++;\n        contents[length] = '\\0';\n    }\n    int size() const { return length; }\n    void show() const { std::cout << contents << '\\n'; }\n};\n\nint main() {\n    string text;\n    char line[101];\n    for (int i = 0; i < 2; ++i) {\n        std::cin.getline(line, 101);\n        text.append(line);\n        text.show();\n        std::cout << text.size() << '\\n';\n    }\n}\n",
    "tests": [
      [
        "C\n++\n",
        "C\n1\nC++\n3"
      ],
      [
        "hello \nworld\n",
        "hello \n6\nhello world\n11"
      ],
      [
        "\nabc\n",
        "\n0\nabc\n3"
      ],
      [
        "hello\n\n",
        "hello\n5\nhello\n5"
      ]
    ],
    "hint": "用 contents[length] 写新字符并前进，最后写入结束符。长度统计不含结束符。",
    "analysis": "这里在全局作用域自定义 string，显式写 std::cin 和 std::cout，避免与标准库名称混用。容量为 201，可存放 200 个有效字符和终止符。"
  },
  {
    "id": "a17",
    "lesson": 12,
    "title": "用 Attribute 求统计属性",
    "source": "第 3 章第 29 页作业 2",
    "question": "定义属性类 Attribute，计算最大值、最小值、平均值和均方根。输入 n（1 至 100）以及 n 个实数，每个数绝对值不超过 1000。依题目顺序在一行输出四个数，保留六位小数。",
    "starter": "#include <iostream>\n#include <cmath>\n#include <iomanip>\n\nclass Attribute {\n    double hi = 0, lo = 0, sum = 0, sumSq = 0;\n    int count = 0;\npublic:\n    void add(double x) {\n        // TODO 处理首个值、更新极值及两个和。\n    }\n    void show() const {\n        // TODO 按次序输出四个属性。\n    }\n};\n\nint main() {\n    int n;\n    std::cin >> n;\n    Attribute stats;\n    for (int i = 0; i < n; ++i) {\n        double x;\n        std::cin >> x;\n        stats.add(x);\n    }\n    std::cout << std::fixed << std::setprecision(6);\n    stats.show();\n}\n",
    "solution": "#include <iostream>\n#include <cmath>\n#include <iomanip>\n\nclass Attribute {\n    double hi = 0, lo = 0, sum = 0, sumSq = 0;\n    int count = 0;\npublic:\n    void add(double x) {\n        if (count == 0 || x > hi) hi = x;\n        if (count == 0 || x < lo) lo = x;\n        sum += x;\n        sumSq += x * x;\n        ++count;\n    }\n    void show() const {\n        std::cout << hi << ' ' << lo << ' ' << sum / count\n                  << ' ' << std::sqrt(sumSq / count) << '\\n';\n    }\n};\n\nint main() {\n    int n;\n    std::cin >> n;\n    Attribute stats;\n    for (int i = 0; i < n; ++i) {\n        double x;\n        std::cin >> x;\n        stats.add(x);\n    }\n    std::cout << std::fixed << std::setprecision(6);\n    stats.show();\n}\n",
    "tests": [
      [
        "2\n3 4",
        "4.000000 3.000000 3.500000 3.535534"
      ],
      [
        "3\n-4 -4 -4",
        "-4.000000 -4.000000 -4.000000 4.000000"
      ],
      [
        "4\n1 -1 -1 1",
        "1.000000 -1.000000 0.000000 1.000000"
      ],
      [
        "1\n0",
        "0.000000 0.000000 0.000000 0.000000"
      ]
    ],
    "hint": "用两个累加量，一个加 x，一个加 x*x。均方根先平方，求平均，再开方。",
    "analysis": "均方根等于 sqrt(Σx²/n)。数据为 1 和 -1 时，均值为 0，均方根为 1。首个数据用于初始化最值，避免全负数组出错。"
  },
  {
    "id": "a18",
    "lesson": 7,
    "title": "冒泡排序的每一趟",
    "source": "第 2 章 116、169 页改编",
    "question": "输入 n（2 至 10）和 n 个整数。用课件中的升序冒泡法，每趟从左向右比较相邻元素并把当前最大值放到末端。为检查过程，输出每一趟后的完整数组，共 n−1 行，已经有序也继续输出。",
    "starter": "#include <iostream>\n\nint main() {\n    int n, a[10];\n    std::cin >> n;\n    for (int i = 0; i < n; ++i) std::cin >> a[i];\n    for (int end = n - 1; end > 0; --end) {\n        // TODO 将本趟最大的数送到 a[end]。\n        for (int j = 0; j < n; ++j) std::cout << a[j] << ' ';\n        std::cout << '\\n';\n    }\n}\n",
    "solution": "#include <iostream>\n\nint main() {\n    int n, a[10];\n    std::cin >> n;\n    for (int i = 0; i < n; ++i) std::cin >> a[i];\n    for (int end = n - 1; end > 0; --end) {\n        for (int j = 0; j < end; ++j) {\n            if (a[j] > a[j+1]) {\n                int t = a[j];\n                a[j] = a[j+1];\n                a[j+1] = t;\n            }\n        }\n        for (int j = 0; j < n; ++j) std::cout << a[j] << ' ';\n        std::cout << '\\n';\n    }\n}\n",
    "tests": [
      [
        "4\n4 3 2 1",
        "3 2 1 4\n2 1 3 4\n1 2 3 4"
      ],
      [
        "3\n-5 0 0",
        "-5 0 0\n-5 0 0"
      ],
      [
        "4\n2 -1 3 -1",
        "-1 2 -1 3\n-1 -1 2 3\n-1 -1 2 3"
      ],
      [
        "2\n9 1",
        "1 9"
      ]
    ],
    "hint": "若本趟最后一个参与比较的下标是 end，最后一对就是 a[end-1] 与 a[end]。",
    "analysis": "内层循环必须在 j<end 时才访问 a[j+1]。每完成一趟，右边有序区扩大一个元素。要在内层结束后打印整个数组。"
  },
  {
    "id": "a19",
    "lesson": 7,
    "title": "简单选择排序的每一趟",
    "source": "第 2 章 117 页改编",
    "question": "输入 n（2 至 10）和 n 个整数。每趟找出未排序区第一个最小值，和未排序区首元素交换。逐趟输出完整数组，一共 n−1 行。",
    "starter": "#include <iostream>\n\nint main() {\n    int n, a[10];\n    std::cin >> n;\n    for (int i = 0; i < n; ++i) std::cin >> a[i];\n    for (int i = 0; i < n - 1; ++i) {\n        // TODO 寻找未排序区最小下标并交换一次。\n        for (int j = 0; j < n; ++j) std::cout << a[j] << ' ';\n        std::cout << '\\n';\n    }\n}\n",
    "solution": "#include <iostream>\n\nint main() {\n    int n, a[10];\n    std::cin >> n;\n    for (int i = 0; i < n; ++i) std::cin >> a[i];\n    for (int i = 0; i < n - 1; ++i) {\n        int k = i;\n        for (int j = i + 1; j < n; ++j)\n            if (a[j] < a[k]) k = j;\n        int t = a[i];\n        a[i] = a[k];\n        a[k] = t;\n        for (int j = 0; j < n; ++j) std::cout << a[j] << ' ';\n        std::cout << '\\n';\n    }\n}\n",
    "tests": [
      [
        "4\n4 3 2 1",
        "1 3 2 4\n1 2 3 4\n1 2 3 4"
      ],
      [
        "4\n2 -1 3 -1",
        "-1 2 3 -1\n-1 -1 3 2\n-1 -1 2 3"
      ],
      [
        "3\n1 2 3",
        "1 2 3\n1 2 3"
      ],
      [
        "2\n7 -2",
        "-2 7"
      ]
    ],
    "hint": "先用 k 保存最小元素的下标，扫描完整段后再交换一次。",
    "analysis": "相等时不要更新 k，这样能保留最早遇到的最小值。外层循环从 0 到 n−2，最后一个元素会自动就位。"
  },
  {
    "id": "a20",
    "lesson": 8,
    "title": "就地逆序数组",
    "source": "测验 2 第 25 题改编",
    "question": "编写 void fun(int a[], int n)，直接在原数组上逆序。输入 n（1 至 100）和 n 个整数，在主函数输出调用后的数组。练习只用一个临时变量交换。",
    "starter": "#include <iostream>\n\nvoid fun(int a[], int n) {\n    // TODO 只走到数组前半段，交换首尾对应项。\n}\n\nint main() {\n    int n, a[100];\n    std::cin >> n;\n    for (int i = 0; i < n; ++i) std::cin >> a[i];\n    fun(a, n);\n    for (int i = 0; i < n; ++i) std::cout << a[i] << ' ';\n}\n",
    "solution": "#include <iostream>\n\nvoid fun(int a[], int n) {\n    for (int i = 0; i < n / 2; ++i) {\n        int t = a[i];\n        a[i] = a[n - 1 - i];\n        a[n - 1 - i] = t;\n    }\n}\n\nint main() {\n    int n, a[100];\n    std::cin >> n;\n    for (int i = 0; i < n; ++i) std::cin >> a[i];\n    fun(a, n);\n    for (int i = 0; i < n; ++i) std::cout << a[i] << ' ';\n}\n",
    "tests": [
      [
        "5\n1 2 3 4 5",
        "5 4 3 2 1"
      ],
      [
        "4\n0 -2 8 8",
        "8 8 -2 0"
      ],
      [
        "1\n4",
        "4"
      ],
      [
        "2\n2 -2",
        "-2 2"
      ]
    ],
    "hint": "下标 i 的镜像是 n-1-i，一对只交换一次。",
    "analysis": "长度为 5 时只交换 (0,4) 和 (1,3)。若循环次数达到 n，就把交换过的元素再次换回去了。数组形参允许改写调用者的元素。"
  },
  {
    "id": "a21",
    "lesson": 8,
    "title": "引用交换实参",
    "source": "第 2 章 145～146 页，测验 2 第 26 题",
    "question": "输入两个整数 x 和 y。定义函数 swap，用引用调用交换主函数中两变量的值，再按 x、y 的顺序输出。",
    "starter": "#include <iostream>\n\n// TODO 定义以两个 int 引用为形参的 swap。\n\nint main() {\n    int x, y;\n    std::cin >> x >> y;\n    swap(x, y);\n    std::cout << x << ' ' << y << '\\n';\n}\n",
    "solution": "#include <iostream>\n\nvoid swap(int& a, int& b) {\n    int t = a;\n    a = b;\n    b = t;\n}\n\nint main() {\n    int x, y;\n    std::cin >> x >> y;\n    swap(x, y);\n    std::cout << x << ' ' << y << '\\n';\n}\n",
    "tests": [
      [
        "3 8",
        "8 3"
      ],
      [
        "-5 0",
        "0 -5"
      ],
      [
        "17 17",
        "17 17"
      ]
    ],
    "hint": "要在函数内部修改主函数中的变量，请检查两个形参的类型中有没有 &。",
    "analysis": "用临时变量保存 a，随后把 b 复制给 a，再把暂存的原值赋给 b。若省掉引用符号，函数只交换本地副本。"
  },
  {
    "id": "a22",
    "lesson": 9,
    "title": "阶乘的递归出口",
    "source": "第 2 章 149 页，测验 2 第 27 题",
    "question": "用递归函数 f 求一个整数 n 的阶乘。输入 n，0≤n≤20，输出 n!。测试范围需要 long long。",
    "starter": "#include <iostream>\n\nlong long f(int n) {\n    // TODO 先写终止条件，再递归处理更小的问题。\n}\n\nint main() {\n    int n;\n    std::cin >> n;\n    std::cout << f(n) << '\\n';\n}\n",
    "solution": "#include <iostream>\n\nlong long f(int n) {\n    if (n <= 1) return 1;\n    return n * f(n - 1);\n}\n\nint main() {\n    int n;\n    std::cin >> n;\n    std::cout << f(n) << '\\n';\n}\n",
    "tests": [
      [
        "4",
        "24"
      ],
      [
        "0",
        "1"
      ],
      [
        "1",
        "1"
      ],
      [
        "20",
        "2432902008176640000"
      ]
    ],
    "hint": "先为 0 和 1 规定返回值，然后把 n! 化为 n 乘以 (n−1)!。",
    "analysis": "f(4) 递归展开到 f(1) 后依次返回 1、2、6、24。返回类型是 long long，连乘中间结果才不会在 13! 就溢出普通 32 位 int。"
  },
  {
    "id": "a23",
    "lesson": 9,
    "title": "递推求斐波那契数",
    "source": "第 2 章 150～151、212 页改编",
    "question": "第 1、2 项均为 1，之后每一项等于前两项之和。输入 n（1 至 75），用递推函数输出第 n 项，包含课件的第 40 项。采用 long long。",
    "starter": "#include <iostream>\n\nlong long fun(int n) {\n    long long previous = 1, current = 1;\n    // TODO 依次推出第 3 项至第 n 项。\n    return current;\n}\n\nint main() {\n    int n;\n    std::cin >> n;\n    std::cout << fun(n) << '\\n';\n}\n",
    "solution": "#include <iostream>\n\nlong long fun(int n) {\n    long long previous = 1, current = 1;\n    for (int i = 3; i <= n; ++i) {\n        long long next = previous + current;\n        previous = current;\n        current = next;\n    }\n    return current;\n}\n\nint main() {\n    int n;\n    std::cin >> n;\n    std::cout << fun(n) << '\\n';\n}\n",
    "tests": [
      [
        "40",
        "102334155"
      ],
      [
        "1",
        "1"
      ],
      [
        "2",
        "1"
      ],
      [
        "10",
        "55"
      ],
      [
        "75",
        "2111485077978050"
      ]
    ],
    "hint": "保留前两项，从第 3 项开始逐步更新。",
    "analysis": "第 40 项按课件直接递归会重复求很多次相同子问题。按递推版从小到大算，每项只求一次。更新第一个变量前记下两项之和。"
  },
  {
    "id": "a24",
    "lesson": 9,
    "title": "重载 Abs 函数",
    "source": "第 2 章 159～161 页",
    "question": "分别定义 Abs(int)、Abs(long) 和 Abs(float)，返回相应类型的绝对值。输入一个 int、一个 long（两者绝对值不超过 10⁸）和一个绝对值不超过 1000 的 float，在一行内按序输出三个绝对值，浮点数保留六位小数。",
    "starter": "#include <iostream>\n#include <iomanip>\n\n// TODO 写三个同名函数，每个函数使用对应的参数和返回类型。\n\nint main() {\n    int i;\n    long l;\n    float f;\n    std::cin >> i >> l >> f;\n    std::cout << Abs(i) << ' ' << Abs(l) << ' '\n              << std::fixed << std::setprecision(6) << Abs(f) << '\\n';\n}\n",
    "solution": "#include <iostream>\n#include <iomanip>\n\nint Abs(int x) { return x < 0 ? -x : x; }\nlong Abs(long x) { return x < 0 ? -x : x; }\nfloat Abs(float x) { return x < 0 ? -x : x; }\n\nint main() {\n    int i;\n    long l;\n    float f;\n    std::cin >> i >> l >> f;\n    std::cout << Abs(i) << ' ' << Abs(l) << ' '\n              << std::fixed << std::setprecision(6) << Abs(f) << '\\n';\n}\n",
    "tests": [
      [
        "10 -10000000 -3.1415",
        "10 10000000 3.141500"
      ],
      [
        "-8 23 -0.5",
        "8 23 0.5"
      ],
      [
        "0 -12 0",
        "0 12 0"
      ]
    ],
    "hint": "同名函数由形参类型区分，每个重载都按自身类型返回。",
    "analysis": "在 main 中让实参分别为 int、long、float，编译器会选择精确匹配。单独改变返回类型无法区分重载。"
  },
  {
    "id": "a25",
    "lesson": 10,
    "title": "用行指针定位二维数组",
    "source": "第 2 章 181～183 页，测验 2 第 28 题改编",
    "question": "输入 2 行 3 列的整数矩阵，随后输入行下标 i 和列下标 j（0≤i<2，0≤j<3）。声明指向一行的指针 p，用两次解引用得到目标值并输出。",
    "starter": "#include <iostream>\n\nint main() {\n    int a[2][3], i, j;\n    for (int r = 0; r < 2; ++r)\n        for (int c = 0; c < 3; ++c) std::cin >> a[r][c];\n    std::cin >> i >> j;\n    // TODO 声明行指针，并用两次解引用输出目标值。\n}\n",
    "solution": "#include <iostream>\n\nint main() {\n    int a[2][3], i, j;\n    for (int r = 0; r < 2; ++r)\n        for (int c = 0; c < 3; ++c) std::cin >> a[r][c];\n    std::cin >> i >> j;\n    int (*p)[3] = a;\n    std::cout << *(*(p + i) + j) << '\\n';\n}\n",
    "tests": [
      [
        "1 2 3\n4 5 6\n1 1",
        "5"
      ],
      [
        "9 7 5\n3 1 0\n0 2",
        "5"
      ],
      [
        "-1 0 1\n2 3 4\n0 0",
        "-1"
      ],
      [
        "2 0 -5\n-1 0 1\n1 0",
        "-1"
      ]
    ],
    "hint": "先用 p+i 找行，再对该行取首元素地址并加 j。",
    "analysis": "int (*p)[3] 表示 p 指向一个含 3 个整数的数组。*(p+i) 是第 i 行，*(*(p+i)+j) 取得行内第 j 个元素。"
  },
  {
    "id": "a26",
    "lesson": 11,
    "title": "遇到井号停止写入",
    "source": "第 2 章 227～228 页改编",
    "question": "课件演示逐字符写入文件并在 # 处停止。在线练习用标准输入流 stdin 模拟来源，用标准输出流 stdout 显示本应写入的内容。输入最多 200 个 ASCII 字符，可跨行。逐字符输出第一个 # 前的内容，省略 # 及其后文字。缺少 # 时一直复制到 EOF。",
    "starter": "#include <iostream>\n#include <cstdio>\n\nint main() {\n    // TODO 用 fgetc 读取并判断，用 fputc 写出有效字符。\n}\n",
    "solution": "#include <iostream>\n#include <cstdio>\n\nint main() {\n    int c;\n    while ((c = std::fgetc(stdin)) != EOF && c != '#') {\n        std::fputc(c, stdout);\n    }\n}\n",
    "tests": [
      [
        "China#Beijing",
        "China"
      ],
      [
        "C plus plus\nsecond line#ok",
        "C plus plus\nsecond line"
      ],
      [
        "end of file",
        "end of file"
      ],
      [
        "a##b",
        "a"
      ]
    ],
    "hint": "fgetc 的结果保存在 int 中。每次读到字符后，先检查 EOF 和 # 再写。",
    "analysis": "若先写后判断，结束标志也会被输出。真实文件版可把标准流换为安全打开的 FILE*，结束后关闭文件。用读取结果判断是否继续。"
  },
  {
    "id": "a27",
    "lesson": 11,
    "title": "按记录序号取学生数据",
    "source": "第 2 章 245 页改编",
    "question": "按课件中读取第 1、3、5、7、9 条学生记录的要求，练习识别记录位置。在线版以标准输入流模拟记录文件。输入 10 行，每行一个整数编号和一个整数成绩。使用 fscanf 读取数据，仅输出奇数序号的记录，每行一个编号和一个成绩。序号从 1 开始，和学生编号无关。",
    "starter": "#include <iostream>\n#include <cstdio>\n\nint main() {\n    int id, score;\n    for (int i = 1; i <= 10; ++i) {\n        // TODO 依序读取，输出奇数序号的记录。\n    }\n}\n",
    "solution": "#include <iostream>\n#include <cstdio>\n\nint main() {\n    int id, score;\n    for (int i = 1; i <= 10; ++i) {\n        if (std::fscanf(stdin, \"%d%d\", &id, &score) != 2) return 1;\n        if (i % 2 == 1) std::fprintf(stdout, \"%d %d\\n\", id, score);\n    }\n}\n",
    "tests": [
      [
        "10 89\n20 56\n30 90\n40 61\n50 80\n60 99\n70 45\n80 53\n90 75\n100 70",
        "10 89\n30 90\n50 80\n70 45\n90 75"
      ],
      [
        "2 0\n1 1\n4 2\n3 3\n6 4\n5 5\n8 6\n7 7\n10 8\n9 9",
        "2 0\n4 2\n6 4\n8 6\n10 8"
      ],
      [
        "1 1\n2 2\n3 3\n4 4\n5 5\n6 6\n7 7\n8 8\n9 9\n10 10",
        "1 1\n3 3\n5 5\n7 7\n9 9"
      ]
    ],
    "hint": "读一条记录就推进一次序号。用读入成功的项数判断 fscanf 是否读到了两个整数。",
    "analysis": "此题顺序读取文本记录，偶数序号也要读走。若在可定位的二进制定长记录文件里直接访问第 i 条，偏移量是 (i-1)*sizeof(Record)。"
  },
  {
    "id": "a28",
    "lesson": 13,
    "title": "成员对象的构造与析构",
    "source": "第 3 章 60～61 页改编",
    "question": "按课件定义 StudentID 和 Student 类。输入两个不含空格的英文姓名，第一个姓名后有学号，第二个使用默认学号 0。按输入顺序构造两个局部 Student 对象。StudentID 构造时输出 id 加学号，Student 构造函数体中输出 name 加姓名。StudentID 析构时输出 end 加学号。每次输出占一行，标签与值用空格隔开。",
    "starter": "#include <iostream>\n#include <string>\n\nclass StudentID {\n    int value;\npublic:\n    // TODO 建立和销毁学号时打印相应行。\n};\n\nclass Student {\n    StudentID id;\npublic:\n    // TODO 用初始化列表构造成员，学号参数默认为 0。\n};\n\nint main() {\n    std::string first, second;\n    int number;\n    std::cin >> first >> number >> second;\n    Student s(first, number);\n    Student t(second);\n}\n",
    "solution": "#include <iostream>\n#include <string>\n\nclass StudentID {\n    int value;\npublic:\n    StudentID(int id) : value(id) {\n        std::cout << \"id \" << value << '\\n';\n    }\n    ~StudentID() {\n        std::cout << \"end \" << value << '\\n';\n    }\n};\n\nclass Student {\n    StudentID id;\npublic:\n    Student(const std::string& name, int number = 0) : id(number) {\n        std::cout << \"name \" << name << '\\n';\n    }\n};\n\nint main() {\n    std::string first, second;\n    int number;\n    std::cin >> first >> number >> second;\n    Student s(first, number);\n    Student t(second);\n}\n",
    "tests": [
      [
        "Randy 9818\nJenny",
        "id 9818\nname Randy\nid 0\nname Jenny\nend 0\nend 9818"
      ],
      [
        "Alice 1 Bob",
        "id 1\nname Alice\nid 0\nname Bob\nend 0\nend 1"
      ],
      [
        "Ann 57 Max",
        "id 57\nname Ann\nid 0\nname Max\nend 0\nend 57"
      ]
    ],
    "hint": "在 Student 的初始化列表中构造 StudentID 成员。用默认参数 0 表示省略学号。",
    "analysis": "某个 Student 的成员先于外层构造函数体建立。两个局部对象离开同一作用域时，后构造的先析构。把 end 的输出交给 StudentID 的析构函数。"
  },
  {
    "id": "a29",
    "lesson": 14,
    "title": "Person 的深拷贝",
    "source": "第 3 章 78～81 页改编",
    "question": "类 Person 用 char* 保存动态分配的姓名。输入一个 1 至 30 个字母的姓名和一个替换字母。用原对象构造副本，仅改副本的第一个字母。先输出原姓名，再输出新姓名，每个姓名一行。实现深拷贝，并在析构时释放资源。",
    "starter": "#include <iostream>\n#include <cstring>\n\nclass Person {\n    char* name;\npublic:\n    Person(const char* s) : name(new char[std::strlen(s) + 1]) {\n        std::strcpy(name, s);\n    }\n    // TODO 写拷贝构造函数和析构函数。\n    Person& operator=(const Person&) = delete;\n    void changeFirst(char c) { name[0] = c; }\n    void show() const { std::cout << name << '\\n'; }\n};\n\nint main() {\n    char s[31], c;\n    std::cin >> s >> c;\n    Person original(s);\n    Person copy = original;\n    copy.changeFirst(c);\n    original.show();\n    copy.show();\n}\n",
    "solution": "#include <iostream>\n#include <cstring>\n\nclass Person {\n    char* name;\npublic:\n    Person(const char* s) : name(new char[std::strlen(s) + 1]) {\n        std::strcpy(name, s);\n    }\n    Person(const Person& other)\n        : name(new char[std::strlen(other.name) + 1]) {\n        std::strcpy(name, other.name);\n    }\n    ~Person() { delete[] name; }\n    Person& operator=(const Person&) = delete;\n    void changeFirst(char c) { name[0] = c; }\n    void show() const { std::cout << name << '\\n'; }\n};\n\nint main() {\n    char s[31], c;\n    std::cin >> s >> c;\n    Person original(s);\n    Person copy = original;\n    copy.changeFirst(c);\n    original.show();\n    copy.show();\n}\n",
    "tests": [
      [
        "Randy J",
        "Randy\nJandy"
      ],
      [
        "Ann X",
        "Ann\nXnn"
      ],
      [
        "M C",
        "M\nC"
      ],
      [
        "John J",
        "John\nJohn"
      ]
    ],
    "hint": "拷贝构造时为副本分配新的字符数组，容量为源串长度加一。",
    "analysis": "按成员复制指针会让两对象共享同一地址。这里用独立缓冲区复制含结束符的内容，用 delete[] 释放。此练习禁用赋值，只训练初始化新副本。"
  },
  {
    "id": "a30",
    "lesson": 14,
    "title": "堆上建立对象数组",
    "source": "第 3 章 69～71 页改编",
    "question": "课件使用 new[] 建立对象数组。输入 n（1 至 30）和 n 个学生成绩（0 至 100 的整数）。动态建立 n 个 Student 对象，每个对象保存一个成绩，输出所有成绩的平均值（六位小数），并释放对象数组。",
    "starter": "#include <iostream>\n#include <iomanip>\n\nclass Student {\n    int score = 0;\npublic:\n    void read() { std::cin >> score; }\n    int get() const { return score; }\n};\n\nint main() {\n    int n;\n    std::cin >> n;\n    double sum = 0;\n    // TODO 创建对象数组、读入数据、统计并释放。\n    std::cout << std::fixed << std::setprecision(6) << sum / n << '\\n';\n}\n",
    "solution": "#include <iostream>\n#include <iomanip>\n\nclass Student {\n    int score = 0;\npublic:\n    void read() { std::cin >> score; }\n    int get() const { return score; }\n};\n\nint main() {\n    int n;\n    std::cin >> n;\n    double sum = 0;\n    Student* students = new Student[n];\n    for (int i = 0; i < n; ++i) {\n        students[i].read();\n        sum += students[i].get();\n    }\n    delete[] students;\n    std::cout << std::fixed << std::setprecision(6) << sum / n << '\\n';\n}\n",
    "tests": [
      [
        "3\n80 85 90",
        "85.000000"
      ],
      [
        "1\n100",
        "100.000000"
      ],
      [
        "3\n0 0 1",
        "0.333333"
      ],
      [
        "5\n90 60 82 78 92",
        "80.400000"
      ]
    ],
    "hint": "用 new Student[n] 得到首元素指针。接口 read() 读入成绩，get() 返回该对象的成绩。",
    "analysis": "数组里的每个对象都应能默认构造。用 double 保存总和，整数除法会损失小数部分。最后用 delete[] 对应 new[]。"
  },
  {
    "id": "a31",
    "lesson": 10,
    "title": "用函数指针选择运算",
    "source": "第 2 章 197 页改编",
    "question": "输入两个绝对值均不超过 10000 的整数 a、b 和操作号 n。操作号 1 求较大值，2 求较小值，3 求和。分别定义这三个函数，并把所选函数作为指针参数传给 fun，输出返回的整数。",
    "starter": "#include <iostream>\n\nint maximum(int a, int b) { return a > b ? a : b; }\nint minimum(int a, int b) { return a < b ? a : b; }\nint add(int a, int b) { return a + b; }\n\nint fun(int x, int y, int (*p)(int, int)) {\n    // TODO 通过函数指针调用选中的运算。\n}\n\nint main() {\n    int a, b, n;\n    std::cin >> a >> b >> n;\n    // TODO 根据操作号选择函数，传给 fun 并输出返回值。\n}\n",
    "solution": "#include <iostream>\n\nint maximum(int a, int b) { return a > b ? a : b; }\nint minimum(int a, int b) { return a < b ? a : b; }\nint add(int a, int b) { return a + b; }\n\nint fun(int x, int y, int (*p)(int, int)) {\n    return p(x, y);\n}\n\nint main() {\n    int a, b, n;\n    std::cin >> a >> b >> n;\n    int (*operation)(int, int) = add;\n    if (n == 1) operation = maximum;\n    if (n == 2) operation = minimum;\n    std::cout << fun(a, b, operation) << '\\n';\n}\n",
    "tests": [
      [
        "10 20 1",
        "20"
      ],
      [
        "5 -2 2",
        "-2"
      ],
      [
        "8 5 3",
        "13"
      ],
      [
        "-10 -10 1",
        "-10"
      ]
    ],
    "hint": "三个函数的签名都是 int(int,int)。指针形参写成 int (*p)(int,int)。",
    "analysis": "函数名作为实参时可以转换为函数指针。在 fun 内通过 p(x,y) 间接调用选中的函数。声明函数指针时不能遗漏 *p 两侧的括号。"
  },
  {
    "id": "a32",
    "lesson": 12,
    "title": "Point 类与极坐标",
    "source": "第 3 章 27～30 页改编",
    "question": "定义 Point 类，用 Set(x,y) 保存直角坐标，提供 angle() 和 radius() 常成员函数。输入两个绝对值不超过 1000 的实数 x、y，点不在原点。依次输出极角（角度制）和半径，均保留六位小数。按课件算法以 atan2(y,x) 计算弧度，在线判题用 acos(-1.0) 表示 π。",
    "starter": "#include <iostream>\n#include <cmath>\n#include <iomanip>\n\nclass Point {\n    double x = 0, y = 0;\npublic:\n    // TODO 定义 Set、angle 和 radius。\n};\n\nint main() {\n    double x, y;\n    std::cin >> x >> y;\n    Point p;\n    // TODO 设置坐标，显示角度和半径。\n}\n",
    "solution": "#include <iostream>\n#include <cmath>\n#include <iomanip>\n\nclass Point {\n    double x = 0, y = 0;\npublic:\n    void Set(double ix, double iy) {\n        x = ix;\n        y = iy;\n    }\n    double angle() const {\n        return std::atan2(y, x) * 180 / std::acos(-1.0);\n    }\n    double radius() const {\n        return std::sqrt(x * x + y * y);\n    }\n};\n\nint main() {\n    double x, y;\n    std::cin >> x >> y;\n    Point p;\n    p.Set(x, y);\n    std::cout << std::fixed << std::setprecision(6)\n              << p.angle() << ' ' << p.radius() << '\\n';\n}\n",
    "tests": [
      [
        "3 4",
        "53.130102 5.000000"
      ],
      [
        "-1 1",
        "135.000000 1.414214"
      ],
      [
        "0 -2",
        "-90.000000 2.000000"
      ],
      [
        "1 0",
        "0.000000 1.000000"
      ]
    ],
    "hint": "atan2 的第一个参数是 y，第二个参数是 x。角度值等于弧度乘 180/π。",
    "analysis": "半径为 sqrt(x*x+y*y)。atan2 利用两个分量的符号判断象限，也能处理 x 为 0 的点。只要接口相同，内部也可以按课件第 30 页改成保存极角和半径。"
  },
  {
    "id": "a33",
    "lesson": 8,
    "title": "三行文章中的五类字符",
    "source": "第 2 章 171 页改编",
    "question": "输入 3 行 ASCII 文本，每行最多 80 个字符，可含空格或为空。以二维字符数组保存文本，写函数分别统计大写字母、小写字母、数字、空格、其他字符的总数。按此顺序输出五个整数，换行符与字符串结束符均不计入。",
    "starter": "#include <iostream>\n\nvoid count(const char text[][81], int c[]) {\n    // TODO 遍历字符，每个字符只进入一类。\n}\n\nint main() {\n    char text[3][81]{};\n    int c[5]{};\n    for (int i = 0; i < 3; ++i) std::cin.getline(text[i], 81);\n    count(text, c);\n    for (int i = 0; i < 5; ++i) std::cout << c[i] << ' ';\n}\n",
    "solution": "#include <iostream>\n\nvoid count(const char text[][81], int c[]) {\n    for (int i = 0; i < 3; ++i) {\n        for (int j = 0; text[i][j] != '\\0'; ++j) {\n            char x = text[i][j];\n            if (x >= 'A' && x <= 'Z') ++c[0];\n            else if (x >= 'a' && x <= 'z') ++c[1];\n            else if (x >= '0' && x <= '9') ++c[2];\n            else if (x == ' ') ++c[3];\n            else ++c[4];\n        }\n    }\n}\n\nint main() {\n    char text[3][81]{};\n    int c[5]{};\n    for (int i = 0; i < 3; ++i) std::cin.getline(text[i], 81);\n    count(text, c);\n    for (int i = 0; i < 5; ++i) std::cout << c[i] << ' ';\n}\n",
    "tests": [
      [
        "Ab 2!\nC++\n9 z",
        "2 2 2 2 3"
      ],
      [
        " a b\n  123\nA\n",
        "1 2 3 4 0"
      ],
      [
        "\nabc\n\n",
        "0 3 0 0 0"
      ],
      [
        "!!!\n ?\n100",
        "0 0 3 1 4"
      ]
    ],
    "hint": "每一行多留一个字节给结束符。分类时用互斥的 if / else if / else 保证每个字符只统计一次。",
    "analysis": "计数数组 c 的五项先全部清零。外层遍历三行，内层在当前行的第一个结束符处停止。cin.getline 保留行内空格，提取并丢弃行尾换行符。"
  },
  {
    "id": "a34",
    "lesson": 10,
    "title": "班级平均分与指定学生成绩",
    "source": "第 2 章 184～185 页改编",
    "question": "一个班有 3 个学生，每人 4 门课。输入 3 行，每行 4 个整数成绩（0 至 100），再输入学生下标 n（0 到 2）。编写函数计算全班 12 项成绩的平均值，并用行指针访问指定学生的四门成绩。第一行输出平均值，保留两位小数，第二行输出该学生的四门成绩。",
    "starter": "#include <iostream>\n#include <iomanip>\n\ndouble average(const int (*p)[4]) {\n    // TODO 分行累加，返回全部成绩的平均值。\n}\n\nvoid search(const int (*p)[4], int n) {\n    // TODO 通过行指针输出该学生的全部成绩。\n}\n\nint main() {\n    int a[3][4], n;\n    for (int i = 0; i < 3; ++i)\n        for (int j = 0; j < 4; ++j) std::cin >> a[i][j];\n    std::cin >> n;\n    std::cout << std::fixed << std::setprecision(2)\n              << average(a) << '\\n';\n    search(a, n);\n}\n",
    "solution": "#include <iostream>\n#include <iomanip>\n\ndouble average(const int (*p)[4]) {\n    int total = 0;\n    for (int i = 0; i < 3; ++i)\n        for (int j = 0; j < 4; ++j) total += p[i][j];\n    return total / 12.0;\n}\n\nvoid search(const int (*p)[4], int n) {\n    for (int j = 0; j < 4; ++j)\n        std::cout << *(*(p + n) + j) << ' ';\n}\n\nint main() {\n    int a[3][4], n;\n    for (int i = 0; i < 3; ++i)\n        for (int j = 0; j < 4; ++j) std::cin >> a[i][j];\n    std::cin >> n;\n    std::cout << std::fixed << std::setprecision(2)\n              << average(a) << '\\n';\n    search(a, n);\n}\n",
    "tests": [
      [
        "65 67 70 60\n80 87 90 81\n90 99 100 98\n2",
        "82.25\n90 99 100 98"
      ],
      [
        "100 100 100 100\n0 0 0 0\n50 50 50 50\n0",
        "50.00\n100 100 100 100"
      ],
      [
        "1 2 3 4\n5 6 7 8\n9 10 11 12\n1",
        "6.50\n5 6 7 8"
      ]
    ],
    "hint": "学生下标从 0 开始。函数的行指针参数是 const int (*p)[4]。",
    "analysis": "分母是全班的 12 个单项成绩，使用 12.0 能保留小数。遍历时分别控制行和列，*(*(p+n)+j) 对应第 n 行第 j 列。"
  }
]);
