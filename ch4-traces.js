window.traces.push(
{
  "lesson": 15,
  "title": "构造、析构与共享人数",
  "source": "第四章 · 第 3～4 页 · 保留计数与全部输出，省略姓名字段",
  "code": "#include <iostream>\nusing namespace std;\nclass Student {\nprotected:\n    static int noOfStudents;\npublic:\n    Student() {\n        cout << \"Create one student\\n\";\n        noOfStudents++;\n        cout << noOfStudents << endl;\n    }\n    ~Student() {\n        cout << \"destruct one student\\n\";\n        noOfStudents--;\n        cout << noOfStudents << endl;\n    }\n    static int number() { return noOfStudents; }\n};\nint Student::noOfStudents = 0;\nvoid fn() {\n    Student s1;\n    Student s2;\n    cout << Student::number() << endl; // fn 内\n}\nint main() {\n    fn();\n    cout << Student::number() << endl; // 回到 main\n}",
  "steps": [
    [
      19,
      "共享人数从 0 开始",
      "第 5 行在类内声明，本行在类外定义并初始化。所有 Student 对象使用同一个计数器。"
    ],
    [
      26,
      "进入 fn",
      "main 调用 fn。fn 不接收参数，进入函数时没有额外的 Student 对象。"
    ],
    [
      21,
      "构造 s1",
      "进入 Student()。课件代码的 Create 首字母大写，按代码原样输出第一行 Create one student。"
    ],
    [
      9,
      "人数 0 → 1",
      "s1 构造时先自增，随后第 10 行输出 1。"
    ],
    [
      22,
      "构造 s2",
      "再次执行第 8～10 行。输出 Create one student，再输出 2。s2 读取的是同一份计数器，增加前的值为 1。"
    ],
    [
      23,
      "第一次查询得 2",
      "Student::number() 返回两个对象共享的值。fn 的下一行是右花括号，两个局部对象即将离开作用域。"
    ],
    [
      12,
      "先析构 s2",
      "同一作用域的局部对象按构造的反序析构。这里输出 destruct one student。"
    ],
    [
      14,
      "人数 2 → 1",
      "s2 的析构函数执行减一，接着第 15 行输出 1。此时 s1 仍然存在。"
    ],
    [
      14,
      "再析构 s1",
      "s1 也先输出 destruct one student，然后把人数从 1 减到 0，接着输出 0。"
    ],
    [
      27,
      "第二次查询得 0",
      "即使没有存活的 Student 对象，仍可用类名调用 number()。最后输出 0。十行输出中只看数字，依次为 1、2、2、1、0、0。"
    ]
  ]
},
{
  "lesson": 16,
  "title": "共享链首与中间结点删除",
  "source": "第四章 · 第 10～12 页 · 姓名借用字符串字面量，增加删除后复查",
  "code": "#include <iostream>\n#include <cstring>\nusing namespace std;\nclass Student {\n    static Student* pFirst;\n    Student* pNext;\n    const char* name;\npublic:\n    Student(const char* n) {\n        name = n;\n        pNext = pFirst;\n        pFirst = this;\n    }\n    static Student* findname(const char* n) {\n        for (Student* pS = pFirst; pS; pS = pS->pNext)\n            if (strcmp(pS->name, n) == 0) return pS;\n        return nullptr;\n    }\n    ~Student() {\n        if (pFirst == this) { pFirst = pNext; return; }\n        for (Student* p = pFirst; p; p = p->pNext)\n            if (p->pNext == this) { p->pNext = pNext; return; }\n    }\n};\nStudent* Student::pFirst = nullptr;\nint main() {\n    Student s1(\"Randy\");\n    Student* s2 = new Student(\"Jenny\");\n    Student s3(\"Kinsey\");\n    if (Student::findname(\"Jenny\")) cout << \"ok.\\n\";\n    delete s2;\n    if (!Student::findname(\"Jenny\")) cout << \"no find.\\n\";\n}",
  "steps": [
    [
      25,
      "链表初始为空",
      "全班只有一个表头 pFirst，每个对象分别保存自己的 pNext。这里用 nullptr 表示课件中的空指针 0。"
    ],
    [
      27,
      "建立 Randy",
      "构造函数先让 pNext 指向原链首，再把当前对象地址写入 pFirst。现在链上只有 Randy。"
    ],
    [
      28,
      "建立 Jenny",
      "s2 保存堆上对象的地址。插入时保留旧表头，链变为 Jenny → Randy。"
    ],
    [
      29,
      "建立 Kinsey",
      "构造函数中的 this 此时指向 s3。新的链是 Kinsey → Jenny → Randy。"
    ],
    [
      15,
      "从共享链首开始查找",
      "静态函数 findname 没有 this。它用局部指针 pS 显式指定当前要检查的对象，先看 Kinsey。"
    ],
    [
      16,
      "第一次比较失败",
      "strcmp 返回非零。执行第 15 行的 pS = pS->pNext，走到 Jenny。共享表头没有移动。"
    ],
    [
      16,
      "第二次比较成功",
      "名字相同，strcmp 返回 0。函数返回 Jenny 的地址，非空指针使第 30 行的条件成立。"
    ],
    [
      30,
      "输出 ok.",
      "这是课件原查找的结果。本例接着主动删除链中的 Jenny，检验析构函数是否正确接好前后结点。"
    ],
    [
      31,
      "析构 Jenny",
      "这里的 this 是 Jenny 的地址。链首是 Kinsey，第 20 行条件不成立，转去找前驱。"
    ],
    [
      22,
      "绕过中间结点",
      "p 指向 Kinsey，p->pNext 指向 Jenny。把它改为 Jenny 的后继 Randy。链变为 Kinsey → Randy。"
    ],
    [
      17,
      "第二次查找失败",
      "第 32 行重新调用 findname。Kinsey 和 Randy 都不匹配，pS 最后为空，返回 nullptr。"
    ],
    [
      32,
      "输出 no find.",
      "对空指针取逻辑非，结果为真。两行输出依次是 ok. 和 no find.，删除后没有再使用 s2。"
    ],
    [
      20,
      "退出 main，连续删除链首",
      "先析构 s3，pFirst 从 Kinsey 移到 Randy。再析构 s1，pFirst 变为空。两个析构函数都走这一分支。"
    ]
  ]
},
{
  "lesson": 16,
  "title": "this 与显式传入的对象",
  "source": "第四章 · 第 8～9、13～15 页 · 给 Sc 补上成员值与输出，演示访问方式",
  "code": "#include <iostream>\nusing namespace std;\nclass Sc {\n    int a;\npublic:\n    void nsfn(int a) {\n        this->a = a;\n    }\n    static int sfn(const Sc& obj) {\n        return obj.a;\n    }\n};\nint main() {\n    Sc x, y;\n    x.nsfn(3);\n    y.nsfn(8);\n    cout << Sc::sfn(x) << \" \";\n    cout << x.sfn(y);\n}",
  "steps": [
    [
      14,
      "两个对象各有一份 a",
      "两个 int 成员此时尚未赋值，程序先调用 nsfn 写入，再读取它们。"
    ],
    [
      15,
      "调用对象是 x",
      "nsfn 是非静态成员函数。本次调用中 this 指向 x，形参 a 的值为 3。"
    ],
    [
      7,
      "给 x 的成员赋值",
      "左边的 this->a 表示 x.a，右边的 a 是同名形参。赋值后 x.a 等于 3。"
    ],
    [
      16,
      "调用对象换成 y",
      "再次执行第 7 行，this 改为指向 y，给 y.a 写入 8。x.a 仍是 3。"
    ],
    [
      17,
      "第一次调用 sfn",
      "用类名调用，形参 obj 引用 x。静态函数没有 this，但能通过 obj 读取对象成员。"
    ],
    [
      10,
      "返回 3",
      "本行返回 x 的 a。main 先输出 3 和一个空格。若省略 obj. 直接写 return a，则缺少对象。"
    ],
    [
      18,
      "最终输出 3 8",
      "这里用 x 调用同一个静态函数，传入的实参却是 y。这次 obj 指代 y，返回 8。"
    ]
  ]
},
{
  "lesson": 17,
  "title": "Elem 的下标和引用返回",
  "source": "第四章 · 第 17～19 页 · 用原矩阵的前两行追踪元素更新，简化为定长数组",
  "code": "#include <iostream>\n#include <cstdlib>\nusing namespace std;\nclass Matrix {\n    int szl = 2, szr = 3;\n    int m[6] = {1, 2, 3, 0, 1, 2};\npublic:\n    int& Elem(int i, int j) {\n        if (i < 0 || i >= szl || j < 0 || j >= szr)\n            exit(1);\n        return m[i * szr + j];\n    }\n};\nint main() {\n    Matrix ma;\n    int& x = ma.Elem(1, 2);\n    x += ma.Elem(0, 1);\n    cout << ma.Elem(1, 2) << \" \" << ma.Elem(0, 1);\n}",
  "steps": [
    [
      15,
      "按行存入六个数",
      "第 0 行占下标 0、1、2，第 1 行占下标 3、4、5。矩阵有两行三列。"
    ],
    [
      16,
      "找第 1 行第 2 列",
      "下标从 0 开始。Elem 接收 i=1、j=2，要找的是第二行最后一个数。"
    ],
    [
      9,
      "先检查边界",
      "行号小于 2，列号小于 3，两者都非负，因此不执行 exit(1)。"
    ],
    [
      11,
      "位置是 1×3+2=5",
      "一整行跨过 3 个数，故乘的是列数 szr。返回类型为 int&，x 和 m[5] 指代同一个元素，初值为 2。"
    ],
    [
      17,
      "给原元素加 2",
      "Elem(0,1) 引用下标 1 的元素，值是 2。x 加上它，m[5] 随之变成 4，m[1] 不变。"
    ],
    [
      18,
      "输出 4 2",
      "再次经 Elem 读取这两个位置。若把第 16 行的 int& x 改成 int x，就只改动副本，输出会变成 2 2。"
    ]
  ]
},
{
  "lesson": 17,
  "title": "双类友元 Multiply",
  "source": "第四章 · 第 16～21 页 · 第 20 页改写示例，按第 19 页数据固定维度，以私有定长数组简化存储",
  "code": "#include <iostream>\nusing namespace std;\nclass Matrix;\nclass Vector {\n    int v[4];\n    int sz;\n    friend Vector Multiply(Matrix& m, Vector& v);\npublic:\n    Vector(int n) : v{2, 1, 0, 0}, sz(n) {}\n    void Display() {\n        for (int i = 0; i < sz; ++i)\n            cout << v[i] << (i + 1 == sz ? '\\n' : ' ');\n    }\n};\nclass Matrix {\n    int a[4][3] = {{1,2,3}, {0,1,2}, {1,1,3}, {1,2,1}};\n    friend Vector Multiply(Matrix& m, Vector& v);\n};\nVector Multiply(Matrix& m, Vector& v) {\n    Vector r(4);\n    for (int i = 0; i < 4; ++i) {\n        r.v[i] = 0;\n        for (int j = 0; j < 3; ++j)\n            r.v[i] += m.a[i][j] * v.v[j];\n    }\n    return r;\n}\nint main() {\n    Matrix ma;\n    Vector ve(3);\n    Vector va = Multiply(ma, ve);\n    va.Display();\n}",
  "steps": [
    [
      3,
      "先声明 Matrix 类名",
      "定义 Vector 时需要在友元函数原型中写 Matrix&。这里提前说明 Matrix 是类名，完整定义稍后给出。"
    ],
    [
      5,
      "分清两个 v",
      "第 7 行与第 17 行把同一个函数声明为两个类的友元。v.v[j] 中第一个 v 是向量形参，第二个 v 是该对象的私有数组。"
    ],
    [
      30,
      "建立矩阵与向量",
      "ma 含 4 行 3 列。ve 的有效长度是 3，参与计算的分量为 2、1、0。第四个存储位置是为结果向量预留的。"
    ],
    [
      31,
      "调用普通函数",
      "两个类都授权给 Multiply。它能直接读矩阵与向量的私有数据，调用时写 Multiply(ma, ve)。"
    ],
    [
      20,
      "结果有 4 个分量",
      "每一行产生一个点积。这里维度已经固定，通用写法还要先判断矩阵列数和向量长度是否相等。"
    ],
    [
      22,
      "每一行都从 0 开始",
      "本例的构造函数给数组设置了初值，累加前必须把当前分量清零。清零语句放在外层循环内、内层循环前。"
    ],
    [
      24,
      "第 0 行得到 4",
      "三个乘积依次是 1×2、2×1、3×0。r.v[0] 从 0 变为 2、4、4。"
    ],
    [
      24,
      "第 1 行得到 1",
      "i=1。当前行是 0、1、2，点积为 0×2+1×1+2×0=1。"
    ],
    [
      24,
      "第 2 行得到 3",
      "i=2。当前行是 1、1、3，点积为 1×2+1×1+3×0=3。"
    ],
    [
      24,
      "第 3 行得到 4",
      "i=3。当前行是 1、2、1，点积为 1×2+2×1+1×0=4。向量的最后一个分量为 0，所以每行第三个数都不影响结果。"
    ],
    [
      26,
      "返回结果向量",
      "r 的四个元素都已算好。主函数用返回值初始化 va。"
    ],
    [
      32,
      "输出 4 1 3 4",
      "依次输出四行的点积，分量间用一个空格隔开。"
    ]
  ]
},
{
  "lesson": 18,
  "title": "只授权给 assignGrade",
  "source": "第四章 · 第 22～23 页 · 统一课件中的单复数拼写，补全分号与输出",
  "code": "#include <iostream>\nusing namespace std;\nclass Student;\nclass Teacher {\npublic:\n    void assignGrade(Student& s);\nprotected:\n    Student* pList[100]{};\n};\nclass Student {\n    friend void Teacher::assignGrade(Student& s);\nprotected:\n    float gpa = 0;\npublic:\n    float grade() { return gpa; }\n};\nvoid Teacher::assignGrade(Student& s) {\n    s.gpa = 4.0;\n}\nint main() {\n    Teacher t;\n    Student s;\n    cout << s.grade() << \" \";\n    t.assignGrade(s);\n    cout << s.grade();\n}",
  "steps": [
    [
      3,
      "先让编译器认识 Student",
      "Teacher 的声明要先用到 Student 的引用和指针，前向声明在这里就够用。按第 23 页将函数名统一为 assignGrade，类名统一为 Student。"
    ],
    [
      6,
      "先声明具体成员函数",
      "Teacher 声明 assignGrade(Student&)，此时还看不到 Student 的完整定义，暂时不在函数体中操作 s.gpa。"
    ],
    [
      11,
      "按完整函数名授权",
      "Student 只把 Teacher::assignGrade(Student&) 声明为友元。Teacher 其他成员函数不会因此自动获得访问权。"
    ],
    [
      17,
      "类外定义函数",
      "此处 Student 的定义已经完整，函数体可以识别 gpa。定义仍带 Teacher::，不再写 friend。"
    ],
    [
      22,
      "建立学生对象",
      "进入 main 后先创建教师，再创建学生。s 的 gpa 以 0 初始化。"
    ],
    [
      23,
      "先输出 0",
      "main 通过公开的 grade() 读取成绩。它没有权力直接读取 s.gpa。"
    ],
    [
      24,
      "以引用传入 s",
      "函数是 Teacher 的成员，由 t 调用。形参是原学生对象的别名。"
    ],
    [
      18,
      "修改原对象",
      "函数体通过友元权限写入受保护的 gpa。返回 main 后，修改仍保留。"
    ],
    [
      25,
      "最终输出 0 4",
      "默认的流格式把 4.0 显示为 4。若只在函数中修改学生的按值副本，原对象的成绩不会变。"
    ]
  ]
},
{
  "lesson": 18,
  "title": "授权整个 Teacher 类",
  "source": "第四章 · 第 24 页 · 由友类概念改编，用两个成员函数核对权限",
  "code": "#include <iostream>\nusing namespace std;\nclass Student {\n    friend class Teacher;\n    float gpa = 2.5;\n};\nclass Teacher {\npublic:\n    void assignGrade(Student& s) {\n        s.gpa = 4.0;\n    }\n    float readGrade(const Student& s) {\n        return s.gpa;\n    }\n};\nint main() {\n    Student s;\n    Teacher t;\n    cout << t.readGrade(s) << \" \";\n    t.assignGrade(s);\n    cout << t.readGrade(s);\n}",
  "steps": [
    [
      4,
      "找出授权方向",
      "授权语句写在 Student 内，获得访问权限的是 Teacher。这里授权覆盖 Teacher 的所有成员函数。"
    ],
    [
      17,
      "初始成绩为 2.5",
      "gpa 在 class 的默认私有区内。main 无法写 cout << s.gpa，于是通过教师对象读成绩。"
    ],
    [
      19,
      "第一次读成绩",
      "readGrade 可以读取私有成员。它接收常量引用，不能通过这份引用改写成绩。"
    ],
    [
      13,
      "先返回 2.5",
      "main 输出 2.5 和一个空格。若只授权给 assignGrade，readGrade 内的直接读取就不能通过编译。"
    ],
    [
      20,
      "换另一个成员函数",
      "assignGrade 也能访问 gpa，这回按非常量引用接收学生。"
    ],
    [
      10,
      "把成绩写成 4",
      "同一个学生对象的成绩由 2.5 变为 4。"
    ],
    [
      21,
      "最终输出 2.5 4",
      "这一次 readGrade 返回 4。若只希望教师的一项操作能接触学生成绩，应考虑上一例的单个成员函数授权。"
    ]
  ]
}
);
