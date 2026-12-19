// C 及 C++ 程序设计，绪论至第二章第 111 页。测试例均按题面重新编制。
(() => {
  const problems = [];
  const text = String.raw;

  // 题面和样例保留在每题旁边。起始代码和参考答案共用头文件和输入部分。
  function make({ id, lesson, title, source, question, headers = 'iostream', input = '', body,
                  tests, hint, analysis, exact = false }) {
    const includes = headers.split(' ').map(h => '#include <' + h + '>').join('\n');
    const wrap = answer => {
      const lines = [input, answer, 'return 0;'].filter(Boolean).join('\n');
      const indented = lines.split('\n').map(line => line ? '    ' + line : '').join('\n');
      return includes + '\nusing namespace std;\n\nint main() {\n' + indented + '\n}\n';
    };
    problems.push({
      id, lesson, title, source, question,
      starter: wrap('// 在这里补全程序'),
      solution: wrap(body), tests, hint, analysis, exact
    });
  }

  make({
    id: 'b01', lesson: 1, title: '让第一段程序输出两行问候',
    source: '第 1 章第 31 页 · 输出练习',
    question: '课件的程序先输出 Hello!，再输出 Welcome to c++!。练习版把语言名改为输入的一个单词（不含空格，长度 1～20）。请按原格式输出两行，保留语言名大小写和两个感叹号。',
    headers: 'iostream string',
    input: text`string language;
cin >> language;`,
    body: text`cout << "Hello!\n";
cout << "Welcome to " << language << "!\n";`,
    tests: [['c++', 'Hello!\nWelcome to c++!'], ['C', 'Hello!\nWelcome to C!'], ['C++17', 'Hello!\nWelcome to C++17!']],
    exact:true,
    hint: '文字放进双引号，变量单独用 << 插入。第一行末尾记得换行。',
    analysis: 'cin >> language 读一个单词。第一条 cout 用 \\n 结束本行，第二条依次插入文字、语言名和感叹号。输出中多出输入提示会改变结果。'
  });

  make({
    id: 'b02', lesson: 2, title: '字符与整数按不同格式输出',
    source: '2.5 习题第 8（1）题 · 第 2 章第 13、26 页',
    question: '输入两个 ASCII 码 m、n，范围 33～126。把 m 存入 char 型变量 x，n 存入 int 型变量 a。按原题的 %c、%d、%d、%c 顺序，各用一行依次输出 x 的字符、x 的整数值、a 的整数值和 a 的字符。原题 m=65，n=97。',
    headers: 'cstdio',
    input: text`int m, n;
scanf("%d%d", &m, &n);`,
    body: text`char x = m;
int a = n;
printf("%c\n", x);
printf("%d\n", x);
printf("%d\n", a);
printf("%c\n", a);`,
    tests: [['65 97','A\n65\n97\na'],['49 37','1\n49\n37\n%'],['122 90','z\n122\n90\nZ']],
    exact:true,
    hint: '字符在内存中也以数值保存。printf 的格式符决定显示字符还是编码。',
    analysis: '默认参数提升使 char 型 x 能作为 int 传给 printf。%c 输出编码对应的字符，%d 输出十进制整数。数字字符 1 的 ASCII 码是 49。'
  });

  make({
    id:'b03', lesson:2, title:'用转义字符还原输出',
    source:'2.5 习题第 8（2）题 · 第 2 章第 21 页',
    question:'输入两个字母 x、y。参照课件的七个字符，依次输出 x、换行、x、一个反斜线、水平制表符、一个英文单引号、y。原题 x 是 z，y 是 y。此题严格检查制表符，请勿用空格代替。',
    input:text`char x, y;
cin >> x >> y;`,
    body:text`cout << x << '\n' << x << '\\' << '\t' << '\'' << y << '\n';`,
    tests:[['z y',"z\nz\\\t'y"],['A B',"A\nA\\\t'B"],['m n',"m\nm\\\t'n"]],
    exact:true,
    hint:'反斜线和单引号本身在字符常量中也要转义。',
    analysis:'在单引号中用 \\\\ 表示一个反斜线，用 \\\' 表示单引号。\\n 换行，\\t 只输出一个水平制表符。'
  });

  make({
    id:'b04',lesson:3,title:'同一个实数的三种显示方式',
    source:'2.5 习题第 8（3）题 · 第 2 章第 26 页',
    question:'输入一个 double 型数 x，绝对值不超过 1000。沿用原作业的三种格式，在三行中分别用 %e、%E 和 %f 输出 x，均使用默认六位小数。按字符检查大小写、符号和小数位。',
    headers:'cstdio',
    input:text`double x;
scanf("%lf", &x);`,
    body:text`printf("%e\n%E\n%f\n", x, x, x);`,
    tests:[['3.8872e-12','3.887200e-12\n3.887200E-12\n0.000000'],['-42.5','-4.250000e+01\n-4.250000E+01\n-42.500000'],['0','0.000000e+00\n0.000000E+00\n0.000000']],
    exact:true,
    hint:'scanf 读 double 用 %lf。写入 printf 时，三个格式符要对应三个实参。',
    analysis:'%e 与 %E 区别在指数标记的大小写。%f 显示小数点之后六位，所以第一组中极小的正数会显示成 0.000000。'
  });

  make({
    id:'b05',lesson:3,title:'逗号、字段宽度和跳过输入',
    source:'2.5 习题第 9 题 · 第 2 章第 28 页',
    question:'连续输入四行。第 1 行是英文逗号分隔的两个整数，第 2 行是空格分隔的两个整数，第 3 行是连续五位数字，按前两位和后三位拆开，第 4 行是三个空格分隔的整数，只取首尾。各整数在 0～999 内。按行输出四对十进制数，每对用空格分隔。用 scanf 的四种格式完成。',
    headers:'cstdio',
    input:'int a, b;',
    body:text`scanf("%d,%d", &a, &b);
printf("%d %d\n", a, b);
scanf("%d%d", &a, &b);
printf("%d %d\n", a, b);
scanf("%2d%3d", &a, &b);
printf("%d %d\n", a, b);
scanf("%d%*d%d", &a, &b);
printf("%d %d\n", a, b);`,
    tests:[['15,236\n15 236\n15236\n15 0 236','15 236\n15 236\n15 236\n15 236'],['1,2\n3 4\n05006\n7 8 9','1 2\n3 4\n5 6\n7 9'],['18,20\n7 0\n99000\n3 56 8','18 20\n7 0\n99 0\n3 8']],
    hint:'逗号要逐字匹配，宽度写在 % 后，抑制赋值用星号。',
    analysis:'%2d 最多读两位，第 3 行剩余三位给 %3d。%*d 消耗中间的整数并跳过赋值，因此最后一次调用只传两个地址。'
  });

  make({
    id:'b06',lesson:3,title:'连续读取带变量名的三行数据',
    source:'2.5 习题第 10 题',
    question:'按如下格式输入三行，字母和等号是输入的一部分。第一行 a=整数 b=字母，第二行 c=长整数，第三行 d=实数 e=实数。整型值绝对值不超过 10⁹，实数绝对值不超过 1000。用 int、char、long、float、double 顺序保存 a 至 e，依次输出五个值，用空格分隔，实数保留两位小数。',
    headers:'cstdio',
    input:text`int a;
char b;
long c;
float d;
double e;`,
    body:text`scanf("a=%d b=%c", &a, &b);
scanf(" c=%ld", &c);
scanf(" d=%f e=%lf", &d, &e);
printf("%d %c %ld %.2f %.2f\n", a, b, c, d, e);`,
    tests:[['a=5 b=A\nc=123456789\nd=3.25 e=5.6','5 A 123456789 3.25 5.60'],['a=-5 b=z\nc=0\nd=0.5 e=-3','-5 z 0 0.50 -3.00'],['a=0 b=X\nc=-80000000\nd=12.75 e=6.789','0 X -80000000 12.75 6.79']],
    exact:true,
    hint:'读完第一行的 b 后还留有换行。下一个格式串中的空白能跳过它。',
    analysis:'普通字符 c 和 d 需要逐字匹配，在它们前面放一个空格可消耗换行。%ld 对 long，%f 和 %lf 在 scanf 中分别接收 float*、double*。'
  });

  make({
    id:'b07',lesson:3,title:'大写字母、小写字母及编码',
    source:'第 2 章第 29～30、46 页',
    question:'输入一个大写英文字母。第一行输出该字母和 ASCII 码，第二行输出相应小写字母和 ASCII 码。每行用英文逗号连接，中间无空格。',
    headers:'cstdio',
    input:'int upper = getchar();',
    body:text`int lower = upper + ('a' - 'A');
printf("%c,%d\n", upper, upper);
printf("%c,%d\n", lower, lower);`,
    tests:[['A','A,65\na,97'],['Z','Z,90\nz,122'],['F','F,70\nf,102']],
    exact:true,
    hint:'ASCII 中对应的小写字母编码比大写字母大 32。',
    analysis:'读入首字母 upper，求出 lower。用 %c 和 %d 显示同一数值的字符与编码。输入约束确保转换只处理大写字母。'
  });

  make({
    id:'b08',lesson:4,title:'整数除法、余数与实数商',
    source:'第 2 章第 35 页 · 3.8 习题第 5 题',
    question:'输入两个绝对值不超过 10000 的整数 a、b，保证 b 非零。依次输出整数商 a/b、余数 a%b 和保留六位小数的实数商。',
    headers:'cstdio',
    input:text`int a, b;
scanf("%d%d", &a, &b);`,
    body:text`printf("%d %d %.6f\n", a / b, a % b, double(a) / b);`,
    tests:[['5 2','2 1 2.500000'],['-7 2','-3 -1 -3.500000'],['1 10','0 1 0.100000'],['5 -3','-1 2 -1.666667']],
    hint:'实数商需要在进行除法之前转换一个操作数。',
    analysis:'整数商向零截断，余数满足 a=(a/b)*b+a%b。double(a/b) 在除法以后才转换，丢掉的部分无法恢复。'
  });

  make({
    id:'b09',lesson:4,title:'强制转换和取余的组合',
    source:'3.8 习题第 2（3）、（8）题',
    question:'输入整数 a、b 和实数 x、y，均在 1～100 之间。计算 (float)(a+b)/2+(int)x%(int)y，输出结果。请保留可能出现的半个单位。',
    input:text`int a, b;
float x, y;
cin >> a >> b >> x >> y;`,
    body:text`float answer = (float)(a + b) / 2 + (int)x % (int)y;
cout << answer << '\n';`,
    tests:[['2 3 4.1 2.4','2.5'],['2 3 3.5 2.5','3.5'],['4 6 15.5 4.9','8']],
    hint:'计算平均值时提前转换为 float。% 左右都要先转成整数。',
    analysis:'前两组的平均值都为 2.5。第 1 组中 4%2 为 0，第 2 组中 3%2 为 1。只对 x 做转换会使 % 右侧仍为浮点。'
  });

  make({
    id:'b10',lesson:4,title:'短路后哪些变量改变了',
    source:'3.8 习题第 2（5）题、第 3（4）题',
    question:'输入六个整数 a、b、c、d、x、y，均在 -100～100。初始 m=n=0，依次求值 (m=a==b)||(n=c==d) 和 (x>y)&&(--x>0)。输出最终的 m、n、x，三个整数用空格分隔。',
    input:text`int a, b, c, d, x, y;
cin >> a >> b >> c >> d >> x >> y;
int m = 0, n = 0;`,
    body:text`(m = (a == b)) || (n = (c == d));
(x > y) && (--x > 0);
cout << m << ' ' << n << ' ' << x << '\n';`,
    tests:[['0 0 0 0 1 2','1 0 1'],['1 2 3 3 4 1','0 1 3'],['0 3 2 5 0 -2','0 0 -1'],['1 1 5 5 3 3','1 0 3']],
    hint:'|| 的左侧为真就跳过右侧。&& 的左侧为假也会跳过右侧。',
    analysis:'a==b 的比较结果先写进 m。只有 m 为 0 时才给 n 赋值。第二式只要 x>y 就发生前置自减，即使减少后 --x>0 为假也已经修改了 x。'
  });

  make({
    id:'b11',lesson:4,title:'区间条件和代数式翻译',
    source:'3.8 习题第 4 题',
    question:'输入两个整数 x、y，范围 -100～100，保证 3x−5y 非零。先输出 x 是否满足 0≤x<5（满足输出 1，否则输出 0），再输出 x²÷(3x−5y) 的实数结果，保留六位小数。',
    headers:'cstdio',
    input:text`int x, y;
scanf("%d%d", &x, &y);`,
    body:text`int inRange = 0 <= x && x < 5;
double result = double(x) * x / (3 * x - 5 * y);
printf("%d %.6f\n", inRange, result);`,
    tests:[['4 1','1 2.285714'],['5 1','0 2.500000'],['0 1','1 0.000000'],['-1 0','0 -0.333333']],
    hint:'区间判断用两个比较和 &&，平方写成乘法。',
    analysis:'直接写 0<=x<5 会先得到 0 或 1，再与 5 比较。表达式中的 ^ 表示按位异或。用括号包住整个分母，提前转浮点保留小数。'
  });

  make({
    id:'b12',lesson:4,title:'前置自减和后置自增',
    source:'第 2 章第 42 页',
    question:'将课件初值 m=3、n=4 改为输入的两个整数，范围 -100～100。依次执行 a=7*2+3%5-4/3 和 b=m++ - --n，输出 a、b、m、n 的最终值。',
    input:text`int a, b, m, n;
cin >> m >> n;`,
    body:text`a = 7 * 2 + 3 % 5 - 4 / 3;
b = m++ - --n;
cout << a << ' ' << b << ' ' << m << ' ' << n << '\n';`,
    tests:[['3 4','16 0 4 3'],['0 0','16 1 1 -1'],['-3 1','16 -3 -2 0']],
    hint:'m++ 在减法中用 m 的旧值，--n 用 n 的新值。',
    analysis:'整数 4/3 为 1，a 固定为 16。两个自增自减作用在不同变量上。第一组中 b 等于 3−3，之后 m=4、n=3。'
  });

  make({
    id:'b13',lesson:4,title:'分两步执行嵌套条件表达式',
    source:'第 2 章第 43 页',
    question:'输入两个整数 a、b，范围 -100～100。先执行 c=a>b ? ++a : ++b，输出 a、b、c。保留第一步造成的变化，再执行 c=a-b ? a-3 ? b : b-a : a，第二行输出此时的 a、b、c。每行数字间加空格。',
    input:text`int a, b, c;
cin >> a >> b;`,
    body:text`c = a > b ? ++a : ++b;
cout << a << ' ' << b << ' ' << c << '\n';
c = (a - b) ? ((a - 3) ? b : b - a) : a;
cout << a << ' ' << b << ' ' << c << '\n';`,
    tests:[['3 4','3 5 5\n3 5 2'],['5 1','6 1 6\n6 1 1'],['2 2','2 3 3\n2 3 3'],['2 0','3 0 3\n3 0 -3']],
    hint:'第二个表达式中，先选外层条件 a-b，非零时再判断 a-3。',
    analysis:'条件运算符只执行选中的一支。以 3 和 4 开始时，++b 把 b 变成 5。第二步中 a-b 为 -2，a-3 为 0，因此取 b-a 得到 2。'
  });

  make({
    id:'b14',lesson:4,title:'逗号表达式的最后一个值',
    source:'第 2 章第 44 页',
    question:'输入两个整数 a、b，范围 -100～100。先令 c=a+b+3，输出 a、b、c。再执行 c=(a++,a+=b,a-b)，第二行输出三个变量的最终值，行内用空格分隔。',
    input:text`int a, b, c;
cin >> a >> b;`,
    body:text`c = a + b + 3;
cout << a << ' ' << b << ' ' << c << '\n';
c = (a++, a += b, a - b);
cout << a << ' ' << b << ' ' << c << '\n';`,
    tests:[['1 2','1 2 6\n4 2 2'],['3 -4','3 -4 2\n0 -4 4'],['0 5','0 5 8\n6 5 1']],
    hint:'括号内从左往右逐项执行，整体取末项。',
    analysis:'第一组的 a 先从 1 变到 2，再加 b 到 4。末项计算 4−2，得到 c=2，a 保持 4。省掉外层括号会改变赋给 c 的值。'
  });

  make({
    id:'b15',lesson:4,title:'三角形的半周长与面积',
    source:'第 2 章第 45 页',
    question:'按课件格式输入三个英文逗号分隔的正数 a,b,c。三边均不超过 100，保证能构成三角形。先求半周长 s，再用海伦公式求面积。依次输出 s 和面积，两数以空格分隔，均保留两位小数。',
    headers:'cstdio cmath',
    input:text`double a, b, c;
scanf("%lf,%lf,%lf", &a, &b, &c);`,
    body:text`double s = (a + b + c) / 2.0;
double area = sqrt(s * (s - a) * (s - b) * (s - c));
printf("%.2f %.2f\n", s, area);`,
    tests:[['3,4,6','6.50 5.33'],['3,4,5','6.00 6.00'],['2,2,2','3.00 1.73']],
    exact:true,
    hint:'开方前先算 s。若写成 1/2 乘以三边和，整数除法会先给出 0。',
    analysis:'s 等于三边长度之和的一半。面积为 sqrt(s*(s-a)*(s-b)*(s-c))。三边 3、4、6 对应 s=6.5，打印时才保留两位小数。'
  });

  make({
    id:'b16',lesson:4,title:'按比例计算学期总成绩',
    source:'4.5 习题第 1 题',
    question:'输入平时、期中、期末三项成绩，均为 0～100 的整数。按作业设定的 15%、25%、60% 计算学期总成绩，保留两位小数。此处权重只用于这道习题。',
    headers:'cstdio',
    input:text`int usual, mid, finalScore;
scanf("%d%d%d", &usual, &mid, &finalScore);`,
    body:text`double total = (15 * usual + 25 * mid + 60 * finalScore) / 100.0;
printf("%.2f\n", total);`,
    tests:[['90 80 95','90.50'],['0 100 0','25.00'],['100 100 100','100.00'],['71 88 64','71.05']],
    exact:true,
    hint:'可以先用整数权重计算分子，最后统一除以 100.0。',
    analysis:'15/100 是整数除法，结果为零。运算中使用小数权重或以浮点数作分母，打印时用 %.2f 保留两位。'
  });

  make({
    id:'b17',lesson:5,title:'比较并交换三个数',
    source:'第 2 章第 57 页',
    question:'输入三个英文逗号分隔的实数 a,b,c，绝对值均不超过 1000。用三个独立的 if 语句使 a≤b≤c。输出从小到大的三个数，用英文逗号分隔，均保留两位小数。',
    headers:'cstdio',
    input:text`double a, b, c, t;
scanf("%lf,%lf,%lf", &a, &b, &c);`,
    body:text`if (a > b) { t = a; a = b; b = t; }
if (a > c) { t = a; a = c; c = t; }
if (b > c) { t = b; b = c; c = t; }
printf("%.2f,%.2f,%.2f\n", a, b, c);`,
    tests:[['5,1,3','1.00,3.00,5.00'],['-2.5,-2.5,0','-2.50,-2.50,0.00'],['5,4,1','1.00,4.00,5.00']],
    exact:true,
    hint:'先让 a 小于等于 b，再让 a 小于等于 c。最后只剩 b、c 需要比较。',
    analysis:'三次判断都要有机会执行，写成 else if 会漏掉第二次或第三次交换。交换之前用临时变量保存原值。'
  });

  make({
    id:'b18',lesson:5,title:'两个整数的大小关系',
    source:'第 2 章第 58～59、65 页',
    question:'输入两个英文逗号分隔的整数 x,y，绝对值不超过 10⁶。使用嵌套 if 分别处理大于、小于、等于三种情形，输出 x > y、x < y 或 x = y。字母 x、y 原样输出。',
    headers:'cstdio',
    input:text`int x, y;
scanf("%d,%d", &x, &y);`,
    body:text`if (x != y) {
    if (x > y) printf("x > y\n");
    else printf("x < y\n");
} else {
    printf("x = y\n");
}`,
    tests:[['2,1','x > y'],['-1,0','x < y'],['0,0','x = y']],
    hint:'外层先把相等单独处理，内层再分大于和小于。',
    analysis:'else 总与最近尚未配对的 if 结合。外层加花括号，明确相等分支属于外层。注意判断相等用 ==，题面输出只含一个等号。'
  });

  make({
    id:'b19',lesson:5,title:'判断输入字符的种类',
    source:'第 2 章第 61 页',
    question:'读入第一个 ASCII 字符，编码范围 9～126，允许空格或水平制表符。按课件的先后顺序分类，编码小于 32 输出 control，数字输出 digit，大写字母输出 capital，小写字母输出 lower，其他字符输出 other。练习版将原句缩写为类别名。',
    headers:'cstdio',
    input:'int c = getchar();',
    body:text`if (c < 32) puts("control");
else if (c >= '0' && c <= '9') puts("digit");
else if (c >= 'A' && c <= 'Z') puts("capital");
else if (c >= 'a' && c <= 'z') puts("lower");
else puts("other");`,
    tests:[['A','capital'],['7','digit'],['z','lower'],['?','other'],[' x','other'],['\tA','control']],
    hint:'getchar() 读到的第一个字符可能是空白，cin >> c 默认会跳过它。',
    analysis:'逐个测试互斥的字符区间。空格的编码正好是 32，归到 other。数字字符与数值不同，边界要用单引号。'
  });

  make({
    id:'b20',lesson:5,title:'按字母查对应分数段',
    source:'第 2 章第 68 页',
    question:'输入一个英文字母。按课件 switch 示例，A 输出 85~100，B 输出 70~84，C 输出 60~69，D 输出 < 60，其余输入输出 Error。区分大小写。',
    input:text`char grade;
cin >> grade;`,
    body:text`switch (grade) {
case 'A': cout << "85~100"; break;
case 'B': cout << "70~84"; break;
case 'C': cout << "60~69"; break;
case 'D': cout << "< 60"; break;
default: cout << "Error";
}`,
    tests:[['A','85~100'],['B','70~84'],['C','60~69'],['D','< 60'],['a','Error']],
    hint:'case 的标签使用字符常量，default 处理未列出的情况。',
    analysis:'这里用确定的字母值匹配。每个分支输出后都要退出 switch。第 71 页按分数转等级采用另一套分界值，两题分别按对应页作答。'
  });

  make({
    id:'b21',lesson:5,title:'从整数成绩判断五级等级',
    source:'第 2 章第 71 页',
    question:'输入整数成绩 grade，范围 0～120。按本页的五级标准，90～100 为 A，80～89 为 B，70～79 为 C，60～69 为 D，低于 60 为 E，超过 100 输出 error。',
    input:text`int grade;
cin >> grade;`,
    body:text`if (grade > 100) cout << "error";
else if (grade >= 90) cout << 'A';
else if (grade >= 80) cout << 'B';
else if (grade >= 70) cout << 'C';
else if (grade >= 60) cout << 'D';
else cout << 'E';`,
    tests:[['90','A'],['89','B'],['70','C'],['60','D'],['59','E'],['101','error']],
    hint:'先判断超出上界，再从高分到低分依次比较。',
    analysis:'例如运行到 grade>=80 时，前面的分支已经排除了 90 以上的分数。把每一档的最低分代入，可检查是否误用了大于号。'
  });

  make({
    id:'b22',lesson:5,title:'闰年与世纪年份',
    source:'第 2 章第 72～73 页',
    question:'输入一个 1～9999 的公历年份 year。用逻辑表达式判断是否为闰年，按课件输出完整英文句子，如 2000 is a leap year. 或 1900 is not a leap year.。',
    input:text`int year;
cin >> year;`,
    body:text`bool leap = (year % 4 == 0 && year % 100 != 0) || year % 400 == 0;
if (leap) cout << year << " is a leap year.";
else cout << year << " is not a leap year.";`,
    tests:[['2000','2000 is a leap year.'],['1900','1900 is not a leap year.'],['2024','2024 is a leap year.'],['2025','2025 is not a leap year.']],
    hint:'四年一闰，百年不闰，四百年再闰。',
    analysis:'2000 能被 400 整除，1900 只能被 100 整除。普通年份则同时检查能被 4 整除且不能被 100 整除。'
  });

  make({
    id:'b23',lesson:5,title:'字母命令与问候语',
    source:'第 2 章第 74 页',
    question:'输入一个非空白 ASCII 字符。用 switch 实现 m 输出 Good morning!，n 输出 Good night!，h 输出 Hello!，其他字符输出六个用空格分开的英文问号。',
    input:text`char command;
cin >> command;`,
    body:text`switch (command) {
case 'm': cout << "Good morning!"; break;
case 'n': cout << "Good night!"; break;
case 'h': cout << "Hello!"; break;
default: cout << "? ? ? ? ? ?";
}`,
    tests:[['m','Good morning!'],['n','Good night!'],['h','Hello!'],['H','? ? ? ? ? ?']],
    hint:'把 default 放在最后，检查每个有明确字符的 case 是否有 break。',
    analysis:'m 与 M 的编码不同。命中某 case 后若遗漏 break，执行会继续向下穿过后续标签，输出多条问候语。'
  });

  make({
    id:'b24',lesson:5,title:'一元二次方程的四种情况',
    source:'第 2 章第 47、75 页',
    question:'输入英文逗号分隔的三系数 a,b,c，绝对值至多 100。求 ax²+bx+c=0。按课件用 1e-6 判断近零。若 |a|≤1e-6，输出 LINEAR。若 |Δ|≤1e-6，输出 DOUBLE 和根。若 Δ>1e-6，输出 REAL 及先取 +√Δ 后取 −√Δ 的两个根。其余情况输出 COMPLEX、实部及非负虚部的绝对值。练习版用这些标签代替原说明句，各字段用空格分开，实数保留四位小数。',
    headers:'cstdio cmath',
    input:text`double a, b, c;
scanf("%lf,%lf,%lf", &a, &b, &c);`,
    body:text`const double eps = 1e-6;
if (fabs(a) <= eps) {
    puts("LINEAR");
    return 0;
}
double disc = b*b - 4*a*c;
double real = -b / (2*a);
if (fabs(disc) <= eps) {
    printf("DOUBLE %.4f\n", real);
} else if (disc > eps) {
    double delta = sqrt(disc) / (2*a);
    printf("REAL %.4f %.4f\n", real + delta, real - delta);
} else {
    double imag = sqrt(-disc) / (2*fabs(a));
    printf("COMPLEX %.4f %.4f\n", real, imag);
}`,
    tests:[['1,-3,2','REAL 2.0000 1.0000'],['1,-4,4','DOUBLE 2.0000'],['1,2,5','COMPLEX -1.0000 2.0000'],['0,3,-2','LINEAR'],['-1,0,2','REAL -1.4142 1.4142'],['-1,2,-5','COMPLEX 1.0000 2.0000']],
    hint:'先排除二次项近零，再计算判别式。只对非负数开平方。',
    analysis:'Δ=b²−4ac。两实根输出顺序由公式的正负号决定，a<0 时第一根可能更小。Δ 为负时对 -Δ 开平方，除以 2|a| 后得到虚部绝对值。'
  });

  make({
    id:'b25',lesson:5,title:'判断正负整数的奇偶性',
    source:'4.5 习题第 2 题',
    question:'输入一个绝对值不超过 10⁹ 的整数。若是偶数，输出 even，若是奇数，输出 odd。',
    input:text`int n;
cin >> n;`,
    body:text`if (n % 2 == 0) cout << "even";
else cout << "odd";`,
    tests:[['-7','odd'],['0','even'],['8','even'],['1','odd']],
    hint:'能被 2 整除的整数都属于偶数。',
    analysis:'负奇数对 2 取余可能得到 -1。只判断余数是否为零就能处理正数、负数和零。'
  });

  make({
    id:'b26',lesson:5,title:'从三个数中选最小值',
    source:'4.5 习题第 3 题',
    question:'输入三个绝对值不超过 10⁶ 的整数，输出最小值。如果有多个数同为最小值，只输出一次。',
    input:text`int a, b, c;
cin >> a >> b >> c;`,
    body:text`int smallest = a;
if (b < smallest) smallest = b;
if (c < smallest) smallest = c;
cout << smallest;`,
    tests:[['17 6 2','2'],['-3 -3 0','-3'],['7 5 9','5'],['2 8 9','2']],
    hint:'以第一个数为当前最小值，独立比较后两项。',
    analysis:'假设初值为 0 会在三个数全为正数时出错。第二个 if 必须与已更新的最小值比较，否则可能把更小的 b 覆盖。'
  });

  make({
    id:'b27',lesson:5,title:'用 switch 转换扑克牌点数',
    source:'4.5 习题第 4 题',
    question:'输入 1～13 的整数 n。按作业要求使用 switch 输出一个字符。1 对应 A，2～9 对应同名数字字符，10～13 依次对应 T、J、Q、K。',
    input:text`int n;
cin >> n;`,
    body:text`switch (n) {
case 1: cout << 'A'; break;
case 2: case 3: case 4: case 5:
case 6: case 7: case 8: case 9:
    cout << char('0' + n);
    break;
case 10: cout << 'T'; break;
case 11: cout << 'J'; break;
case 12: cout << 'Q'; break;
case 13: cout << 'K'; break;
}`,
    tests:[['1','A'],['3','3'],['9','9'],['10','T'],['11','J'],['12','Q'],['13','K']],
    hint:'多个 case 可以共用处理语句。数字字符在 ASCII 中连续。',
    analysis:'把 2 至 9 的 case 标签连放，统一输出 char(\'0\'+n)。10 映射为 T。测试只检查输出，复习时还要核对是否按题意使用了 switch。'
  });

  make({
    id:'b28',lesson:5,title:'任意年月的天数',
    source:'4.5 习题第 5 题 · 第 2 章第 72～73 页',
    question:'输入两个整数，依次为公历年份（1～9999）和月份（1～12）。输出该月的天数。',
    input:text`int year, month;
cin >> year >> month;`,
    body:text`bool leap = (year % 4 == 0 && year % 100 != 0) || year % 400 == 0;
switch (month) {
case 2: cout << (leap ? 29 : 28); break;
case 4: case 6: case 9: case 11: cout << 30; break;
default: cout << 31;
}`,
    tests:[['2024 2','29'],['1900 2','28'],['2000 2','29'],['2026 11','30'],['2026 12','31']],
    hint:'只有 2 月天数会被年份影响，四个小月可共用同一分支。',
    analysis:'先算 leap，命中二月后选 29 或 28。4、6、9、11 月有 30 天，其他合法月份有 31 天。'
  });


  make({
    id:'b29',lesson:6,title:'从 1 加到 n',
    source:'第 2 章第 78、82、86、88 页',
    question:'输入整数 n（0～10000）。用循环累加 1 至 n，输出总和。原例 n=100。若 n=0，输出 0。',
    input:text`int n;
cin >> n;`,
    body:text`int sum = 0;
for (int i = 1; i <= n; ++i) sum += i;
cout << sum;`,
    tests:[['100','5050'],['0','0'],['1','1'],['5','15']],
    hint:'先写总和初值，再圈出需要加到总和里的最后一个数。',
    analysis:'i 从 1 每次增加 1，最后一次成功判断是 i=n。改成 while 时把 ++i 移到循环体末。改成 do…while 时先处理 n=0，以免误加一次。'
  });
  make({
    id:'b30',lesson:6,title:'遇到第一个零结束求和',
    source:'第 2 章第 79、99 页',
    question:'输入不超过 100 个绝对值至多 1000 的整数，其中至少有一个 0。用循环读取并累加，遇到第一个 0 立即停止。仅输出此前各数之和。',
    input:'int x, sum = 0;',
    body:text`while (cin >> x) {
    if (x == 0) break;
    sum += x;
}
cout << sum;`,
    tests:[['1 -3 4 0 9','2'],['0 3 4','0'],['-7 -2 0','-9']],
    hint:'读到停止标志时应退出整个循环。',
    analysis:'break 使后面的输入不再参与计算。若用 continue，零后面的数字也会被加进去。'
  });
  make({
    id:'b31',lesson:6,title:'用 while 列出平方表',
    source:'第 2 章第 84 页',
    question:'将课件的终点 10 改成输入整数 n（1～20）。从 1 开始用 while 输出每个数的平方，每行格式为 i * i = 平方值，i 用对应整数替换。',
    input:text`int n;
cin >> n;`,
    body:text`int i = 1;
while (i <= n) {
    cout << i << " * " << i << " = " << i * i << '\n';
    ++i;
}`,
    tests:[1,3,10].map(n=>[String(n),Array.from({length:n},(_,k)=>[k+1,'*',k+1,'=',(k+1)**2].join(' ')).join('\n')]),
    exact:true,hint:'每轮先输出当前 i 的整行结果，随后更新 i。',
    analysis:'i 始于 1 且允许等于 n，共输出 n 行。把 ++i 放在打印前会跳过 1 并多输出 n+1。'
  });
  make({
    id:'b32',lesson:6,title:'嵌套循环的累计轨迹',
    source:'第 2 章第 94 页',
    question:'输入组数 m 和每组终点 n（均为 1～6）。原例为 3 组、每组从 1 加到 4。所有组共用一个初值为 0 的总和。每次累加后输出一行组号 i、当前加数 j、总和 s，组号从 1 开始。',
    input:text`int m, n;
cin >> m >> n;`,
    body:text`int s = 0;
for (int i = 1; i <= m; ++i) {
    for (int j = 1; j <= n; ++j) {
        s += j;
        cout << i << ' ' << j << ' ' << s << '\n';
    }
}`,
    tests:[['2 2','1 1 1\n1 2 3\n2 1 4\n2 2 6'],['1 1','1 1 1'],['3 4','1 1 1\n1 2 3\n1 3 6\n1 4 10\n2 1 11\n2 2 13\n2 3 16\n2 4 20\n3 1 21\n3 2 23\n3 3 26\n3 4 30']],
    hint:'累计量 s 在两个循环之外初始化，内层的 j 则每组重置。',
    analysis:'输出语句在内层的加法之后。m=3、n=4 时第 1 组结束是 10，第 2 组第一行是 11，全部结束是 30。'
  });
  make({
    id:'b33',lesson:6,title:'完整的九九乘法表',
    source:'课件例题第 1 题 · 第 2 章第 95～96 页',
    question:'输入 n（1～9），用两层循环输出完整的 n 行 n 列乘法表，第 i 行第 j 列是 i×j，行列从 1 开始。用空格分隔，省略表头与分隔线。输入 9 即原题。',
    input:text`int n;
cin >> n;`,
    body:text`for (int i = 1; i <= n; ++i) {
    for (int j = 1; j <= n; ++j) {
        if (j > 1) cout << ' ';
        cout << i * j;
    }
    cout << '\n';
}`,
    tests:[3,1,9].map(n=>[String(n),Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>(i+1)*(j+1)).join(' ')).join('\n')]),
    hint:'每一行的 j 都从 1 到 n。',
    analysis:'原题展示方阵。若把内层终点写成 i，得到的会是三角形。结束内层循环后再换行。'
  });
  make({
    id:'b34',lesson:6,title:'圆面积达到上限后停止',
    source:'课件例题第 2 题 · 第 2 章第 101 页',
    question:'输入面积上限 limit（4～500），原例为 100。让半径从 1 到 10 逐个增加，π 取 3.14159。一旦面积大于上限立即停止。对每个符合条件的半径，输出一行半径和面积，面积保留五位小数。',
    headers:'cstdio',
    input:text`double limit;
scanf("%lf", &limit);`,
    body:text`const double pi = 3.14159;
for (int r = 1; r <= 10; ++r) {
    double area = pi * r * r;
    if (area > limit) break;
    printf("%d %.5f\n", r, area);
}`,
    tests:[['100','1 3.14159\n2 12.56636\n3 28.27431\n4 50.26544\n5 78.53975'],['4','1 3.14159'],['13','1 3.14159\n2 12.56636'],['500','1 3.14159\n2 12.56636\n3 28.27431\n4 50.26544\n5 78.53975\n6 113.09724\n7 153.93791\n8 201.06176\n9 254.46879\n10 314.15900']],
    hint:'先计算，再判断，最后输出。第一次超过上限的面积不参与输出。',
    analysis:'半径每轮增加 1，面积递增。limit 为 100 时半径 5 对应 78.53975，半径 6 对应 113.09724，最后输出的半径是 5。'
  });
  make({
    id:'b35',lesson:6,title:'遇到非字母停止转换',
    source:'课件例题第 3 题 · 第 2 章第 102 页',
    question:'输入若干用空白分隔的单个 ASCII 字符，最多 100 个，保证出现非字母。将小写字母转为大写，已有大写字母原样输出。遇到首个非字母停止，结果连续输出。练习版允许字符分行或用空格分隔。',
    input:'char c;',
    body:text`while (cin >> c) {
    if (c >= 'a' && c <= 'z') cout << char(c - 32);
    else if (c >= 'A' && c <= 'Z') cout << c;
    else break;
}`,
    tests:[['a B z ! x','ABZ'],['Z\n9\nB','Z'],['q t r .','QTR']],
    hint:'char 的加减结果会提升成整数，输出时转换回字符。',
    analysis:'依次分类小写、大写和其他情况。用 cin >> c 跳过输入的空格和换行，非字母分支执行 break。'
  });
  make({
    id:'b36',lesson:6,title:'跳过 3 的倍数',
    source:'第 2 章第 104 页',
    question:'输入两个整数 l、r，1≤l<r≤200。将原例区间 100～200 改为 [l,r]。用 continue 跳过能被 3 整除的整数，其余按升序用空格分隔输出。',
    input:text`int l, r;
cin >> l >> r;`,
    body:text`for (int i = l; i <= r; ++i) {
    if (i % 3 == 0) continue;
    cout << i << ' ';
}`,
    tests:[[100,105],[1,4],[3,9],[100,200]].map(([l,r])=>[l+' '+r,Array.from({length:r-l+1},(_,i)=>l+i).filter(x=>x%3!==0).join(' ')]),
    hint:'continue 会去执行 for 的更新式，随后才重测条件。',
    analysis:'i 可以等于 r。i%3 为零时跳过打印。若误用 break，后面所有符合条件的数都会丢失。'
  });
  make({
    id:'b37',lesson:6,title:'十个整数中正数的个数与平均值',
    source:'课件例题第 4 题 · 第 2 章第 105 页',
    question:'输入十个绝对值不超过 10000 的整数。输出正数的个数及这些正数的平均值，用空格分隔，均值保留两位小数。为避免除零，练习版约定没有正数时输出 0 NONE。',
    headers:'cstdio',
    input:'int count = 0;\ndouble sum = 0;',
    body:text`for (int i = 0; i < 10; ++i) {
    int x;
    scanf("%d", &x);
    if (x <= 0) continue;
    ++count;
    sum += x;
}
if (count > 0) printf("%d %.2f\n", count, sum / count);
else puts("0 NONE");`,
    tests:[['1 2 3 4 0 0 -1 -2 -3 -4','4 2.50'],['0 0 0 0 0 -1 -2 -3 -4 -5','0 NONE'],['2 2 2 2 2 2 2 2 2 2','10 2.00'],['1 1 2 0 0 0 0 0 0 0','3 1.33']],
    hint:'计数与累加应在同一个有效条件下执行。均值的分母是正数个数。',
    analysis:'每个非正数占用一次输入机会，遇到它直接 continue。sum 用 double，计算均值时先判断 count 大于 0。'
  });
  make({
    id:'b38',lesson:6,title:'交错级数近似圆周率',
    source:'课件例题第 5 题 · 第 2 章第 107 页',
    question:'输入阈值 eps（10⁻⁶～0.1）。按 PPT 代码的 while 条件累加 π/4≈1−1/3+1/5−1/7+…，只加入绝对值大于或等于 eps 的项。最后乘 4，输出结果，保留六位小数。原例 eps=1e-6，练习版统一用 double。',
    headers:'cstdio cmath',
    input:text`double eps;
scanf("%lf", &eps);`,
    body:text`double sum = 0, term = 1;
int sign = 1, denominator = 1;
while (fabs(term) >= eps) {
    sum += term;
    denominator += 2;
    sign = -sign;
    term = double(sign) / denominator;
}
printf("%.6f\n", 4 * sum);`,
    tests:[['0.1','3.339683'],['0.01','3.121595'],['0.000001','3.141591']],
    hint:'每次加完一项，分母增加 2，符号反转。',
    analysis:'按第 107 页的代码，先检查 fabs(term)，第一项低于阈值时就停止，未再加入该项。若先加再判，结果会相差最后一项的四倍。'
  });
  make({
    id:'b39',lesson:6,title:'字母向后移动四位',
    source:'第 2 章第 108～109 页',
    question:'输入一行最多 100 个可打印 ASCII 字符。按课件规则，将每个英文字母替换为后面第 4 个字母并保持大小写，越过 Z 或 z 后从 A 或 a 继续。空格、数字、标点原样输出。',
    headers:'cstdio',
    input:'int c;',
    body:text`while ((c = getchar()) != EOF && c != '\n') {
    if (c >= 'A' && c <= 'Z') c = 'A' + (c - 'A' + 4) % 26;
    else if (c >= 'a' && c <= 'z') c = 'a' + (c - 'a' + 4) % 26;
    putchar(c);
}`,
    tests:[['Aa WwZz!','Ee AaDd!'],['XYZ xyz','BCD bcd'],['C++  123','G++  123']],
    exact:true,hint:'分别以 A 和 a 为起点，把字母先换成 0～25 的位置。',
    analysis:'偏移 4 后对 26 取余，W 就从位置 22 回到 0。读整行时使用 getchar 保留空格，同时用 EOF 处理输入末尾没有换行的情形。'
  });

  make({
    id:'b40',lesson:6,title:'保留当前值的四则计算器',
    source:'练习 1 · 第 2 章第 110 页',
    question:'初值为 0。输入至多 50 条空格分隔的命令，保证以 Q 结束。+、-、*、/ 后面跟一个实数，对当前值进行相应运算。C 清零，Q 退出。练习版用每次命令前的一行当前值代替交互提示，保留两位小数。遇到除数为零额外输出一行 ERROR，并保留当前值。各步结果的绝对值不超过 10⁶。',
    headers:'cstdio',
    input:'double current = 0;\nchar cmd;',
    body:text`while (true) {
    printf("%.2f\n", current);
    if (scanf(" %c", &cmd) != 1 || cmd == 'Q') break;
    if (cmd == 'C') {
        current = 0;
        continue;
    }
    double x;
    scanf("%lf", &x);
    switch (cmd) {
    case '+': current += x; break;
    case '-': current -= x; break;
    case '*': current *= x; break;
    case '/':
        if (x == 0) puts("ERROR");
        else current /= x;
        break;
    }
}`,
    tests:[['+ 5 * 2 / 0 C Q','0.00\n5.00\n10.00\nERROR\n10.00\n0.00'],['Q','0.00'],['- 3 / 2 + 8 Q','0.00\n-3.00\n-1.50\n6.50'],['C + 2.5 * 3 Q','0.00\n0.00\n2.50\n7.50']],
    exact:true,
    hint:'把 Q 和 C 放在读取操作数之前，避免把下一条命令当成数字。',
    analysis:'每次循环开始显示当前值。Q 退出，C 清零后重新开始，只有四则运算读取第二个数。除数为零时跳过赋值。'
  });
  make({
    id:'b41',lesson:6,title:'循环计算 n 的阶乘',
    source:'练习 2 第 1 题 · 第 2 章第 111 页',
    question:'输入一个 0～20 的整数 n，用循环计算 n!，输出一个十进制整数。约定 0!=1。',
    input:text`int n;
cin >> n;`,
    body:text`long long product = 1;
for (int i = 2; i <= n; ++i) product *= i;
cout << product;`,
    tests:[['5','120'],['0','1'],['1','1'],['13','6227020800'],['20','2432902008176640000']],
    hint:'初始乘积为 1。13! 已经超过常见 32 位有符号整数范围。',
    analysis:'在第 i 轮结束时 product 等于 i!。n 为 0 或 1 时循环体不会执行，初值直接给出正确结果。'
  });
  make({
    id:'b42',lesson:6,title:'一边求阶乘，一边累加',
    source:'练习 2 第 2 题 · 第 2 章第 111 页',
    question:'原作业要求求 1!+2!+…+10!。练习版输入终点 n（1～15），输出从 1! 到 n! 的和。',
    input:text`int n;
cin >> n;`,
    body:text`long long term = 1, sum = 0;
for (int i = 1; i <= n; ++i) {
    term *= i;
    sum += term;
}
cout << sum;`,
    tests:[['10','4037913'],['1','1'],['3','9'],['5','153']],
    hint:'只用两个累计变量，一个保存当前阶乘，一个保存总和。',
    analysis:'先把上一项乘 i 得到新的 i!，再把新项计入 sum。到 i=3 时总和为 1+2+6=9。'
  });
  make({
    id:'b43',lesson:6,title:'只允许三次输入的登录模拟',
    source:'练习 2 第 3 题 · 第 2 章第 111 页',
    question:'练习版把预设密码和各次输入都视为不含空白、长度 1～20 的字符串。第一项是预设值，之后给出 3～5 次尝试。只允许前三次，第一次匹配就输出 OK 和本次序号，用空格分开。三次均不匹配则输出 FAIL。',
    headers:'iostream string',
    input:text`string expected, attempt;
cin >> expected;`,
    body:text`for (int i = 1; i <= 3; ++i) {
    cin >> attempt;
    if (attempt == expected) {
        cout << "OK " << i;
        return 0;
    }
}
cout << "FAIL";`,
    tests:[['abc abc a b','OK 1'],['1234 12 1234 11','OK 2'],['abc a b abc','OK 3'],['018 18 1 8 018','FAIL']],
    hint:'第一次成功就 return。失败提示放在三轮尝试全部结束后。',
    analysis:'任一轮成功，程序立即结束，避免误打印失败。输入按字符串比较，可区分 018 和 18。'
  });

  make({
    id:'b44',lesson:6,title:'几何级数的截断误差',
    source:'4.5 习题第 6 题',
    question:'输入实数 x，1.01≤x≤100。逐项累加 s=1+1/x+1/x²+1/x³+…，使结果误差小于 10⁻⁶。输出近似值，建议保留八位小数。',
    headers:'cstdio',
    input:text`double x;
scanf("%lf", &x);`,
    body:text`double term = 1, sum = 1;
while (term / (x - 1) >= 1e-8) {
    term /= x;
    sum += term;
}
printf("%.8f\n", sum);`,
    tests:[['5','1.25'],['2','2'],['1.25','5'],['1.01','101']],
    hint:'加到 term 时，下一项是 term/x。把所有未加入的项看成一个新的等比数列。',
    analysis:'剩余和等于 (term/x)/(1−1/x)，即 term/(x−1)。当 x 接近 1，仅以当前项大小判断容易提前停止。参考程序把余项压到 10⁻⁸ 以下，为打印舍入留出余量。'
  });
  make({
    id:'b45',lesson:6,title:'用级数近似指数函数',
    source:'4.5 习题第 7 题',
    question:'用 1+x/1!+x²/2!+x³/3!+… 计算 e 的 x 次方，误差小于 10⁻⁶。原题 x=0.5，练习版输入 x（0～1），输出近似值，建议保留八位小数。',
    headers:'cstdio',
    input:text`double x;
scanf("%lf", &x);`,
    body:text`double term = 1, sum = 1;
int k = 1;
do {
    term *= x / k;
    sum += term;
    ++k;
} while (term >= 1e-8);
printf("%.8f\n", sum);`,
    tests:[['0.5','1.64872127'],['0','1'],['1','2.71828183'],['0.1','1.10517092']],
    hint:'把第 k 项和第 k−1 项相除，保留下来的因子只有 x/k。',
    analysis:'初始值 1 已对应零次项。先更新 term，再加到 sum。给定区间中从第 2 项起每项最多是前项的一半，当前项小于 10⁻⁸ 时后续余项也足够小。'
  });
  make({
    id:'b46',lesson:6,title:'最小数是第几个',
    source:'4.5 习题第 9 题',
    question:'输入整数 n（1～1000），再输入 n 个绝对值不超过 10⁹ 的整数。输出最小值和第一次出现的位置，用空格分隔。位置从 1 开始。',
    input:text`int n;
cin >> n;`,
    body:text`int best, position = 1;
cin >> best;
for (int i = 2; i <= n; ++i) {
    int x;
    cin >> x;
    if (x < best) {
        best = x;
        position = i;
    }
}
cout << best << ' ' << position;`,
    tests:[['5\n45 56 67 34 77','34 4'],['1\n-9','-9 1'],['4\n3 -1 9 -1','-1 2'],['3\n4 5 6','4 1']],
    hint:'读入第一个数作为初值，位置设为 1，从第二个数起比较。',
    analysis:'只有 x 严格更小时才同时更新最值和位置。若使用 <=，有相同最小值时会保留最后一个位置。'
  });
  make({
    id:'b47',lesson:6,title:'判断回文整数',
    source:'4.5 习题第 10 题',
    question:'输入一个绝对值不超过 10⁹ 的十进制整数。若正读和反读相同，输出 YES，否则输出 NO。按作业解法负数判 NO，零判 YES。',
    input:text`int n;
cin >> n;`,
    body:text`long long reversed = 0;
for (int x = n; x > 0; x /= 10) {
    reversed = reversed * 10 + x % 10;
}
cout << (reversed == n ? "YES" : "NO");`,
    tests:[['697','NO'],['1221','YES'],['-121','NO'],['0','YES'],['10','NO']],
    hint:'先保存原数。每轮用 %10 取末位，再用 /10 去掉它。',
    analysis:'对 1221，反转值依次变为 1、12、122、1221。n 为负数时循环不执行，初始值 0 与负数不同。'
  });
  make({
    id:'b48',lesson:6,title:'列出三位升序数',
    source:'4.5 习题第 11 题',
    question:'输入三位数上限 n（123～999），从 100 到 n 中找出百位小于十位、十位小于个位的所有数，按从小到大的顺序以空格分隔。输入 999 即求原题的全部升序数。',
    input:text`int n;
cin >> n;`,
    body:text`for (int x = 100; x <= n; ++x) {
    int a = x / 100;
    int b = x / 10 % 10;
    int c = x % 10;
    if (a < b && b < c) cout << x << ' ';
}`,
    tests:[123,135,999].map(n=>{
      const values=[];
      for(let a=1;a<=7;a++) for(let b=a+1;b<=8;b++) for(let c=b+1;c<=9;c++) {
        const value=a*100+b*10+c;
        if(value<=n) values.push(value);
      }
      return [String(n),values.join(' ')];
    }),
    hint:'十位可先整除 10，再取余 10。两项比较分别写出。',
    analysis:'279 符合 2<7 且 7<9，277 的后两位相等，需排除。上限为 999 时可从 1～9 中任选三位升序排列，共有 84 个。'
  });
  make({
    id:'b49',lesson:6,title:'找出指定范围内的完数',
    source:'4.5 习题第 12 题',
    question:'输入上限 n（6～1000），列出 2 至 n 内全部完数，升序输出并用空格分隔。完数的所有正因子（自身除外）之和等于该数。输入 100 为原题。',
    input:text`int n;
cin >> n;`,
    body:text`for (int x = 2; x <= n; ++x) {
    int sum = 0;
    for (int d = 1; d <= x / 2; ++d) {
        if (x % d == 0) sum += d;
    }
    if (sum == x) cout << x << ' ';
}`,
    tests:[['100','6 28'],['6','6'],['496','6 28 496']],
    hint:'每次换一个候选数时，重新把因子和初始化为零。',
    analysis:'小于 x 的最大正因子至多为 x/2。6 的真因子为 1、2、3，和恰为 6。枚举 d 时包含 1 与 x/2，排除 x 自身。'
  });
  make({
    id:'b50',lesson:6,title:'打印右对齐直角三角形',
    source:'4.5 习题第 13 题',
    question:'输入高度 n（1～20）。照作业样图打印 n 行右对齐直角三角形。第 i 行先输出 n−i 个英文空格，再输出 i 个连续星号，行末换行。严格检查缩进。',
    input:text`int n;
cin >> n;`,
    body:text`for (int i = 1; i <= n; ++i) {
    for (int j = 0; j < n - i; ++j) cout << ' ';
    for (int j = 0; j < i; ++j) cout << '*';
    cout << '\n';
}`,
    tests:[['3','  *\n **\n***'],['1','*'],['5','    *\n   **\n  ***\n ****\n*****']],
    exact:true,
    hint:'每行总宽度固定为 n。分两段打印空格和星号。',
    analysis:'外层决定行号。第一行 n−1 个空格、1 颗星，最后一行没有空格，恰好 n 颗星。只在两段都完成后换行。'
  });
  make({
    id:'b51',lesson:6,title:'猴子吃桃的逆推',
    source:'4.5 习题第 14 题',
    question:'猴子每天早晨吃掉现有桃子的一半又多一个。到第 d 天早晨还未吃时只剩 1 个。输入 d（1～30），求第 1 天早晨共有多少个桃子。原题 d=10。',
    input:text`int d;
cin >> d;`,
    body:text`long long peaches = 1;
for (int day = d - 1; day >= 1; --day) {
    peaches = (peaches + 1) * 2;
}
cout << peaches;`,
    tests:[['10','1534'],['1','1'],['2','4'],['4','22']],
    hint:'还原上一天时，先补回多吃的那一个，再乘 2。',
    analysis:'若今天剩 x，昨天有 2(x+1)。从第 d 天回到第 1 天要倒推 d−1 次，原题执行 9 次。'
  });
  make({
    id:'b52',lesson:6,title:'百元买百鱼',
    source:'4.5 习题第 15 题',
    question:'大鱼每条 5 元，中鱼每条 3 元，小鱼 1 元 3 条。输入相同的预算与总条数 n（4～100，且为 4 的倍数）。求花光 n 元买 n 条鱼的所有方案。每类允许为 0 条。每行按大、中、小顺序输出数量，按大鱼数量递增排序。原题 n=100。',
    input:text`int n;
cin >> n;`,
    body:text`for (int big = 0; big <= n / 5; ++big) {
    for (int medium = 0; medium <= n / 3; ++medium) {
        int small = n - big - medium;
        if (15 * big + 9 * medium + small == 3 * n) {
            cout << big << ' ' << medium << ' ' << small << '\n';
        }
    }
}`,
    tests:[['100','0 25 75\n4 18 78\n8 11 81\n12 4 84'],['4','0 1 3'],['28','0 7 21\n4 0 24']],
    hint:'用总条数求出小鱼数。把价格等式整体乘以 3，避免整数除法截断。',
    analysis:'先枚举大鱼和中鱼，小鱼由剩余数量唯一确定。整数等式 15b+9m+s=3n 同时保证价格成立、小鱼条数为 3 的倍数。'
  });

  window.tasks.push(...problems);
})();
