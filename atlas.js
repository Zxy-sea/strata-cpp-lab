window.atlas = [
  {
    "lesson": 1,
    "title": "程序设计与计算思维",
    "source": "绪论及第一章 1～3 页",
    "body": "程序用一组可执行的指令描述解决过程。拿计算成绩举例，先说清输入有哪些分数、输出需要保留几位小数，再将加权和翻译成语句。"
  },
  {
    "lesson": 1,
    "title": "从地球物理软件理解专业应用",
    "source": "绪论及第一章 4～5 页",
    "body": "GeoEast 的例子把地震资料处理与解释串在同一平台中。编写计算程序时，也可将读入数据、处理、计算、输出拆成分别能检查的步骤。"
  },
  {
    "lesson": 1,
    "title": "选择 C 和 C++ 的理由及软件实例",
    "source": "绪论及第一章 6～16 页",
    "body": "课件通过不同软件的实现语言说明编程工具与任务有关。C 的特点包括可操作底层数据、运算符丰富和便于模块化。C++ 还提供类和对象组织大型程序。"
  },
  {
    "lesson": 1,
    "title": "闭卷考核与课程参考书",
    "source": "绪论及第一章 17～18 页",
    "body": "课件列出平时成绩 40 分、期末成绩 60 分。平时成绩包括课堂表现、课下作业与测验。复习时把课堂例题与教材习题相互对照，计算总成绩那道编程作业另有题设权重。"
  },
  {
    "lesson": 1,
    "title": "程序、机器语言、汇编与高级语言",
    "source": "绪论及第一章 19～22 页",
    "body": "程序由按一定顺序组织的指令构成。机器语言直接表示指令，汇编用助记符，高级语言以更接近算法的写法表示计算。课件用加法和三角函数举例。"
  },
  {
    "lesson": 1,
    "title": "从流程控制到面向对象",
    "source": "绪论及第一章 23～25 页",
    "body": "结构化程序以函数组织顺序、选择和循环。对象同时包含数据与操作，对象之间通过消息交互。要能用一个实例说清封装、继承和多态。"
  },
  {
    "lesson": 1,
    "title": "C 与 C++ 的起源与特性",
    "source": "绪论及第一章 26～29 页",
    "body": "C 由 Ritchie 在 B 语言基础上设计，1972 年是课件中的关键年份。Stroustrup 发展了“带类的 C”，1983 年取名 C++。C++ 支持面向过程及面向对象的程序设计。"
  },
  {
    "lesson": 1,
    "title": "第一个 C 和 C++ 程序",
    "source": "绪论及第一章 30～31 页",
    "body": "C 例用 `printf`，C++ 例用输出流。预处理指令在函数定义前，`main` 是程序入口。下面保留 C++ 例题的两行输出。",
    "code": "#include <iostream>\nint main() {\n    std::cout << \"Hello!\\n\";\n    std::cout << \"Welcome to c++!\\n\";\n    return 0;\n}"
  },
  {
    "lesson": 1,
    "title": "从源程序到运行结果",
    "source": "绪论及第一章 32 页",
    "body": "编辑源程序，编译生成目标文件，链接生成可执行文件，再运行。缺少分号通常在编译阶段被发现，只声明未定义的被调用函数常在链接时出错，错误公式则可能运行后才暴露。"
  },
  {
    "lesson": 2,
    "title": "面向过程程序设计与标识符",
    "source": "第二章 1～4 页",
    "body": "第 2 章从数据、表达式、语句讲到控制结构、数组、函数、指针和文件。按课件英文命名规则，标识符首位用字母或下划线，其余还可用数字。区分大小写，关键字不能作变量名。",
    "code": "int my_Car = 1;\nint my_car = 2;  // 两个不同变量"
  },
  {
    "lesson": 2,
    "title": "基本数据类型、字节和位",
    "source": "第二章 5～6 页",
    "body": "整数、字符、浮点、逻辑和空类型各有用途。按课件环境，1 字节有 8 位。`sizeof` 给出以字节计的存储大小，数组和指针要分别判断。",
    "code": "int a[3];\nstd::cout << sizeof(a) / sizeof(a[0]);  // 3"
  },
  {
    "lesson": 2,
    "title": "原码、反码和补码（自学）",
    "source": "第二章 7～8 页",
    "body": "负数按给定的总位数写正数的二进制，再逐位取反、加 1。用 8 位表示 -7 时，7 为 00000111，取反为 11111000，再加 1 得 11111001。"
  },
  {
    "lesson": 2,
    "title": "有符号整数、无符号整数与浮点精度",
    "source": "第二章 9～11 页",
    "body": "课件的 Visual C++ 表中 short 为 16 位，int、long 为 32 位。32 位无符号整数最大为 4294967295。float 与 double 的有效数字约为 6 位与 15 位。具体大小取决于编译环境，显示小数位由输出格式决定。"
  },
  {
    "lesson": 2,
    "title": "ASCII 字符编码",
    "source": "第二章 12～13 页",
    "body": "大写 A、小写 a、数字字符 1、空格和换行的十进制编码依次为 65、97、49、32、10。字符参与加减时会发生整数提升。",
    "code": "char c = '1';\nstd::cout << int(c) << ' ' << c - '0';  // 49 1"
  },
  {
    "lesson": 2,
    "title": "变量命名、定义、初始化与赋值",
    "source": "第二章 14～17 页",
    "body": "变量名对应一块可保存数据的存储。定义时就给初值叫初始化，给已存在的变量写入新值叫赋值。`case` 是关键字，`52select` 以数字开头，`A Lot` 有空格。",
    "code": "unsigned short width = 5;\nwidth = 8;\nfloat x = 0, y = 0;"
  },
  {
    "lesson": 2,
    "title": "整数进制、指数写法与类型后缀",
    "source": "第二章 18～20 页",
    "body": "前导 0 指示八进制，0x 指示十六进制。指数形式 123e5 表示 123 乘 10 的五次方。整数后缀 L 指示长整型，实数无后缀通常为 double，f 指示 float，L 指示 long double。",
    "code": "int a = 15, b = 017, c = 0xF;  // 三者相等\nfloat x = 34.5f;\ndouble y = 3.45e1;"
  },
  {
    "lesson": 2,
    "title": "字符常量、转义字符、字符串和宏",
    "source": "第二章 21～22 页",
    "body": "单引号表示字符，双引号表示带结尾空字符的字符串。`\\n` 换行、`\\t` 制表、`\\r` 回车、`\\\\` 表示反斜线。宏定义由预处理器替换，宏值后通常不写分号。",
    "code": "#define PI 3.1415926\nchar quote = '\\'';\nchar name[] = \"A\";  // 两个字符槽"
  },
  {
    "lesson": 2,
    "title": "枚举常量与 const 常变量",
    "source": "第二章 23～24 页",
    "body": "枚举中的未指定首项默认是 0，后续未指定项依次比前项大 1。const 定义有明确类型，普通常变量应在定义时给定初值。",
    "code": "enum Colour { eRED, eBLUE, eYELLOW, eGREEN };\nconst double pi = 3.1415926;\nColour c = eBLUE;"
  },
  {
    "lesson": 3,
    "title": "输入流和输出流",
    "source": "第二章 25 页",
    "body": "`cin >>` 从输入流读入，`cout <<` 向输出流插入数据。课件中的旧头文件在此改为标准 C++ 头文件。",
    "code": "#include <iostream>\nint main() {\n    int age;\n    std::cin >> age;\n    std::cout << age << '\\n';\n}"
  },
  {
    "lesson": 3,
    "title": "printf 格式输出",
    "source": "第二章 26～27 页",
    "body": "%d 输出十进制整数，%c 输出单字符，%s 输出以空字符结尾的字符串。%7.2f 指示最小宽度 7、小数点后 2 位。%e 与 %E 使用不同大小写的指数标记。",
    "code": "printf(\"%c %d\\n\", 65, 'A');  // A 65\nprintf(\"%7.2f\\n\", 123.456);  // 前补空格"
  },
  {
    "lesson": 3,
    "title": "scanf 中的地址与格式匹配",
    "source": "第二章 28 页",
    "body": "格式中的普通字符要逐个匹配。输入 a=1,b=3 时，英文逗号与等号要保留。读 float 用 %f，读 double 用 %lf，读标量时传变量地址。",
    "code": "float a, b;\nif (scanf(\"a=%f, b=%f\", &a, &b) == 2) {\n    printf(\"%f %f\\n\", a, b);\n}"
  },
  {
    "lesson": 3,
    "title": "putchar 和 getchar",
    "source": "第二章 29～30 页",
    "body": "putchar 输出一个字符。getchar 每次读取一个字符，前导空白也会读入。用 int 接收返回值才能同时区分字符与 EOF，这里补上输入结束判断。",
    "code": "int c = getchar();\nif (c != EOF) putchar(c);\nputchar('\\101');  // 八进制 101 对应 A"
  },
  {
    "lesson": 4,
    "title": "运算符分类和表达式",
    "source": "第二章 31～34 页",
    "body": "先分清算术、关系、逻辑、位运算、赋值、条件和逗号运算。a=2、b=6、c=8 时，a+b/2=5，a>b>=c 先算 a>b 得 0，再算 0>=8 得假。^ 表示按位异或。"
  },
  {
    "lesson": 4,
    "title": "整数除法与取余",
    "source": "第二章 35 页",
    "body": "整数除法向零截断，有浮点操作数时进行相应浮点运算。% 的两侧要用整数类型，5.5%2 会在编译时出错。",
    "code": "std::cout << 5 / 2 << ' ' << -5 / 2.0 << ' ' << 5 % 2;\n// 2 -2.5 1"
  },
  {
    "lesson": 4,
    "title": "前置和后置自增自减",
    "source": "第二章 36 页",
    "body": "前置先修改再取新值，后置返回旧值。分成独立语句推演，每一步既记录表达式结果，也记录变量的新状态。",
    "code": "int i = 3;\nint a = ++i;  // a=4，i=4\nint b = i++;  // b=4，i=5"
  },
  {
    "lesson": 4,
    "title": "逻辑运算与短路",
    "source": "第二章 37～38 页",
    "body": "非零为真，零为假。`&&` 左边为假、`||` 左边为真时，右侧都不再求值。右侧若有赋值或自减，也会被跳过。",
    "code": "int x = 1, y = 2;\nbool ok = x > y && --x > 0;  // false，x 仍为 1"
  },
  {
    "lesson": 4,
    "title": "优先级、结合性与基本语句",
    "source": "第二章 39～41 页",
    "body": "乘除取余先于加减，关系比较先于逻辑与和逻辑或。连续赋值从右结合。结合性决定运算符怎样分组，不能由此推出所有操作数的执行先后。",
    "code": "int a, b;\na = b = 3;\na *= b + 1;  // 12"
  },
  {
    "lesson": 4,
    "title": "顺序例题一　算术与自增混合",
    "source": "第二章 42 页",
    "body": "4/3 的整数商是 1，所以 a=14+3−1=16。m 后置自增，n 前置自减，b=3−3。最后按 a、b、m、n 输出 16、0、4、3。",
    "code": "int m = 3, n = 4;\nint a = 7*2 + 3%5 - 4/3;\nint b = m++ - --n;"
  },
  {
    "lesson": 4,
    "title": "顺序例题二　嵌套条件表达式",
    "source": "第二章 43 页",
    "body": "第一次取 ++b 得 a=3、b=5、c=5。第二次 a-b 为真，a-3 为假，选中 b-a，得到 c=2。每个三目表达式只执行被选中的分支。",
    "code": "int a = 3, b = 4;\nint c = a > b ? ++a : ++b;\nc = (a - b) ? ((a - 3) ? b : b - a) : a;"
  },
  {
    "lesson": 4,
    "title": "顺序例题三　逗号表达式",
    "source": "第二章 44 页",
    "body": "初始输出 1、2、6。括号内按顺序令 a 变为 2、4，末项 a-b 得到 2。最后输出 4、2、2。函数调用分隔实参的逗号与此处含义不同。",
    "code": "int a = 1, b = 2, c = a + b + 3;\nc = (a++, a += b, a - b);"
  },
  {
    "lesson": 4,
    "title": "海伦公式求三角形面积",
    "source": "第二章 45 页",
    "body": "已知三边可以组成三角形，先求半周长 s，再开方。课件输入 3,4,6 对应 s=6.50、面积 5.33。将 1.0/2 写成 1/2 会先得到整数 0。",
    "code": "double s = (a + b + c) / 2.0;\ndouble area = sqrt(s * (s - a) * (s - b) * (s - c));"
  },
  {
    "lesson": 3,
    "title": "大写字母转小写并输出编码",
    "source": "第二章 46 页",
    "body": "在 ASCII 环境中，大小写对应字符相差 32。输入 A 得到 A,65 和 a,97。转换前要确认题目已保证输入为大写字母。",
    "code": "int c = getchar();\nprintf(\"%c,%d\\n\", c, c);\nc += 32;\nprintf(\"%c,%d\\n\", c, c);"
  },
  {
    "lesson": 4,
    "title": "一元二次方程的实根公式",
    "source": "第二章 47 页",
    "body": "此页按 a 非零且判别式非负处理。分母要给 2*a 整体加括号。第 75 页再补充非二次方程和复根情况。",
    "code": "double disc = b*b - 4*a*c;\ndouble p = -b / (2*a), q = sqrt(disc) / (2*a);\ndouble x1 = p + q, x2 = p - q;"
  },
  {
    "lesson": 5,
    "title": "构造类型与星期枚举",
    "source": "第二章 48～49 页",
    "body": "星期只有少数固定取值，可用枚举给每种取值命名。若从 sun 开始且没有显式编号，sun 对应 0，sat 对应 6。",
    "code": "enum day { sun, mon, tue, wed, thu, fri, sat };\nday today = fri;"
  },
  {
    "lesson": 5,
    "title": "学生结构体的三种声明方式",
    "source": "第二章 50～52 页",
    "body": "学号、姓名和年龄可作为同一学生记录中的不同字段。课件分别演示先定义类型再声明变量、定义类型时一并声明变量，以及直接定义无名结构变量。这里给只读姓名加 const。",
    "code": "struct SStudent {\n    long number;\n    const char* name;\n    unsigned age;\n};\nSStudent st = {1, \"Li\", 20};"
  },
  {
    "lesson": 5,
    "title": "联合类型 union",
    "source": "第二章 53 页",
    "body": "联合的成员共享存储空间。读题时记录最后激活的成员。结构体可以同时存放多个独立字段，联合适用于同一时刻只需一种表示的场景。",
    "code": "union Value { int i; double d; };\nValue v;\nv.i = 5;\nv.d = 2.5;  // 现在使用 d"
  },
  {
    "lesson": 5,
    "title": "控制语句和单分支 if",
    "source": "第二章 54～56 页",
    "body": "条件成立才执行 if 所控制的语句。花括号可将多条语句合成一个语句块。课件给 x=20、y=10，判断 x>y 成立，输出 20。",
    "code": "if (x > y) {\n    std::cout << x;\n}"
  },
  {
    "lesson": 5,
    "title": "三个数从小到大输出",
    "source": "第二章 57 页",
    "body": "先后把 a 与 b、c 比较，让最小值进入 a。最后比较 b 和 c。三次独立判断中每次交换都要保存原值。",
    "code": "if (a > b) { t = a; a = b; b = t; }\nif (a > c) { t = a; a = c; c = t; }\nif (b > c) { t = b; b = c; c = t; }"
  },
  {
    "lesson": 5,
    "title": "双分支比较大小和相等",
    "source": "第二章 58～59 页",
    "body": "if 与 else 只走一支。输出较大值时先比较大小，输出相等关系则用 ==，误用赋值会改变变量。",
    "code": "if (a == b) printf(\"a==b\\n\");\nelse printf(\"a!=b\\n\");"
  },
  {
    "lesson": 5,
    "title": "多分支字符分类与提示次数",
    "source": "第二章 60～62 页",
    "body": "else if 链只执行第一个满足条件的分支。课件按控制字符、数字、大写、小写、其他分类。另一例用 1～5 分别控制响铃次数。",
    "code": "if (c < 32) puts(\"control\");\nelse if ('0' <= c && c <= '9') puts(\"digit\");\nelse if ('A' <= c && c <= 'Z') puts(\"capital\");\nelse if ('a' <= c && c <= 'z') puts(\"lower\");\nelse puts(\"other\");"
  },
  {
    "lesson": 5,
    "title": "嵌套 if 与最近匹配原则",
    "source": "第二章 63～65 页",
    "body": "缺省花括号时，else 匹配前面最近的未匹配 if。两个数不相等时再进入内部比较，外层的 else 负责相等情形。",
    "code": "if (x != y) {\n    if (x > y) puts(\"x > y\");\n    else puts(\"x < y\");\n} else puts(\"x = y\");"
  },
  {
    "lesson": 5,
    "title": "switch 的标签、分数段与响铃",
    "source": "第二章 66～69 页",
    "body": "case 使用互不相同的常量值。控制流跳到匹配标签，随后向下执行，遇到 break 才退出当前 switch。第 68 页用 A、B、C、D 对应 85～100、70～84、60～69、低于 60。第 69 页改用整数控制响铃次数。",
    "code": "switch (grade) {\ncase 'A': puts(\"85~100\"); break;\ncase 'B': puts(\"70~84\"); break;\ncase 'C': puts(\"60~69\"); break;\ncase 'D': puts(\"< 60\"); break;\ndefault: puts(\"Error\");\n}"
  },
  {
    "lesson": 5,
    "title": "嵌套 switch 的穿透执行",
    "source": "第二章 70 页",
    "body": "x=1、y=0 时，内部 case 0 使 a 加 1。内部 break 只结束内部 switch，外层随后进入 case 2，使 a、b 各加 1。初值均为 0 时最终 a=2、b=1。",
    "code": "switch (x) {\ncase 1:\n    switch (y) {\n    case 0: ++a; break;\n    case 1: ++b; break;\n    }\n    // 继续执行外层 case 2\ncase 2: ++a; ++b; break;\ncase 3: ++a; ++b;\n}"
  },
  {
    "lesson": 5,
    "title": "成绩区间与选择结构的取舍",
    "source": "第二章 71 页",
    "body": "本页五级分数从高到低的下界分别为 90、80、70、60，低于 60 为 E。判断区间可用 if 链，先排除超出有效范围的值。第 68 页根据字母查分段使用另一套分界。"
  },
  {
    "lesson": 5,
    "title": "判断闰年的两种思路",
    "source": "第二章 72～73 页",
    "body": "逐层判断 4、100、400 的整除条件，或写成组合逻辑表达式。1900 为平年，2000 和 2024 为闰年。",
    "code": "bool leap = (year % 4 == 0 && year % 100 != 0)\n            || year % 400 == 0;"
  },
  {
    "lesson": 5,
    "title": "根据字母命令选择问候语",
    "source": "第二章 74 页",
    "body": "m、n、h 对应早安、晚安与问候。default 覆盖其他字符。读入字符时要注意大写与小写编码不同。",
    "code": "switch (c) {\ncase 'm': puts(\"Good morning!\"); break;\ncase 'n': puts(\"Good night!\"); break;\ncase 'h': puts(\"Hello!\"); break;\ndefault: puts(\"? ? ? ? ? ?\");\n}"
  },
  {
    "lesson": 5,
    "title": "二次方程的完整分类",
    "source": "第二章 75 页",
    "body": "先检查 |a|≤10⁻⁶ 的非二次情形。其余按判别式绝对值是否接近零、是否为正，区分重根、不同实根和共轭复根。负判别式应对相反数开方。",
    "code": "double d = b*b - 4*a*c;\n// 已排除 a 接近零\nif (fabs(d) <= 1e-6) printf(\"%.4f\", -b/(2*a));\nelse if (d > 0) printf(\"%.4f %.4f\", (-b+sqrt(d))/(2*a), (-b-sqrt(d))/(2*a));\nelse printf(\"%.4f +/- %.4fi\", -b/(2*a), sqrt(-d)/(2*fabs(a)));"
  },
  {
    "lesson": 6,
    "title": "课件重点　循环结构与 goto",
    "source": "第二章 76～79 页",
    "body": "循环由初值、判断、循环体和更新组成。课件比较 if 配 goto、while、do…while、for。标签跳转示例用来理解控制流，日常写题优先采用结构清楚的循环。",
    "code": "int i = 1, sum = 0;\nloop:\nif (i <= 100) {\n    sum += i;\n    ++i;\n    goto loop;\n}"
  },
  {
    "lesson": 6,
    "title": "while 的先判断后执行",
    "source": "第二章 80～84 页",
    "body": "条件第一次为假就执行零轮。课件分别求 1～100 的和与 1～10 的平方。循环体必须让变量接近退出条件。",
    "code": "int i = 1, sum = 0;\nwhile (i <= 100) {\n    sum += i;\n    ++i;\n}  // sum=5050，i=101"
  },
  {
    "lesson": 6,
    "title": "do…while 至少执行一次",
    "source": "第二章 85～86 页",
    "body": "先执行循环体，再判断是否继续。末尾 while 条件后有分号。题目若允许项数为零，先判断是否需要进入循环。",
    "code": "int i = 1, sum = 0;\ndo {\n    sum += i;\n    ++i;\n} while (i <= 100);"
  },
  {
    "lesson": 6,
    "title": "for 的三段表达式与省略形式",
    "source": "第二章 87～91 页",
    "body": "初始化只执行一次，每轮判断成功后执行循环体，再执行更新式。三个表达式都可省略，两处分号保留。双变量例题由 0 和 100 向中间靠拢，最后一轮是 50、50。",
    "code": "for (int i = 0, j = 100; i <= j; ++i, --j) {\n    printf(\"%d+%d=%d\\n\", i, j, i + j);\n}"
  },
  {
    "lesson": 6,
    "title": "嵌套循环与三组累加",
    "source": "第二章 92～94 页",
    "body": "每次外层开始都重置内层变量。三组各加 1～4，累计量 s 在外层之前置零，三组结束时依次为 10、20、30。若移到外层循环体内则每组重新计数。",
    "code": "int s = 0;\nfor (int i = 1; i <= 3; ++i)\n    for (int j = 1; j <= 4; ++j) s += j;"
  },
  {
    "lesson": 6,
    "title": "九九乘法表的行列和换行",
    "source": "第二章 95～96 页",
    "body": "课件为完整 9×9 表，外层是行号，内层是列号。内层每次从 1 到 9。第 9 列输出完再换行，%4d 让每个数字至少占四格。",
    "code": "for (int i = 1; i <= 9; ++i) {\n    for (int j = 1; j <= 9; ++j) printf(\"%4d\", i*j);\n    putchar('\\n');\n}"
  },
  {
    "lesson": 6,
    "title": "循环选择、哨兵值与多层 break",
    "source": "第二章 97～100 页",
    "body": "已知次数时可用 for，有结束条件时可用 while。break 只退出最近的循环或 switch。课件中输入 0 停止累加，内层遇 j==i 退出时外层仍执行 i++。",
    "code": "int x, sum = 0;\nwhile (std::cin >> x) {\n    if (x == 0) break;\n    sum += x;\n}"
  },
  {
    "lesson": 6,
    "title": "面积超过 100 时退出",
    "source": "第二章 101 页",
    "body": "半径 r 从 1 向 10 增加，先计算面积、再检查上限。r=6 时首次超过 100，因此只打印半径 1 至 5。",
    "code": "for (int r = 1; r <= 10; ++r) {\n    double area = 3.14159 * r * r;\n    if (area > 100) break;\n    printf(\"%d %f\\n\", r, area);\n}"
  },
  {
    "lesson": 6,
    "title": "字母转大写与停止字符",
    "source": "第二章 102 页",
    "body": "小写字母减 32，大写字母原样输出，其他字符使循环停止。课件额外调用一次 getchar 消耗换行，适用于每次只输入一个字母再回车，连续输入时可能跳过有效字母。"
  },
  {
    "lesson": 6,
    "title": "continue、筛选和正数均值",
    "source": "第二章 103～106 页",
    "body": "continue 跳过本轮剩余部分。课件用它排除 3 的倍数、排除非正数。第 106 页三个片段的差异在于跳过 5、在 5 退出、先递增后判断，最后一种会打印到 11。正数均值需防分母为零。",
    "code": "int count = 0;\ndouble sum = 0;\nfor (int i = 0; i < 10; ++i) {\n    int x; std::cin >> x;\n    if (x <= 0) continue;\n    sum += x; ++count;\n}\nif (count > 0) std::cout << sum / count;"
  },
  {
    "lesson": 6,
    "title": "用交错级数近似圆周率",
    "source": "第二章 107 页",
    "body": "π/4 的级数从 1 开始，分母每次增加 2，符号交替。按本页 while 写法，绝对值小于 10⁻⁶ 的首项不再累加。此处将课件 float 换为 double 减少累计舍入误差。",
    "code": "double term = 1, sum = 0, n = 1, sign = 1;\nwhile (fabs(term) >= 1e-6) {\n    sum += term; n += 2;\n    sign = -sign; term = sign / n;\n}\ndouble pi = sum * 4;"
  },
  {
    "lesson": 6,
    "title": "字母向后移动四位",
    "source": "第二章 108～109 页",
    "body": "A 变 E，W 变 A，大小写各自循环，非字母保持原样。可先把字母换成 0～25 的序号，加 4 后取余避免越过字母表。",
    "code": "if (c >= 'A' && c <= 'Z') c = 'A' + (c - 'A' + 4) % 26;\nelse if (c >= 'a' && c <= 'z') c = 'a' + (c - 'a' + 4) % 26;"
  },
  {
    "lesson": 6,
    "title": "练习一　四则计算器",
    "source": "第二章 110 页",
    "body": "先显示当前值并提示输入命令。Q 退出，C 清零后直接进入下一轮。收到四则运算符后再读取第二个数。除数为零时应提示并保留原值。"
  },
  {
    "lesson": 6,
    "title": "练习二　阶乘、阶乘和与三次登录",
    "source": "第二章 111 页",
    "body": "阶乘初值取 1，和的初值取 0，依次更新当前阶乘与累计和。1! 到 10! 的和为 4037913。登录模拟最多读三次，第一次成功便退出，三次失败才输出失败提示。",
    "code": "long long term = 1, sum = 0;\nfor (int i = 1; i <= 10; ++i) {\n    term *= i;\n    sum += term;\n}"
  },
  {
    "lesson": 7,
    "title": "一维数组的定义、下标与初始化",
    "source": "第二章 112～114 页",
    "body": "一维数组的长度须为正的整型常量表达式。长度 n 的数组下标范围为 0 到 n−1。用初始化列表时缺少的元素补零，给出的元素数不能超过容量，也可省略长度由列表推算。",
    "code": "int a[5] = {1, 2, 3};  // 1 2 3 0 0\nint b[] = {5, 4, 3};  // 长度 3"
  },
  {
    "lesson": 7,
    "title": "从十个整数中找出最大值和最小值",
    "source": "第二章 115 页",
    "body": "读完数组后令两个极值都等于 a[0]。其余元素从下标 1 开始逐个比较。将最大值初始设成 0 会使全负数组得到错误结果。",
    "code": "int lo = a[0], hi = a[0];\nfor (int i = 1; i < 10; ++i) {\n    if (a[i] < lo) lo = a[i];\n    if (a[i] > hi) hi = a[i];\n}"
  },
  {
    "lesson": 7,
    "title": "冒泡排序的比较边界",
    "source": "第二章 116 页",
    "body": "相邻两项逆序就交换。升序排列时，一趟结束后最大的未排定项到达末端。下一趟少比较一次，以免访问 a[n]。",
    "code": "for (int end = n - 1; end > 0; --end)\n    for (int j = 0; j < end; ++j)\n        if (a[j] > a[j+1]) {\n            int t = a[j]; a[j] = a[j+1]; a[j+1] = t;\n        }"
  },
  {
    "lesson": 7,
    "title": "简单选择排序的最小下标",
    "source": "第二章 117 页",
    "body": "课件示例用 1～10 作为数据下标。下例改为从 0 开始。每趟先记住最小项的下标，扫描完本趟再交换，已排好的前缀不再参与比较。",
    "code": "for (int i = 0; i < n - 1; ++i) {\n    int k = i;\n    for (int j = i + 1; j < n; ++j)\n        if (a[j] < a[k]) k = j;\n    int t = a[i]; a[i] = a[k]; a[k] = t;\n}"
  },
  {
    "lesson": 7,
    "title": "成绩平均值和分列递推输出",
    "source": "第二章 118～119 页",
    "body": "课件的五个分数 90、65、97、57、78 得 77.40，要在除法前转为浮点。下一页开了 21 项的数组，使用下标 1～20，初值 0、1，每输出 5 项换一行。",
    "code": "int f[21];\nf[1] = 0; f[2] = 1;\nfor (int i = 3; i <= 20; ++i) f[i] = f[i-2] + f[i-1];\nfor (int i = 1; i <= 20; ++i) {\n    printf(\"%10d\", f[i]);\n    if (i % 5 == 0) putchar('\\n');\n}"
  },
  {
    "lesson": 7,
    "title": "无初值与部分初始化的区别",
    "source": "第二章 120～121 页",
    "body": "未显式初始化的全局和静态整数数组先清零。普通局部整数数组若完全没有初值，不能直接依赖其内容。局部数组有初值列表时，未列出的元素仍会补零。",
    "code": "int a[5] = {2};  // 2 0 0 0 0\nstatic int b[5]; // 0 0 0 0 0"
  },
  {
    "lesson": 7,
    "title": "字符数组与字符串结束符",
    "source": "第二章 122～123 页",
    "body": "用字符列表初始化时要给结尾空字符留位置。用字符串字面量初始化时自动包含结尾的 `'\\0'`。char 数组可存放没有结束符的普通字符序列，使用字符串接口前必须确认终止位置。",
    "code": "char a[8] = {'w','u','h','a','n','\\0'};\nchar b[6] = \"hello\";\n// b[5] 为 '\\0'"
  },
  {
    "lesson": 7,
    "title": "用流或格式函数读写字符串",
    "source": "第二章 124～125 页",
    "body": "cout 和 printf 的 %s 都按空字符终止。课件的 `scanf(\"%s%s\",s1,s2)` 按空白分隔单词，格式中没有要求输入逗号。这里加字段宽度，给每个数组保留一个结束符位置。",
    "code": "char s1[10], s2[10];\nif (scanf(\"%9s%9s\", s1, s2) == 2)\n    printf(\"%s %s\\n\", s1, s2);"
  },
  {
    "lesson": 7,
    "title": "字符串函数、puts 和整行输入",
    "source": "第二章 126～128 页",
    "body": "puts 输出到首个空字符并自动换行。`strlen` 返回首个空字符之前的长度。读含空格的 China Beijing 时，%s 只读首个词。课件旧接口 gets 在此换成有容量限制的标准 C++ 整行输入。",
    "code": "char line[81];\nif (std::cin.getline(line, 81)) puts(line);"
  },
  {
    "lesson": 7,
    "title": "strcpy 和 strncpy 的复制边界",
    "source": "第二章 129～130 页",
    "body": "strcpy 连结束符一起复制，目标容量至少为源长度加一。strncpy 在源长度达到限制时可能没有结束符。目标为独立数组时，可限制复制数量并手动封尾。",
    "code": "char dst[10];\nstrncpy(dst, src, sizeof(dst) - 1);\ndst[sizeof(dst) - 1] = '\\0';"
  },
  {
    "lesson": 7,
    "title": "strcat 连接字符串",
    "source": "第二章 131 页",
    "body": "找到目标的旧结束符，从那里开始覆盖写入源串，最后补新结束符。容量至少为两个字符串长度之和加 1。目标在连接之前就应是有效字符串。",
    "code": "char dst[12] = \"hello\";\nstrcat(dst, \"world\");  // helloworld"
  },
  {
    "lesson": 7,
    "title": "二维数组行列、存储次序与补零",
    "source": "第二章 132～134 页",
    "body": "二维数组按行顺序存放。a[3][4] 有三行四列，最后一项为 a[2][3]。有分行花括号时，各行独立补零。省略嵌套花括号时，从第一行开始连续填入。",
    "code": "int a[3][4] = {{1, 2}, {3, 4, 5}};\n// 第 1 行为 3 4 5 0，a[1][3] 为 0"
  },
  {
    "lesson": 8,
    "title": "函数的模块化、定义与返回值",
    "source": "第二章 135～136 页",
    "body": "函数把一个独立任务封装成可调用的程序单元。函数头给出返回类型、名称和形参。声明后有分号，定义包含函数体。void 表示函数没有返回值。",
    "code": "int max2(int, int);\nint max2(int x, int y) {\n    return x > y ? x : y;\n}"
  },
  {
    "lesson": 8,
    "title": "形参、实参与三种参数传递",
    "source": "第二章 137～139 页",
    "body": "形参列在函数定义中，实参写在调用处。先核对参数类型、数量和位置。课件分为按值、按地址、引用调用三种方式。遇到写回问题先看形参是否指向或引用了外部对象。",
    "code": "void byValue(int a);\nvoid byAddress(int* a);\nvoid byReference(int& a);"
  },
  {
    "lesson": 8,
    "title": "按值传递中 Foo 的局部副本",
    "source": "第二章 140～142 页",
    "body": "第一个例子令 num=0，主函数的 x 仍是 10。第二个例子里三个形参分别加 50，内部变成 51、52、53，调用者的三个变量仍是 1、2、3。",
    "code": "void Foo(int num) {\n    num = 0;\n    std::cout << num;\n}"
  },
  {
    "lesson": 8,
    "title": "把变量地址传给交换函数",
    "source": "第二章 143～144 页",
    "body": "调用者传入两个变量的地址，函数用指针解引用访问原值。只交换两个局部指针无法交换原整数。课件的 8 和 18 交换后为 18 和 8。",
    "code": "void swapAddress(int* a, int* b) {\n    int t = *a; *a = *b; *b = t;\n}\n// 调用 swapAddress(&x, &y);"
  },
  {
    "lesson": 8,
    "title": "引用形参交换两个实参",
    "source": "第二章 145～146 页",
    "body": "形参是实参的别名，所以函数体直接操作 a、b 即可。调用处使用变量本身。删除形参中的两个 & 后，会变成交换局部副本。",
    "code": "void swapReference(int& a, int& b) {\n    int t = a; a = b; b = t;\n}\n// 调用 swapReference(x, y);"
  },
  {
    "lesson": 8,
    "title": "嵌套调用求三个数的最大值",
    "source": "第二章 147～148 页",
    "body": "先求两个数的最大值，把该结果作为下一次调用的实参。普通函数允许嵌套调用，定义则放在彼此外部。",
    "code": "int max3(int a, int b, int c) {\n    return max2(max2(a, b), c);\n}"
  },
  {
    "lesson": 9,
    "title": "直接递归、间接递归与 Fibonacci 递推",
    "source": "第二章 149～151 页",
    "body": "直接递归调用自身，间接递归通过其他函数回到自身。这里 F(1)=F(2)=1，与第 119 页的初值不同。求第 40 项时递推可避免重复计算，结果 102334155。",
    "code": "int fib(int n) {  // 1 <= n <= 40\n    int a = 1, b = 1;\n    for (int i = 3; i <= n; ++i) {\n        int t = a + b; a = b; b = t;\n    }\n    return b;\n}"
  },
  {
    "lesson": 9,
    "title": "用重载统一多个绝对值函数名",
    "source": "第二章 152～155 页",
    "body": "重载允许同一作用域中的同名函数按参数列表区分。用同一名字表达整数和浮点绝对值时，调用者可直接传不同类型的实参。",
    "code": "int Abs(int);\nlong Abs(long);\nfloat Abs(float);"
  },
  {
    "lesson": 9,
    "title": "重载识别、严格匹配与二义性",
    "source": "第二章 156～158 页",
    "body": "参数类型、个数以及不同类型的排列顺序都可用于重载。仅返回类型不同不足以区分。调用时先检查精确匹配，再考虑允许的转换。多个候选同样好时可能二义。",
    "code": "int sub(int, float);\nint sub(float, int);\n// sub(1, 2.0f) 精确匹配第一项"
  },
  {
    "lesson": 9,
    "title": "根据字面量类型选择 Abs",
    "source": "第二章 159～161 页",
    "body": "课件令 int、long、float 对应的实参分别为 10、-10000000L 和 -3.1415f。带 L 或 f 后缀使类型明确，相应输出 10、10000000、3.1415。",
    "code": "float Abs(float f) {\n    return f < 0 ? -f : f;\n}"
  },
  {
    "lesson": 9,
    "title": "默认参数的声明与省略顺序",
    "source": "第二章 162～165 页",
    "body": "delay() 使用默认值 2，delay(5) 使用 5。课件将默认值放在单独的声明中，定义时省略。实参只能从右端连续省略，不能跳过中间位置。",
    "code": "void point(int x = 3, int y = 4);\n// point() 相当于 point(3, 4)\n// point(9) 相当于 point(9, 4)"
  },
  {
    "lesson": 9,
    "title": "省略形参名的无名参数",
    "source": "第二章 166 页",
    "body": "函数的声明中可仅给参数类型。若在定义中也省略参数名，函数体无法按名字访问它。调用仍须提供该位置所需的实参。",
    "code": "void point(int a, int) {\n    std::cout << a;\n}\n// point(12, 15) 输出 12"
  },
  {
    "lesson": 8,
    "title": "数组作为形参求一个班或多个班的平均分",
    "source": "第二章 167～168 页",
    "body": "同一个求平均函数可以接受长度不同的数组。课件从固定 10 人推广到两个班的 38 人与 32 人。传入长度 n，不能在函数内用形参的 sizeof 还原数组长度。",
    "code": "double average(const float a[], int n) {  // n > 0\n    double sum = 0;\n    for (int i = 0; i < n; ++i) sum += a[i];\n    return sum / n;\n}"
  },
  {
    "lesson": 8,
    "title": "把冒泡排序封装成函数",
    "source": "第二章 169 页",
    "body": "数组形参访问原数组元素，所以函数可以直接修改数据。将比较和交换放在函数中，主函数负责输入、调用和检查结果。",
    "code": "void sort(int a[], int n);\n// 主函数中已有 int a[10] 并读入数据\n// sort(a, 10);"
  },
  {
    "lesson": 8,
    "title": "牛顿迭代法求三次方程的根",
    "source": "第二章 170 页",
    "body": "使用 x−f(x)/f′(x) 更新近似根。课件从 x=10000.0 开始，以 |f(x)|≤10⁻⁶ 为停止条件。实际实现还应防止除以接近零的导数，并限制迭代次数。",
    "code": "double fx = a*x*x*x + b*x*x + c*x + d;\ndouble derivative = 3*a*x*x + 2*b*x + c;\nif (fabs(derivative) > 1e-12) x -= fx / derivative;"
  },
  {
    "lesson": 8,
    "title": "三行文字的五类字符计数",
    "source": "第二章 171 页",
    "body": "分别统计大写、小写、数字、空格与其他字符。每行扫描到结束符或数组容量为止。字母比较按课件给出的 ASCII 范围处理。计数数组在读入三行前清零。",
    "code": "int count[5] = {};\nfor (int i = 0; i < 3; ++i) {\n    for (int j = 0; j < 80 && text[i][j] != '\\0'; ++j) {\n        char c = text[i][j];\n        if ('A' <= c && c <= 'Z') ++count[0];\n        else if ('a' <= c && c <= 'z') ++count[1];\n        else if ('0' <= c && c <= '9') ++count[2];\n        else if (c == ' ') ++count[3];\n        else ++count[4];\n    }\n}"
  },
  {
    "lesson": 10,
    "title": "指针声明、取地址与间接访问",
    "source": "第二章 172～175 页",
    "body": "指针变量存储地址，声明中的星号绑定对应变量。表达式中的 & 取地址，* 读取或修改指向的对象。二级指针可存放一级指针的地址。",
    "code": "int x = 18;\nint* p = &x;\nint** pp = &p;\n**pp = 20;  // x 也为 20"
  },
  {
    "lesson": 10,
    "title": "指针运算与数组下标等价式",
    "source": "第二章 176～178 页",
    "body": "p+i 沿同一数组跨过 i 个元素，两个同数组指针相减得到元素间距。指针可移到最后一个元素之后用作结束标志，这个位置不能解引用。",
    "code": "int a[10];\nfor (int i = 0; i < 10; ++i) *(a + i) = i;\nint* p = a;\nstd::cout << *(p + 3);  // 3"
  },
  {
    "lesson": 10,
    "title": "指针实现降序冒泡",
    "source": "第二章 179～180 页",
    "body": "比较相邻项，左侧小于右侧时交换，将较小项逐步推到末端。课件对照了数组形参与指针形参。调用时使用主函数实际声明的数组名 a。",
    "code": "for (int j = 0; j < n - 1; ++j)\n    for (int i = 0; i < n - 1 - j; ++i)\n        if (*(a+i) < *(a+i+1)) {\n            int t = a[i]; a[i] = a[i+1]; a[i+1] = t;\n        }"
  },
  {
    "lesson": 10,
    "title": "二维数组的行地址和元素地址",
    "source": "第二章 181 页",
    "body": "a+1 指向下一整行，a[1] 在通常表达式中转换为这一行首元素的地址。两者起始位置相同，继续加 1 的步长不同。课件用 %d 打印地址，标准写法改用 %p 并转换为 void*。",
    "code": "int a[3][4] = {{1,3,5,7},{9,11,13,15},{17,19,21,23}};\nprintf(\"%p\\n\", (void*)&a[1][0]);\nstd::cout << *(*(a + 1) + 2);  // 13"
  },
  {
    "lesson": 10,
    "title": "二维数组的元素指针与行指针",
    "source": "第二章 182～183 页",
    "body": "第 182 页按连续内存解释二维数组。标准 C++ 中跨越不同内层数组进行指针运算有边界问题，改用第 183 页的行指针逐行访问，避免越过单行数组。",
    "code": "int (*p)[4] = a;\nfor (int i = 0; i < 3; ++i) {\n    for (int j = 0; j < 4; ++j) printf(\"%4d\", *(*(p+i)+j));\n    putchar('\\n');\n}"
  },
  {
    "lesson": 10,
    "title": "三名学生四门课的均值与指定行",
    "source": "第二章 184～185 页",
    "body": "每名学生占一行。若用行指针访问，传入 score 和行下标 2 取到第三个学生的 90、99、100、98。求 12 个成绩的平均值时可按两层循环累加，再除以 12.0。",
    "code": "void search(float (*p)[4], int row) {\n    for (int j = 0; j < 4; ++j) printf(\"%.2f \", p[row][j]);\n}"
  },
  {
    "lesson": 10,
    "title": "用字符指针定位第八个字符",
    "source": "第二章 186 页",
    "body": "I love China! 中空格同样占一个元素，下标 7 的字符是 C。对字符指针输出 p+7 得到以 C 开始的后缀，解引用后才只得到单个字符。",
    "code": "char s[] = \"I love China!\";\nstd::cout << s << '\\n' << *(s + 7);"
  },
  {
    "lesson": 10,
    "title": "用下标、移动指针和函数复制字符串",
    "source": "第二章 187～191 页",
    "body": "复制字符后不要遗漏结束符。课件比较逐项下标、两个指针同步前进、指针形参和数组形参。目的区需有足够容量且与源区互不重叠，源串只读时使用 const。",
    "code": "void copy_string(const char* from, char* to) {\n    while (*from != '\\0') {\n        *to++ = *from++;\n    }\n    *to = '\\0';\n}"
  },
  {
    "lesson": 10,
    "title": "重看二维字符数组的计数函数",
    "source": "第二章 192 页",
    "body": "第 171 页以数组下标统计三行文字。本页从指针角度复习同一问题，每行先取得行首地址，再沿字符向前移动。记住每行结束符不会算作其他字符。"
  },
  {
    "lesson": 10,
    "title": "函数指针的声明与调用",
    "source": "第二章 193～195 页",
    "body": "函数指针类型同时指定返回类型和参数表。括号围住 *p，表明 p 是一个指针。把函数名赋给 p 后，可用 p(x,y) 或 (*p)(x,y) 调用。",
    "code": "int larger(int a, int b) { return a > b ? a : b; }\nint (*p)(int, int) = larger;\n// p(8, 18) 返回 18"
  },
  {
    "lesson": 10,
    "title": "把输出方式或计算规则作为函数参数",
    "source": "第二章 196～197 页",
    "body": "课件先把输出最大值的语言交给回调函数，再用同一个函数按选择调用最大值、最小值或加法。关注回调参数和返回类型是否与所传函数一致。",
    "code": "int fun(int x, int y, int (*p)(int, int)) {\n    return p(x, y);\n}"
  },
  {
    "lesson": 10,
    "title": "通用定积分函数与五个被积函数",
    "source": "第二章 198～200 页",
    "body": "选择某个函数后传入积分区间与步长，累计矩形面积。课件代码用 x≤b，若刚好包含右端点可能多算一个矩形。下面把最后一步限制在区间内，要求 a<b 且 dx>0。",
    "code": "double sum = 0;\nfor (double x = a; x < b; x += dx) {\n    double width = x + dx > b ? b - x : dx;\n    sum += fun(x) * width;\n}"
  },
  {
    "lesson": 10,
    "title": "引用的定义、地址和交换",
    "source": "第二章 201～204 页",
    "body": "普通局部引用在定义时绑定已有对象。对引用赋值会写入被引用对象，取地址得到同一个地址。用引用交换 5、6 后，原来的两个变量分别变成 6、5。",
    "code": "int x = 5, y = 6;\nint& ref = x;\nref = y;  // 将 6 写入 x，ref 仍绑定 x"
  },
  {
    "lesson": 10,
    "title": "用两个引用返回最大值和序号",
    "source": "第二章 205～207 页",
    "body": "先以第一个数为最大值，每次发现更大元素时同时更新最大值及其位置。位置从 1 开始。下面把原例循环的固定 10 改为形参 n，要求 n>0。",
    "code": "void max_no(const int a[], int n, int& best, int& pos) {\n    best = a[0]; pos = 1;\n    for (int i = 1; i < n; ++i) {\n        if (a[i] > best) { best = a[i]; pos = i + 1; }\n    }\n}"
  },
  {
    "lesson": 10,
    "title": "变量作用域和存储类别（自学）",
    "source": "第二章 208～209 页",
    "body": "作用域描述名字在哪些地方可见，存储期描述对象何时存在。普通局部变量随调用重新建立，静态局部变量跨调用保留值。跨文件使用同一全局变量时可以有多个 extern 声明和一个定义。",
    "code": "int nextNumber() {\n    static int count = 0;\n    return ++count;\n}  // 连续调用依次返回 1、2、3"
  },
  {
    "lesson": 10,
    "title": "分配和释放动态内存",
    "source": "第二章 210～211 页",
    "body": "malloc 的大小参数为字节数，使用前判断返回指针是否为空，用 free 释放。C++ 的单对象 new 与 delete 配对，数组 new[] 与 delete[] 配对。",
    "code": "int* p = new int(3);\ndelete p;\nint* a = new int[n]{};\ndelete[] a;"
  },
  {
    "lesson": 10,
    "title": "输入 n 后分配 Fibonacci 数组",
    "source": "第二章 212 页",
    "body": "先确认 n 合法，再按需要分配空间。若下标从 1 开始，分配 n+1 项，n=1 时仅设置第一个有效元素。数组容量和整数能表示的范围要分开考虑，使用后释放内存。"
  },
  {
    "lesson": 10,
    "title": "动态学生记录与按成绩降序排序",
    "source": "第二章 213～216 页",
    "body": "输入人数后动态分配结构体数组，依次调用读入、排序和输出函数。按成绩比较时应交换整条记录，确保姓名、学号与成绩继续对应。若使用 new[] 创建数组，最后用 delete[]。"
  },
  {
    "lesson": 11,
    "title": "文件的用途、逻辑结构和组织形式",
    "source": "第二章 217～219 页",
    "body": "文件用于持久保存数据、共享数据，使数据输入独立于程序。按逻辑结构分记录文件与流式文件，按组织形式区分文本和二进制。整数 10000 的文本表示含五个数字字符，二进制表示受对应类型大小影响。"
  },
  {
    "lesson": 11,
    "title": "FILE、打开模式与关闭文件",
    "source": "第二章 220～223 页",
    "body": "FILE* 标识库管理的流。r 读已有文件，w 创建或清空，a 追加，+ 允许读写，b 表示二进制。打开失败时 fopen 返回空指针。流程结束调用 fclose。",
    "code": "FILE* fp = fopen(\"data.txt\", \"r\");\nif (fp != nullptr) {\n    // 处理文件\n    fclose(fp);\n}"
  },
  {
    "lesson": 11,
    "title": "字符、字符串读写与文件结束标志",
    "source": "第二章 224～226 页",
    "body": "fgetc 返回 int 型字符或 EOF，fputc 写一个字符。fgets 最多读 n−1 个字符并在成功时补结束符，遇换行会把它保留。feof 读到结尾后返回非零，不能预测下一次读取是否成功。",
    "code": "int c;\nwhile ((c = fgetc(fp)) != EOF) putchar(c);"
  },
  {
    "lesson": 11,
    "title": "键盘输入字符直至井号，逐个写文件",
    "source": "第二章 227～228 页",
    "body": "打开用于写入的流并检查结果。每次取一个字符，先判断是不是输入结束或井号，再写文件。这样停止标志不会写进内容。下例用 int 接收 getchar，替代旧例的 char。",
    "code": "int c;\nwhile ((c = getchar()) != EOF && c != '#') {\n    if (fputc(c, fp) == EOF) break;\n}"
  },
  {
    "lesson": 11,
    "title": "复制文件与 main 命令行参数",
    "source": "第二章 229～231 页",
    "body": "命令行携带两个文件名时，argc 通常为 3，argv[1]、argv[2] 是这两个参数。先确认源文件打开成功，再打开目标。读取失败要停止，避免将 EOF 当有效字符写入。",
    "code": "int c;\nwhile ((c = fgetc(in)) != EOF) {\n    if (fputc(c, out) == EOF) break;\n}\nfclose(in);\nfclose(out);"
  },
  {
    "lesson": 11,
    "title": "字符串排序后保存及按行读回",
    "source": "第二章 232～233 页",
    "body": "课件通过 strcmp 判断先后，用选择法整理三行字符串。fputs 不会额外添加换行，必要时单独写入。读回时只在 fgets 成功后显示，避免末行重复。",
    "code": "char line[81];\nwhile (fgets(line, sizeof(line), fp)) fputs(line, stdout);"
  },
  {
    "lesson": 11,
    "title": "fread 与 fwrite 分块读写学生记录",
    "source": "第二章 234～237 页",
    "body": "参数依次为缓冲区、每个元素字节数、元素个数、文件指针。返回值是成功读写的元素数。课件演示保存、读回和在两个二进制记录文件间转换。只对适合直接按字节读写且布局一致的记录使用。",
    "code": "Student record;\nwhile (fread(&record, sizeof(record), 1, in) == 1) {\n    if (fwrite(&record, sizeof(record), 1, out) != 1) break;\n}"
  },
  {
    "lesson": 11,
    "title": "格式化文件输入输出与旧式整数接口",
    "source": "第二章 238～240 页",
    "body": "fscanf 依据格式转换，检查成功赋值的项数。fprintf 返回写出的字符数，出错时为负数。课件还介绍 putw、getw 等旧环境接口。",
    "code": "int id; float score;\nif (fscanf(fp, \"%d,%f\", &id, &score) == 2)\n    printf(\"%d %.2f\\n\", id, score);"
  },
  {
    "lesson": 11,
    "title": "顺序读写和 rewind",
    "source": "第二章 241～242 页",
    "body": "读写由文件当前位置开始，执行后位置随之移动。读取一次后还要再次完整读取时，调用 rewind 回到文件开头并清除错误与结束标志。",
    "code": "rewind(fp);\nint c;\nwhile ((c = fgetc(fp)) != EOF) putchar(c);"
  },
  {
    "lesson": 11,
    "title": "fseek、ftell 与隔条读取",
    "source": "第二章 243～245 页",
    "body": "SEEK_SET、SEEK_CUR、SEEK_END 分别以开头、当前位置和结尾为基点。fseek 成功返回 0。定长二进制记录第 1、3、5、7、9 条对应下标 0、2、4、6、8。用支持定位的二进制流时可移到末尾用 ftell 检查位置。",
    "code": "for (long i = 0; i < 10; i += 2) {\n    long offset = i * static_cast<long>(sizeof(record));\n    if (fseek(fp, offset, SEEK_SET) != 0) break;\n    if (fread(&record, sizeof(record), 1, fp) != 1) break;\n    // 使用当前记录\n}"
  },
  {
    "lesson": 11,
    "title": "ferror 与 clearerr",
    "source": "第二章 246～247 页",
    "body": "读取失败后先检查 ferror 是否为非零，区分 I/O 错误与正常结束。clearerr 清除错误和文件结束标志。若还要重试，需要处理造成错误的原因。",
    "code": "if (ferror(fp)) {\n    puts(\"Read error\");\n    clearerr(fp);\n}"
  },
  {
    "lesson": 12,
    "title": "对象、类与面向对象的三个特点",
    "source": "第三章 1～4 页",
    "body": "对象把某个实体的数据和行为放在一起，类抽取同类对象共有的属性与操作。封装用访问权限保护内部细节，继承让已有的属性和行为得到复用与扩展，多态让同一请求产生不同响应。课件列举了函数重载、运算符重载和虚函数等例子。"
  },
  {
    "lesson": 12,
    "title": "结构体 Date 与闰年条件输出",
    "source": "第三章 5～7 页",
    "body": "Student 用不同类型的字段描述一名学生。Date 把年、月、日放在一起，外部函数接收整个结构体。例题只有闰年才按 YYYY-MM-DD 输出，因此给定的 2022 年 12 月 13 日没有任何输出。",
    "code": "struct Date { int year, month, day; };\nDate d = {2022, 12, 13};\nif (isLeapYear(d)) print(d);"
  },
  {
    "lesson": 12,
    "title": "把日期操作移入类 Date",
    "source": "第三章 8～9 页",
    "body": "将设置日期、判断闰年、打印日期变为成员函数。对象通过点号发出调用，函数直接使用该对象的 year、month、day。输出须对年、月、日分别设置宽度，设置的填充字符则持续生效。",
    "code": "void Date::set(int y, int m, int d) {\n    year = y; month = m; day = d;\n}\nbool Date::isLeapYear() {\n    return (year%4 == 0 && year%100 != 0) || year%400 == 0;\n}"
  },
  {
    "lesson": 12,
    "title": "public、protected、private 与默认权限",
    "source": "第三章 10～12 页",
    "body": "普通类外函数只能直接访问公共成员。保护成员还允许派生类按规则访问，私有成员对派生类也受限。class 默认私有，struct 默认公共，二者都能有成员函数。",
    "code": "Date a;\n// a.year = 2024;  // year 为私有成员，无法直接赋值\na.set(2024, 12, 13);"
  },
  {
    "lesson": 12,
    "title": "Date::Set 与全局作用域",
    "source": "第三章 13～15 页",
    "body": "这里的 Set 按月、日、年接收参数，注意与前例的小写 set 区分。`Date::Set` 指明类，`::Set` 选择全局函数。全局函数内给 `::month` 赋值只会改变全局变量，对象的同名成员仍需另行设置。",
    "code": "Date a;\na.Set(12, 13, 2024);\na.Print();  // 第 13 页的实现输出 12/13/2024"
  },
  {
    "lesson": 12,
    "title": "类内定义、类外定义与头文件",
    "source": "第三章 16～19 页",
    "body": "短函数可在类内直接给出函数体，按 C++17 规则隐式为 inline。较长实现可单独放在源文件中，包含声明类的头文件。类名和两个冒号应写在函数名前，返回类型在更前面。",
    "code": "// 类内声明\nvoid Set(int, int, int);\n// 类外定义\nvoid Date::Set(int m, int d, int y) {\n    month = m; day = d; year = y;\n}"
  },
  {
    "lesson": 12,
    "title": "同名的 grade 哪些构成重载",
    "source": "第三章 20 页",
    "body": "先根据对象找到类，再按实参匹配。Student 的两个 grade 在同一作用域，一个不带参，一个接受 float，构成重载。Slope 的同名函数与全局函数分别属于其他作用域。",
    "code": "s.grade(3.2f);\nfloat v = s.grade();\nchar c = ::grade(v);\nfloat m = t.grade();"
  },
  {
    "lesson": 12,
    "title": "成员函数调用、对象指针与 this",
    "source": "第三章 21～24 页",
    "body": "对象用点号，指针用箭头。先解引用时需加括号。普通非静态成员函数通过 this 访问当前对象，用 `this->year = year;` 可区分同名成员与形参。成员函数代码无需为每个对象复制一份。下例补上释放语句。",
    "code": "Date* dp = new Date;\ndp->set(2026, 12, 4);\nif (dp->isLeapYear()) (*dp).print();\ndelete dp;"
  },
  {
    "lesson": 12,
    "title": "通过公共接口操作受保护的成绩",
    "source": "第三章 25～26 页",
    "body": "Student 将学期学时数 semesHours 与平均成绩 gpa 设为 protected。普通函数不能读写 `s.gpa`，改用 Grade 和 Hours 查询，调用 AddCourse 时由类统一更新相关数据。",
    "code": "float oldGrade = s.Grade();\nint oldHours = s.Hours();\ns.AddCourse(3, 4.0f);"
  },
  {
    "lesson": 12,
    "title": "Point 用直角坐标计算极坐标",
    "source": "第三章 27～28 页",
    "body": "每轮先读入 x、y，若 x 小于 0 立即结束，否则 Set 保存分量。atan2 的参数先 y 后 x，结果为弧度，乘 180/π 得角度。把类移到头文件后调用方式不变。下例使用标准头文件 cmath 中的函数。",
    "code": "double angle() { return 180.0 / 3.14159 * std::atan2(y, x); }\ndouble radius() { return std::sqrt(x*x + y*y); }"
  },
  {
    "lesson": 12,
    "title": "课件作业　字符串类与属性类",
    "source": "第三章 29 页",
    "body": "自定义 string 类至少保存 contents、length，设计显示、取长度和追加接口。若用字符数组，追加前检查容量并为结尾零留一位。Attribute 计算最大、最小、平均、均方根时先确认数据非空，极值从第一项开始。均方根是各项平方的平均值再开方。",
    "code": "double mean = sum / double(n);\ndouble rms = std::sqrt(sumSquares / double(n));"
  },
  {
    "lesson": 12,
    "title": "Point 内部改存极坐标",
    "source": "第三章 30 页",
    "body": "Set 接收直角坐标后立即计算极角 a 和半径 r。将 a 保存为弧度，取直角坐标时用三角函数，显示角度时再换算。由于公共函数名、参数与返回值的含义不变，调用程序可保持原样。",
    "code": "double xOffset() { return r * std::cos(a); }\ndouble yOffset() { return r * std::sin(a); }"
  },
  {
    "lesson": 12,
    "title": "常成员函数的 const 写在哪里",
    "source": "第三章 31 页",
    "body": "只读操作可声明为常成员函数，使常对象也能调用。const 要跟在形参列表之后，类内声明和类外定义都要写。若仅在返回类型前写 const，含义就变了。",
    "code": "// 类内声明\nbool isLeapYear() const;\n// 类外定义\nbool Date::isLeapYear() const {\n    return (year%4 == 0 && year%100 != 0) || year%400 == 0;\n}"
  },
  {
    "lesson": 13,
    "title": "课件重点　类、实例与对象生存期",
    "source": "第三章 32～35 页",
    "body": "Desk 描述一类桌子，定义一个对象才得到一个实例。读程序时分别标出全局对象、函数内普通局部对象、静态局部对象、堆对象和对象数组。局部变量 pd 离开作用域时，它指向的堆对象仍需显式管理。",
    "code": "Stool bs;\nDesk* pd = new Desk;\nDesk nd[50];\ndelete pd;"
  },
  {
    "lesson": 13,
    "title": "为什么用构造函数初始化",
    "source": "第三章 36～39 页",
    "body": "结构体示例可直接按成员顺序初始化。Student 的学时与成绩改为 protected 且没有匹配构造函数后，原先的花括号写法就不适用。公共 init 虽能设置成员，却可能被忘记调用。构造函数把初始化放在对象创建时。保存 3.5 应用浮点类型。"
  },
  {
    "lesson": 13,
    "title": "Desk 与 Stool 的构造函数",
    "source": "第三章 40～45 页",
    "body": "构造函数与类同名，定义对象时自动调用。类外定义须加类名限定，不写返回类型，连 void 也要省略。第 44 页先创建 Desk 再创建 Stool，依次输出 10 5 5 5 和 6 3 3 3。",
    "code": "Desk::Desk() {\n    weight = 10; high = 5; width = 5; length = 5;\n    cout << weight << ' ' << high << ' ' << width << ' ' << length << endl;\n}"
  },
  {
    "lesson": 13,
    "title": "组合对象 HiFi 与 TutorPair",
    "source": "第三章 46～47 页",
    "body": "组合音响包含若干设备对象，每个成员对象都要先完成构造。在 TutorPair 中按声明顺序先构造学生、再构造教师，然后进入 TutorPair 构造函数体，最后才执行 main 中下一句。",
    "code": "TutorPair tp;\ncout << \"back in main.\\n\";\n// student → teacher → tutorpair → back in main"
  },
  {
    "lesson": 13,
    "title": "析构函数与 XYZ 的字符数组",
    "source": "第三章 48～49 页",
    "body": "析构函数名在类名前加波浪号，无返回类型、无参数。一般局部对象离开作用域时按构造完成的逆序销毁。课件 XYZ 用 new char[20] 申请数组，下面将原单个对象的 delete 改成配套的 delete[]。",
    "code": "XYZ() { name = new char[20]; }\n~XYZ() { delete[] name; }"
  },
  {
    "lesson": 13,
    "title": "带参构造学生对象",
    "source": "第三章 50～51 页",
    "body": "一个参数的版本传姓名，用定长数组复制时须保证末尾存在结束符。多参数版本依次传入姓名、学时和平均成绩。按 C++17 接受字符串字面量时，可将只读字符指针形参写成 const char*。",
    "code": "// 分别对应两页的 Student 类\nStudent a(\"Jenny\");\nStudent b(\"Jenny\", 22, 3.5f);"
  },
  {
    "lesson": 13,
    "title": "Date 构造重载、默认实参与二义性",
    "source": "第三章 52～54 页",
    "body": "第 52 页零到三个实参对应四个构造函数，输出依次为 4/15/1995、4/10/1996、2/12/1997、1/2/1998。第 53 页改用默认值后首参表示月，调用 Date(10) 会变成 10/15/1995。若一个实参能同等匹配两个重载，编译时就会报二义性。",
    "code": "Date(int d);\nDate(int m, int d = 12);\n// Date aday(11);  // 两种都匹配"
  },
  {
    "lesson": 13,
    "title": "默认构造函数何时可用",
    "source": "第三章 55～57 页",
    "body": "可无实参调用的构造函数叫默认构造函数。类未声明构造函数时编译器会隐式声明一个。若只声明必须传姓名的构造函数，就要显式传姓名或再提供无参版本。普通局部对象的内置类型成员没有初始化时不能直接读取。",
    "code": "Student noName;  // 要求能无参构造\nStudent ss(\"Jenny\");  // 要求有匹配的带参构造"
  },
  {
    "lesson": 13,
    "title": "StudentID 与成员初始化列表",
    "source": "第三章 58～61 页",
    "body": "先创建学号成员，再执行 Student 构造函数体。第一版自动分配学号 1。第二版用 `: id(ssID)` 把实参直接交给成员的构造函数，追踪顺序为学号 9818、Randy、学号 0、Jenny，最后依次销毁学号 0 和 9818。",
    "code": "Student(string Name = \"noName\", int ssID = 0) : id(ssID) {\n    cout << \"Constructing student \" << Name << endl;\n    name = Name;\n}"
  },
  {
    "lesson": 13,
    "title": "初始化 const 成员与引用成员",
    "source": "第三章 62 页",
    "body": "课件中 ten 是常量，refI 是引用，二者都要在进入构造函数体前初始化。引用成员绑定到传入的变量，必须确保被引用的对象在使用期间仍有效。",
    "code": "SillyClass(int& i) : ten(10), refI(i) {}"
  },
  {
    "lesson": 13,
    "title": "静态局部对象 SmallOne 只构造一次",
    "source": "第三章 63 页",
    "body": "第一次执行 fn(10) 时用 10 构造静态局部对象 sm，然后输出本次参数 10。第二次执行 fn(20) 跳过构造，仍会输出当前参数 20。共得到一条构造信息、两条函数信息。",
    "code": "void fn(int n) {\n    static SmallOne sm(n);\n    cout << \"In function fn with n= \" << n << endl;\n}"
  },
  {
    "lesson": 13,
    "title": "全局对象与成员的初始化顺序",
    "source": "第三章 64～65 页",
    "body": "同一源文件中课件所示的全局对象按定义顺序构造，跨文件不要依赖先后顺序。成员看声明顺序。原例 num 排在 age 前，初始化 num 时读了未初始化的 age，不能推断结果为 16。下例调整了声明顺序。",
    "code": "class A {\n    int age;\n    int num;\npublic:\n    A(int j) : age(j), num(age + 1) {}\n};"
  },
  {
    "lesson": 14,
    "title": "程序的四个存储区与堆对象的构造",
    "source": "第三章 66～68 页",
    "body": "按课件的简化模型，先把全局与静态数据、函数代码、函数调用所需的局部数据、动态申请的空间分别对应到全局数据区、代码区、栈区、堆区。malloc 只分配原始空间，new 表达式还会构造类对象，delete 先析构再释放。"
  },
  {
    "lesson": 14,
    "title": "new Date 与带参构造",
    "source": "第三章 69～70 页",
    "body": "局部指针可以保存堆对象地址，指针出作用域不会自动删除对象。例题用 1998 年 1 月 1 日构造日期，原条件 `d > 1` 会排除 1 日，应改为 `d >= 1`。仅检查 1 至 31 仍不足以判断每个月的实际天数。",
    "code": "Date* pD = new Date(1, 1, 1998);\ndelete pD;"
  },
  {
    "lesson": 14,
    "title": "动态分配 Student 对象数组",
    "source": "第三章 71 页",
    "body": "`new Student[n]` 在这里逐个无参构造元素，要求有可访问的默认构造函数。课件用默认姓名满足这一点。释放整个数组用 delete[]，每个已构造元素都会逆序析构。",
    "code": "Student* pS = new Student[noofObjects];\ndelete[] pS;"
  },
  {
    "lesson": 14,
    "title": "按值传递触发 Student 拷贝构造",
    "source": "第三章 72～74 页",
    "body": "`Student s2 = s1;` 正在创建新对象。两个对象都已存在后再写 `s2 = s1;` 属于赋值。例题把 Randy 按值传给 fn，先产生 copy of Randy，执行函数体，析构副本，回到主函数输出返回信息，最后析构原对象。",
    "code": "void fn(Student s) { cout << \"In function fn()\\n\"; }\nStudent randy(\"Randy\", 1234);\nfn(randy);"
  },
  {
    "lesson": 14,
    "title": "Tutor 的默认拷贝构造与成员拷贝",
    "source": "第三章 75～77 页",
    "body": "隐式拷贝按成员进行。Tutor 创建时，student(s) 首次拷贝出 copy of Randy。将 tutor 按值传参时再拷贝它的 student 成员，于是出现 copy of copy of Randy。返回时先销毁第二个副本，再在 main 结束时销毁第一个副本、原对象。",
    "code": "Tutor(Student& s) : student(s) {\n    cout << \"Constructing tutor\\n\";\n}"
  },
  {
    "lesson": 14,
    "title": "Person 的浅拷贝为何会出错",
    "source": "第三章 78～79 页",
    "body": "Person 用 pName 持有动态字符数组，默认拷贝只复制地址。两个对象共同指向同一块数组，一个析构后，另一个就持有悬空指针，再访问或释放都可能出错。另一个陷阱是 sizeof(pName) 只能得到指针大小。",
    "code": "Person p1(\"Randy\");\nPerson p2 = p1;  // 未自定义拷贝时，两个 pName 指向同一处"
  },
  {
    "lesson": 14,
    "title": "Person 深拷贝与资源释放",
    "source": "第三章 80～81 页",
    "body": "先为新对象分配独立空间，长度包含结束符，再复制字符。下例将课件形参改为常引用，数组释放改用 delete[]。若还允许两个已有对象相互赋值，也要单独处理拷贝赋值，避免再次只复制指针。",
    "code": "Person(const Person& p) {\n    pName = new char[std::strlen(p.pName) + 1];\n    std::strcpy(pName, p.pName);\n}\n~Person() { delete[] pName; }"
  },
  {
    "lesson": 14,
    "title": "无名对象的三种用法",
    "source": "第三章 82～83 页",
    "body": "临时对象可用于绑定引用、初始化同类对象或当作函数实参。按 C++17 将课件的普通左值引用改为常引用，并让构造函数接收 const char*。下面 refs 延长所绑定临时对象的生命期，Jenny 直接构造 s。",
    "code": "void fn(const Student& s);\nconst Student& refs = Student(\"Randy\");\nStudent s = Student(\"Jenny\");\nfn(Student(\"Danny\"));"
  },
  {
    "lesson": 14,
    "title": "转换构造函数与 addcourse 重载",
    "source": "第三章 84～85 页",
    "body": "能用一个实参调用且未标 explicit 的构造函数可参与隐式转换。若按值或常引用接收 Student 和 Teacher，二者都能从字符串构造时可能产生二义性。原例接收普通左值引用，临时对象不能直接绑定。下面改用具名对象，构造函数接收 const char*。",
    "code": "Teacher t(\"Prof.Dingleberry\");\naddcourse(t);"
  }
];
