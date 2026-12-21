// 第四章课堂程序。固定部分由起始代码与参考解共用，补写处按出现顺序给出。
(() => {
  const cpp = String.raw;
  function add(meta, starter, answers) {
    let index = 0;
    const solution = starter.replace(/^( *)\/\/ TODO .+$/gm, (_, indent) =>
      answers[index++].split('\n').map(line => indent + line).join('\n'));
    if (index !== answers.length) throw Error(meta.id + ' 代码填空数量不一致');
    window.tasks.push({ ...meta, starter: starter + '\n', solution: solution + '\n' });
  }

  add({
    id:'c401', lesson:15, title:'Student 还剩几个对象？',
    source:'第四章 3～5 页 · 对象计数例程改编',
    question:'按课件编写 Student 类。输入一个整数 n（0～10）。fn 中创建 n 个学生，每次构造先输出 Create one student，再输出增加后的在场人数。接着输出一次 Student::number()，然后销毁全部学生，每次析构先输出 destruct one student，再输出减少后的人数。回到 main 再输出一次人数。每项独占一行。n=2 对应课件的两个对象，Create 按课件源代码首字母大写。',
    tests:[
      ['2','Create one student\n1\nCreate one student\n2\n2\ndestruct one student\n1\ndestruct one student\n0\n0'],
      ['0','0\n0'],
      ['1','Create one student\n1\n1\ndestruct one student\n0\n0'],
      ['3','Create one student\n1\nCreate one student\n2\nCreate one student\n3\n3\ndestruct one student\n2\ndestruct one student\n1\ndestruct one student\n0\n0']
    ],
    exact:true,
    hint:'在类中声明 static int noOfStudents，在类外定义一次。输出计数前先改变计数。注意 n=0 时两次查询依然执行。',
    analysis:'n=2 时，构造使计数从 0 变成 1、2。fn 查询时这两个对象仍在，故再次输出 2。delete[] 逆序析构两个元素，计数依次为 1、0。main 返回前即使没有对象，仍可用类名查询到 0。原例用 s1、s2 两个局部变量，这里用动态数组支持任意 n。'
  },cpp`#include <iostream>
using namespace std;
class Student {
public:
    Student() {
        cout << "Create one student\n";
        // TODO 增加并输出共享人数
    }
    ~Student() {
        cout << "destruct one student\n";
        // TODO 减少并输出共享人数
    }
    // TODO 定义可用类名调用的 number 函数
protected:
    // TODO 声明静态数据成员
};
// TODO 在类外定义它并初始化为 0

void fn(int n) {
    Student* group = new Student[n];
    cout << Student::number() << '\n';
    // TODO 释放整个数组
}
int main() {
    int n;
    cin >> n;
    fn(n);
    cout << Student::number() << '\n';
}`,[
    cpp`cout << ++noOfStudents << '\n';`,cpp`cout << --noOfStudents << '\n';`,
    'static int number() { return noOfStudents; }','static int noOfStudents;',
    'int Student::noOfStudents = 0;','delete[] group;'
  ]);

  add({
    id:'c402', lesson:15, title:'用静态成员标记文件的占用者',
    source:'第四章 6 页 · 文件使用标志情境改编',
    question:'两名写入者编号 1 和 2，共用一个文件。用静态成员 owner 模拟文件占用状态，初值 0 表示空闲。输入操作数 n（1～100），随后 n 行，每行是操作符和编号。+ i 表示 i 申请占用，仅当空闲时成功。- i 表示 i 请求释放，仅当 i 是当前占用者时成功。失败时保持原状。每次操作后输出 owner 的值，独占一行。无需实际打开文件。',
    tests:[
      ['6\n+ 1\n+ 2\n- 2\n- 1\n+ 2\n- 2','1\n1\n1\n0\n2\n0'],
      ['3\n- 1\n- 2\n+ 2','0\n0\n2'],
      ['5\n+ 2\n+ 2\n- 2\n+ 1\n+ 2','2\n2\n0\n1\n1'],
      ['1\n+ 1','1']
    ],
    hint:'编号 id 属于各自对象，owner 对所有对象只有一份。占用前查 owner==0，释放前查 owner==id。',
    analysis:'首例中 1 占用后，2 的申请和释放都不生效，所以前三次结果均为 1。若把 owner 写成普通成员，两个对象会各管一份状态。这里按顺序模拟课件的共享标志，没有并发读写。'
  },cpp`#include <iostream>
using namespace std;
class Writer {
    int id;
    // TODO 声明共享的 owner
public:
    Writer(int i) : id(i) {}
    void apply(char op) {
        // TODO 按操作和当前占用状态处理
    }
    static int current() { return owner; }
};
// TODO 定义 owner 并设为空闲
int main() {
    Writer w[2] = {Writer(1), Writer(2)};
    int n, i;
    char op;
    cin >> n;
    while (n--) {
        cin >> op >> i;
        w[i - 1].apply(op);
        cout << Writer::current() << '\n';
    }
}`,[
    'static int owner;',
    cpp`if (op == '+' && owner == 0) owner = id;
if (op == '-' && owner == id) owner = 0;`,'int Writer::owner = 0;'
  ]);

  add({
    id:'c403', lesson:16, title:'修正静态函数 sName 的访问错误',
    source:'第四章 7～10、13～15 页 · 课件错误示例改写',
    question:'课件的静态函数 sName() 中直接 return name 会报错。保留静态函数，将指定学生以常引用传入并返回其姓名。输入两个不带空格的英文名（各 1～39 个字符）。第一行用 Student::sName(b) 输出第二人姓名，第二行用 b.sName(a) 输出第一人姓名。请在构造函数中用 this 区分同名形参和成员。',
    tests:[['Randy Jenny','Jenny\nRandy'],['A B','B\nA'],['Li Li','Li\nLi'],['Kinsey Randy','Randy\nKinsey']],
    hint:'this->name 指当前对象的数组，形参 name 指向输入。静态函数里没有 this，返回 s.name 即可，不要返回局部数组。',
    analysis:'构造函数有 this，能将字符串拷入当前对象。静态函数即使用 b.sName(a) 调用，也没有隐含的 b 指针，它所读取的对象由实参 a 决定。通过 const Student& 获得的姓名应按 const char* 返回。'
  },cpp`#include <iostream>
#include <cstring>
using namespace std;
class Student {
    char name[40];
public:
    Student(const char* name) {
        // TODO 将形参所指字符串复制到当前对象的成员中
    }
    static const char* sName(const Student& s) {
        // TODO 使用显式对象访问非静态成员
    }
};
int main() {
    char x[40], y[40];
    cin >> x >> y;
    Student a(x), b(y);
    cout << Student::sName(b) << '\n';
    cout << b.sName(a) << '\n';
}`,[
    'strcpy(this->name, name);','return s.name;'
  ]);

  add({
    id:'c404', lesson:16, title:'Student 链表的插入、摘除和查找',
    source:'第四章 10～12 页 · findname 例程改编',
    question:'输入学生人数 n 和操作数 q（均为 1～50），再输入 n 个英文名（各 1～39 个字母，允许重名）。按输入顺序创建学生，编号从 1 开始，每次构造都把自己插入链首。随后 q 次操作中，? name 用 Student::findname 从链首查找仍在链中的学生，找到输出 ok.，否则输出 no find.，每次查询独占一行。- i 销毁编号 i 的对象，不输出，编号保证仍有效。请在析构函数内摘除结点。首个样例复现课件查找 Jenny 的情形。',
    tests:[
      ['3 1\nRandy Jenny Kinsey\n? Jenny','ok.'],
      ['3 8\nRandy Jenny Kinsey\n- 2\n? Jenny\n? Randy\n- 3\n? Randy\n? Kinsey\n- 1\n? Randy','no find.\nok.\nok.\nno find.\nno find.'],
      ['3 6\nLi Wu Li\n- 3\n? Li\n- 1\n? Li\n? Wu\n? wu','ok.\nno find.\nok.\nno find.'],
      ['1 3\nAnn\n? Ann\n- 1\n? Ann','ok.\nno find.']
    ],
    exact:true,
    hint:'构造时先让 pNext 保存旧表头，再更新 pFirst。析构时先判断自己是否是表头，否则找 pS->pNext == this 的前驱。strcmp 返回 0 才是同名。',
    analysis:'依次创建 Randy、Jenny、Kinsey，链表是 Kinsey → Jenny → Randy。删除中间的 Jenny 时应把 Kinsey.pNext 接到 Randy。静态函数从共享的 pFirst 出发，用 pS->name 访问每个对象。重名时靠对象地址摘链，按姓名删除会误删。'
  },cpp`#include <iostream>
#include <cstring>
using namespace std;
class Student {
public:
    Student(const char* pName);
    ~Student();
    static Student* findname(const char* pName);
protected:
    static Student* pFirst;
    Student* pNext;
    char name[40];
};
// TODO 定义并初始化表头
Student::Student(const char* pName) {
    strncpy(name, pName, sizeof(name));
    name[sizeof(name) - 1] = '\0';
    // TODO 将自身插入链首
}
Student::~Student() {
    // TODO 分别处理删除表头和非表头
}
Student* Student::findname(const char* pName) {
    // TODO 遍历并返回匹配对象的地址
    return nullptr;
}
int main() {
    int n, q;
    Student* slots[51]{};
    char key[40], op;
    cin >> n >> q;
    for (int i = 1; i <= n; ++i) {
        cin >> key;
        slots[i] = new Student(key);
    }
    while (q--) {
        cin >> op;
        if (op == '?') {
            cin >> key;
            cout << (Student::findname(key) ? "ok." : "no find.") << '\n';
        } else {
            int i;
            cin >> i;
            delete slots[i];
            slots[i] = nullptr;
        }
    }
    for (int i = 1; i <= n; ++i) delete slots[i];
}`,[
    'Student* Student::pFirst = nullptr;',
    cpp`pNext = pFirst;
pFirst = this;`,
    cpp`if (pFirst == this) {
    pFirst = pNext;
    return;
}
for (Student* pS = pFirst; pS; pS = pS->pNext) {
    if (pS->pNext == this) {
        pS->pNext = pNext;
        return;
    }
}`,
    cpp`for (Student* pS = pFirst; pS; pS = pS->pNext)
    if (strcmp(pS->name, pName) == 0) return pS;`
  ]);

  add({
    id:'c405', lesson:17, title:'用 Elem 引用读写矩阵并提取一行',
    source:'第四章 17～19 页 · Vector 与 Matrix 接口练习',
    question:'输入行数 L、列数 R（1～20），按行输入 L×R 个整数（绝对值不超过 100），最后输入要提取的行下标 k（从 0 开始）。用一维动态数组存放矩阵，补全返回 int& 的 Elem，令输入可以直接写入元素。将第 k 行存入 Vector 并输出，元素间以空格隔开。k 越界时只输出 Matrix index out of range.。本题沿用课件的报错文字，改为在 main 判断行号并输出。',
    tests:[
      ['4 3\n1 2 3\n0 1 2\n1 1 3\n1 2 1\n1','0 1 2'],
      ['2 4\n2 -7 0 8\n1 2 3 4\n0','2 -7 0 8'],
      ['3 1\n6\n2\n-4\n2','-4'],
      ['1 2\n5 4\n1','Matrix index out of range.'],
      ['1 1\n8\n-1','Matrix index out of range.']
    ],
    hint:'第 i 行前有 i 行，每行 szr 个数。返回数组元素的引用，才能写 cin >> ma.Elem(i,j)。',
    analysis:'偏移为 i*szr+j。第一组的下标 1 对应第二行，偏移为 3、4、5。写成 i*szl+j 在非方阵上会出错。只有通过下标检查后才访问元素。'
  },cpp`#include <iostream>
using namespace std;
class Vector {
    int* v;
    int sz;
public:
    Vector(int s) : v(new int[s]), sz(s) {}
    ~Vector() { delete[] v; }
    int& Elem(int i) {
        // TODO 返回第 i 个元素的引用
    }
    void Display() {
        for (int i = 0; i < sz; ++i) cout << v[i] << ' ';
        cout << '\n';
    }
};
class Matrix {
    int* m;
    int szl, szr;
public:
    Matrix(int l, int r) : m(new int[l*r]), szl(l), szr(r) {}
    ~Matrix() { delete[] m; }
    int SizeL() { return szl; }
    int SizeR() { return szr; }
    int& Elem(int i, int j) {
        // TODO 将二维下标换成一维下标并返回引用
    }
};
int main() {
    int L, R, k;
    cin >> L >> R;
    Matrix ma(L, R);
    for (int i = 0; i < L; ++i)
        for (int j = 0; j < R; ++j) cin >> ma.Elem(i,j);
    cin >> k;
    // TODO 先检查行号，越界则输出提示并结束
    Vector row(ma.SizeR());
    // TODO 通过公开接口把第 k 行复制给 row
    row.Display();
}`,[
    'return v[i];','return m[i*szr+j];',
    cpp`if (k < 0 || k >= ma.SizeL()) {
    cout << "Matrix index out of range.\n";
    return 0;
}`,
    cpp`for (int j = 0; j < ma.SizeR(); ++j)
    row.Elem(j) = ma.Elem(k,j);`
  ]);

  add({
    id:'c406', lesson:17, title:'把 Multiply 改为两个类的友元',
    source:'第四章 16～21 页 · 第 20 页课堂编程题',
    question:'按课件要求，把普通函数 Vector Multiply(Matrix& m, Vector& v) 同时声明为 Matrix 和 Vector 的友元。在函数内直接访问两个类的保护成员，不经 Elem 或 Size 接口计算。首个样例沿用课件数据。为便于判题，输入改为行数 L、列数 R，随后按行输入 L×R 个矩阵元素，再输入向量长度 N 和 N 个元素。各维度 1～20，元素均为绝对值不超过 100 的整数。输出乘积向量，元素以空格隔开。维数不匹配时输出 bad multiply Matrix with Vector.。请对照参考代码检查两处友元声明。',
    tests:[
      ['4 3\n1 2 3\n0 1 2\n1 1 3\n1 2 1\n3\n2 1 0','4 1 3 4'],
      ['2 3\n-1 2 1\n0 3 -4\n3\n2 -1 3','-1 -15'],
      ['3 1\n-1\n0\n3\n1\n5','-5 0 15'],
      ['1 1\n-3\n1\n-4','12'],
      ['2 3\n1 2 3\n4 5 6\n2\n1 2','bad multiply Matrix with Vector.']
    ],
    hint:'先声明 Matrix 类名，再在两个类中声明签名完全相同的 friend 函数。m.m 表示形参 m 的数组指针，v.v 表示形参 v 的数组指针。每一行累加前记得清零。',
    analysis:'先检验 m.szr == v.sz，结果长度是 m.szl。原程序的 r.Elem(i) += m.Elem(i,j)*v.Elem(j) 可改为 r.v[i] += m.m[i*m.szr+j]*v.v[j]。课件样例的四个行点积依次为 1×2+2×1+3×0=4、1、3、4。Multiply 按引用接收输入，按值返回结果。Vector 提供深拷贝以便复制时各自管理数组。网站用空向量通知 main 维数不匹配，替代课件的 cerr 和 exit。'
  },cpp`#include <iostream>
using namespace std;
class Matrix;
class Vector {
public:
    Vector(int s) : v(new int[s]), sz(s) {}
    Vector(const Vector& other) : Vector(other.sz) {
        for (int i = 0; i < sz; ++i) v[i] = other.v[i];
    }
    ~Vector() { delete[] v; }
    int Size() { return sz; }
    int& Elem(int i) { return v[i]; }
    void Display() {
        for (int i = 0; i < sz; ++i) cout << v[i] << ' ';
        cout << '\n';
    }
    // TODO 在 Vector 内声明友元
protected:
    int* v;
    int sz;
};
class Matrix {
public:
    Matrix(int l, int r) : m(new int[l*r]), szl(l), szr(r) {}
    ~Matrix() { delete[] m; }
    int& Elem(int i, int j) { return m[i*szr+j]; }
    // TODO 在 Matrix 内声明同一个友元
protected:
    int* m;
    int szl, szr;
};
Vector Multiply(Matrix& m, Vector& v) {
    // TODO 列数不等于向量长度时返回 Vector(0)
    // TODO 创建结果向量，直接通过成员数组做乘法并返回
}
int main() {
    int L, R, N;
    cin >> L >> R;
    Matrix ma(L, R);
    for (int i = 0; i < L; ++i)
        for (int j = 0; j < R; ++j) cin >> ma.Elem(i,j);
    cin >> N;
    Vector ve(N);
    for (int i = 0; i < N; ++i) cin >> ve.Elem(i);
    Vector va = Multiply(ma, ve);
    if (va.Size() == 0) cout << "bad multiply Matrix with Vector.\n";
    else va.Display();
}`,[
    'friend Vector Multiply(Matrix& m, Vector& v);',
    'friend Vector Multiply(Matrix& m, Vector& v);',
    'if (m.szr != v.sz) return Vector(0);',
    cpp`Vector r(m.szl);
for (int i = 0; i < m.szl; ++i) {
    r.v[i] = 0;
    for (int j = 0; j < m.szr; ++j)
        r.v[i] += m.m[i*m.szr+j] * v.v[j];
}
return r;`
  ]);

  add({
    id:'c407', lesson:18, title:'只授权 Teacher::assignGrade 修改成绩',
    source:'第四章 22～23 页 · 单个成员函数作友元',
    question:'按课件写两个类的交叉声明。Student 的 gpa 为保护成员，只将 Teacher::assignGrade(Student& s) 声明为友元，令它把指定学生的 gpa 改为 4.0。输入学生人数 n（1～100）、n 个 GPA（0～4，至多一位小数），最后输入学生编号 k（1～n）。按输入顺序输出修改后的所有 GPA，空格隔开，固定一位小数。第 22 页和第 23 页的函数名、参数类型拼写不一致，本题统一采用第 23 页的 assignGrade 和 Student。',
    tests:[
      ['3\n2.3 3.1 3.8\n2','2.3 4.0 3.8'],
      ['1\n0\n1','4.0'],
      ['4\n1 2.6 3.4 0.5\n4','1.0 2.6 3.4 4.0'],
      ['2\n3.9 1\n1','4.0 1.0']
    ],
    exact:true,
    hint:'先写 class Student;，再声明 Teacher 及其成员函数。Student 内的 friend 声明必须带 Teacher::，函数定义要等到 Student 定义完整以后。',
    analysis:'前向声明使 Teacher 可以使用 Student* 和 Student&。授权在 Student 内完成，定义放在两个类之后。引用形参 s 代表原对象。若按值传递，函数即使改了副本，main 里的成绩也不会变。'
  },cpp`#include <iostream>
#include <iomanip>
using namespace std;
// TODO 前向声明 Student
class Teacher {
public:
    // TODO 声明 assignGrade
    void add(Student* s) { pList[noOfStudents++] = s; }
    void grade(int k) { assignGrade(*pList[k-1]); }
protected:
    int noOfStudents = 0;
    Student* pList[100];
};
class Student {
public:
    void read() { cin >> gpa; }
    float score() const { return gpa; }
    // TODO 只授权指定成员函数
protected:
    float gpa;
};
// TODO 在类外定义教师的成员函数

int main() {
    int n, k;
    cin >> n;
    Student students[100];
    Teacher t;
    for (int i = 0; i < n; ++i) {
        students[i].read();
        t.add(&students[i]);
    }
    cin >> k;
    t.grade(k);
    cout << fixed << setprecision(1);
    for (int i = 0; i < n; ++i) {
        if (i) cout << ' ';
        cout << students[i].score();
    }
    cout << '\n';
}`,[
    'class Student;','void assignGrade(Student& s);',
    'friend void Teacher::assignGrade(Student& s);',
    'void Teacher::assignGrade(Student& s) { s.gpa = 4.0; }'
  ]);

  add({
    id:'c408', lesson:18, title:'授权整个 Teacher 类更新并读取学分',
    source:'第四章 23～24 页 · 友类概念应用',
    question:'沿用课件的 semesterHours 与 gpa，编写友类 Teacher。Student 不提供公开的读写函数，以 friend class 授权 Teacher。第一行输入原学分与原平均绩点，第二行输入新增课程数 n（1～10），接下来 n 行各输入一门课的学分和绩点。原学分 0～100，每门课 1～10 学分，绩点 0～4 且至多一位小数。每加完一门课，用另一个教师成员函数输出当前总学分与按学分加权的平均绩点，空格隔开，固定两位小数。前面的计算不取整。加权规则是本练习补充的条件。',
    tests:[
      ['6 3.0\n2\n2 4.0\n2 2.0','8 3.25\n10 3.00'],
      ['0 0\n2\n3 4.0\n1 0','3 4.00\n4 3.00'],
      ['1 1\n3\n2 2\n1 3\n2 4','3 1.67\n4 2.00\n6 2.67'],
      ['10 2.4\n1\n10 3.0','20 2.70']
    ],
    exact:true,
    hint:'在 Student 中声明 friend class Teacher;。先用原学分乘原 GPA 还原原来的加权总分，再累加新课的加权分和学分。',
    analysis:'Teacher 的 addCourse 能写受保护的字段，display 也能读取它们，这正是授权整个类与只授权 assignGrade 的区别。首组先算 (6×3+2×4)/8=3.25，再算 (8×3.25+2×2)/10=3.00。只在输出时设置两位小数。若只需一个函数访问数据，优先考虑范围更小的授权。'
  },cpp`#include <iostream>
#include <iomanip>
using namespace std;
class Student {
    // TODO 声明友类
public:
    Student(int hours, double score) : semesterHours(hours), gpa(score) {}
protected:
    int semesterHours;
    double gpa;
};
class Teacher {
public:
    void addCourse(Student& s, int h, double score) {
        // TODO 先算加权总分，再更新学分和 gpa
    }
    void display(const Student& s) {
        // TODO 输出学分和平均绩点
    }
};
int main() {
    int h, n;
    double score;
    cin >> h >> score >> n;
    Student s(h, score);
    Teacher t;
    while (n--) {
        cin >> h >> score;
        t.addCourse(s, h, score);
        t.display(s);
    }
}`,[
    'friend class Teacher;',
    cpp`double total = s.semesterHours * s.gpa + h * score;
s.semesterHours += h;
s.gpa = total / s.semesterHours;`,
    cpp`cout << s.semesterHours << ' ' << fixed << setprecision(2) << s.gpa << '\n';`
  ]);
})();
