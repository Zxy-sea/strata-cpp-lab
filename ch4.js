'use strict';
/* 第四章按 PDF 页码索引。例程与练习分开保存，改动例程不计入成绩。 */
(()=>{
const units=[
  ['静态数据成员与对象计数','从 Student 的构造和析构，读出一份共享数据如何变化。'],
  ['静态成员函数与 this 指针','用 pFirst 追踪学生链表，判断访问成员时对象从哪里来。'],
  ['友元函数与矩阵乘法','从 Elem 接口写到双类授权，手算每一行与向量的点积。'],
  ['成员函数作友元与友类','通过教师修改成绩，比较只授权一个函数和授权整个类。']
];
const pages=[], demos=[];
const lessonOf=p=>p<=6?15:p<=15?16:p<=21?17:18;
function page(p,title,body,code=''){
    pages.push({lesson:lessonOf(p),page:p,title,body,code,source:'第四章 第 '+p+' 页'});
}
function demo(id,start,end,title,question,starter,expected,hint,analysis){
    const source='第四章 第 '+start+(end===start?'':'～'+end)+' 页 · C++17 整理版';
    demos.push({id,lesson:lessonOf(start),title,question,source,starter,solution:starter,tests:[['',expected]],hint,analysis,type:'课件例程',demo:true});
    for(const a of pages)if(start<=a.page&&a.page<=end)a.demo=id;
}
const head=`#include <iostream>
#include <cstring>
#include <cstdlib>
using namespace std;
`;
const student=String.raw`class Student {
public:
    Student(const char* pName = "no name") {
        cout << "Create one student\n";
        strcpy(name, pName);
        noOfStudents++;
        cout << noOfStudents << endl;
    }
    ~Student() {
        cout << "destruct one student\n";
        noOfStudents--;
        cout << noOfStudents << endl;
    }
    static int number() { return noOfStudents; }
protected:
    static int noOfStudents;
    char name[40];
};`;
const countFn=`int Student::noOfStudents = 0;
void fn() {
    Student s1;
    Student s2;
    cout << Student::number() << endl;
}
int main() {
    fn();
    cout << Student::number() << endl;
}`;
page(1,'本章学习目标','用 ~static~ 表示所有对象共享的类成员。能在类内声明、在类外定义静态数据成员，能解释静态函数为何无需当前对象。用 ~friend~ 给指定函数或类访问权限，并说明代价。');
page(2,'1.1　为什么要用静态成员','同一班学生人数需要一份共享数据。把人数设成各对象的普通成员会产生许多副本。全局变量虽然能共享，却很难把维护规则限制在类中。把计数放在类内并限制访问，可把修改集中在构造和析构中。');
page(3,'1.2　Student 类内声明','~name~ 随对象创建，~noOfStudents~ 由所有对象共享。每次进入这个构造函数加一，析构减一。课件写作 ~char*~，例程改成 ~const char*~ 以便接收字符串字面量。这里仅传已知短名字，复制不能超过字符数组容量。',student);
page(4,'课件标注　所有 Student 对象共享','将普通静态数据成员的定义放在类外，写类名与作用域符。多文件程序中只在一个实现文件定义一次。两条 ~Student::number()~ 分别输出 2 和 0。课件结果栏首字母写作 create，运行例程按第 3 页代码输出 Create。',countFn);
demo('count',3,4,'Student 的创建与销毁','先预测每次输出时仍存活的对象数。运行后试着给 s2 单独加一对花括号，使它在 fn 打印人数前析构。',head+student+'\n'+countFn,`Create one student
1
Create one student
2
2
destruct one student
1
destruct one student
0
0`,'普通局部对象在退出其作用域时按构造的逆序析构。','第一个 2 来自 s2 的构造函数，第二个 2 来自 fn。两个 0 分别来自 s1 析构和 main 的最后一次查询。');
page(5,'1.3　公共静态数据成员的三种写法','这里特意改成 public。~s1.noOfStudents~、~s2.noOfStudents~ 和 ~Student::noOfStudents~ 指向同一份数据。第 3 页是 protected，普通类外函数不能照搬此处的直接访问。课件里断开的变量名统一写成 noOfStudents。',`class Student {
public:
    Student() { ++noOfStudents; }
    static int noOfStudents;
};
int Student::noOfStudents = 0;
void fn(Student& s1, Student& s2) {
    cout << s1.noOfStudents;
    // 等价于 s2.noOfStudents 或 Student::noOfStudents
}`);
page(6,'三种用途　计数、标志与表头','① 用计数器表示当前活对象数。② 用共享标志表示某个文件正在使用或空闲。③ 用共享指针保存链表首结点或尾结点。第 10 页的 ~pFirst~ 就是第三种。共享标志本身不提供线程同步。',`static int noOfStudents;
static bool inUse;
static Student* pFirst;`);
const calls=`class Student {
public:
    static int number() { return noOfStudents; }
protected:
    char name[40];
    static int noOfStudents;
};
int Student::noOfStudents = 1;
int main() {
    Student s;
    cout << s.number() << endl;
    cout << Student::number() << endl;
}`;
page(7,'1.4　静态成员函数的定义与调用','类内的函数声明加 ~static~。函数体可写在类内，也可在类外使用 ~类名::~ 限定并省略 static。访问权限允许时，可以在没有对象的情况下调用。',`class Student {
public:
    static int number();
protected:
    static int noOfStudents;
};
int Student::number() { return noOfStudents; }`);
page(8,'两次查询，为什么都输出 1','本页另起一个例子，人数初值是 1，类中没有第 3 页的加一操作。~s.number()~ 与 ~Student::number()~ 访问同一函数，结果为两行 1。',calls);
demo('calls',8,8,'两种静态调用','先观察两行结果。试着删去 Student s 和 s.number() 那条语句，检查剩下的调用能否独立运行。',head+calls,'1\n1','重点看静态成员的定义与初值。','静态成员函数不要求传入当前对象。使用对象名调用并不会额外构造一个学生。');
page(9,'课件反例　sName 为什么会编译失败','下方保留课件故意写错的函数体。人数属于类，能直接读。~name~ 属于某一个对象，静态函数没有隐含的当前对象。即使写 ~s.sName()~ 也不能使函数体内自动获得 ~s~。可显式传入引用。',`// 类内反例
static char* sName() {
    cout << noOfStudents << endl;
    return name;                 // 错误，缺少对象
}
// 类内改法
static const char* sName(const Student& s) {
    return s.name;
}`);
const linkClass=`class Student {
public:
    Student(const char* pName);
    ~Student();
    static Student* findname(const char* pName);
protected:
    static Student* pFirst;
    Student* pNext;
    char name[40];
};
Student* Student::pFirst = 0;`;
const linkFns=String.raw`Student::Student(const char* pName) {
    strncpy(name, pName, sizeof(name));
    name[sizeof(name) - 1] = '\0';
    pNext = pFirst;
    pFirst = this;
}
Student::~Student() {
    if (pFirst == this) {
        pFirst = pNext;
        return;
    }
    for (Student* pS = pFirst; pS; pS = pS->pNext)
        if (pS->pNext == this) {
            pS->pNext = pNext;
            return;
        }
}`;
const findName=`Student* Student::findname(const char* pName) {
    for (Student* pS = pFirst; pS; pS = pS->pNext)
        if (strcmp(pS->name, pName) == 0)
            return pS;
    return (Student*)0;
}
int main() {
    Student s1("Randy");
    Student s2("Jenny");
    Student s3("Kinsey");
    Student* pS = Student::findname("Jenny");
    if (pS) cout << "ok." << endl;
    else cout << "no find." << endl;
}`;
page(10,'反问　静态函数能否访问非静态成员','能，条件是有明确的对象。所有学生共用一个 ~pFirst~，每位学生各有 ~pNext~ 和 ~name~。查找函数从共享的表头取得第一个对象的地址。',linkClass);
page(11,'头插与析构摘链','先把旧表头保存到新结点的 ~pNext~，再让 ~pFirst~ 指向新结点。顺序反了会使新结点指向自己。若删表头，表头后移。否则找到指向当前结点的前驱，把前驱的后继改为当前结点的后继。',linkFns);
page(12,'顺链查找 Jenny','按构造顺序头插，得到 Kinsey → Jenny → Randy。~strcmp~ 返回 0 才是匹配。查到返回该学生的地址，未查到返回空指针。课件依次检查前两个结点，输出 ~ok.~。',findName);
demo('find',10,12,'从静态表头查找对象','构造三个学生，再查找 Jenny。可以只修改最后的查询名，比较查找表头、表尾和不存在的名字时的行为。',head+[linkClass,linkFns,findName].join('\n'),'ok.','注意条件 pS，在空指针处停止。','访问名字的是 pS->name。对象由局部变量管理，findname 只是借用地址，不要对查找结果执行 delete。');
page(13,'根本区别　有没有 this','普通成员函数依赖当前对象。课件用一个隐含的对象指针来解释调用机制。它是帮助理解的模型，不能真的把名为 this 的参数写进形参表。',`class Sc {
public:
    void nsfn(int a);        // 有当前对象
    static void sfn(int a);  // 无 this
};
Sc obj;
obj.nsfn(3);
Sc::sfn(3);`);
page(14,'1.5　this 指向谁','在本课使用的非静态成员函数中，包括构造和析构，~this~ 的值是当前对象的地址。对 ~s.set(5)~ 来说，~this~ 指向 s。~*this~ 则表示当前对象本身。',`class Sc {
    int a;
public:
    void set(int a) { this->a = a; }
};`);
page(15,'this 的三个检查点','看函数是否为非静态成员，再判断 this 指向谁、类型是什么。一般的 Sc 成员函数中为 ~Sc*~，const 成员函数中为 ~const Sc*~。this 是非左值表达式，不能改写它本身。',`// Sc 的成员函数体内
Sc* p = this;         // 普通成员函数中合法
// this = p;          // 错误
// 静态成员函数中连 this 也不能使用`);


const vec=String.raw`class Vector {
public:
    Vector(int);
    ~Vector() { delete[] v; }
    Vector(const Vector&);
    int Size() { return sz; }
    void Display();
    int& Elem(int);
protected:
    int* v;
    int sz;
};
Vector::Vector(int s) {
    if (s < 0) { cerr << "bad Vector size.\n"; exit(1); }
    sz = s;
    v = new int[s];
}
int& Vector::Elem(int i) {
    if (i < 0 || sz <= i) {
        cerr << "Vector index out of range.\n"; exit(1);
    }
    return v[i];
}
Vector::Vector(const Vector& vec) {
    sz = vec.sz;
    v = new int[sz];
    memcpy(v, vec.v, sz * sizeof(int));
}
void Vector::Display() {
    for (int i = 0; i < sz; ++i) cout << v[i] << " ";
    cout << endl;
}`;
const mat=String.raw`class Matrix {
public:
    Matrix(int, int);
    Matrix(const Matrix&);
    ~Matrix() { delete[] m; }
    int SizeL() { return szl; }
    int SizeR() { return szr; }
    int& Elem(int, int);
protected:
    int* m;
    int szl;
    int szr;
};
Matrix::Matrix(int i, int j) {
    if (i <= 0 || j <= 0) {
        cerr << "bad Matrix size.\n"; exit(1);
    }
    szl = i;
    szr = j;
    m = new int[i * j];
}
Matrix::Matrix(const Matrix& mat) {
    szl = mat.szl;
    szr = mat.szr;
    m = new int[szl * szr];
    memcpy(m, mat.m, szl * szr * sizeof(int));
}
int& Matrix::Elem(int i, int j) {
    if (i < 0 || szl <= i || j < 0 || szr <= j) {
        cerr << "Matrix index out of range.\n"; exit(1);
    }
    return m[i * szr + j];
}`;
const multi=String.raw`Vector Multiply(Matrix& m, Vector& v) {
    if (m.SizeR() != v.Size()) {
        cerr << "bad multiply Matrix with Vector.\n"; exit(1);
    }
    Vector r(m.SizeL());
    for (int i = 0; i < m.SizeL(); ++i) {
        r.Elem(i) = 0;
        for (int j = 0; j < m.SizeR(); ++j)
            r.Elem(i) += m.Elem(i,j) * v.Elem(j);
    }
    return r;
}`;
const matrixMain=`int main() {
    Matrix ma(4,3);
    ma.Elem(0,0)=1; ma.Elem(0,1)=2; ma.Elem(0,2)=3;
    ma.Elem(1,0)=0; ma.Elem(1,1)=1; ma.Elem(1,2)=2;
    ma.Elem(2,0)=1; ma.Elem(2,1)=1; ma.Elem(2,2)=3;
    ma.Elem(3,0)=1; ma.Elem(3,1)=2; ma.Elem(3,2)=1;
    Vector ve(3);
    ve.Elem(0)=2; ve.Elem(1)=1; ve.Elem(2)=0;
    Vector va = Multiply(ma, ve);
    va.Display();
}`;
const declare='friend Vector Multiply(Matrix& m, Vector& v);';
const direct=String.raw`Vector Multiply(Matrix& m, Vector& v) {
    if (m.szr != v.sz) {
        cerr << "bad multiply Matrix with Vector.\n"; exit(1);
    }
    Vector r(m.szl);
    for (int i = 0; i < m.szl; ++i) {
        r.v[i] = 0;
        for (int j = 0; j < m.szr; ++j)
            r.v[i] += m.m[i * m.szr + j] * v.v[j];
    }
    return r;
}`;
page(16,'2.1　为什么要让普通函数参与运算','课件选取普通函数 Multiply，统一处理矩阵和向量。若仅通过公共接口，它可分别查询尺寸和取元素。若希望直接访问两个类的受保护数据，两个类都需要授权。同一普通函数可以同时成为多个类的友元。','Vector Multiply(Matrix& m, Vector& v);');
page(17,'Vector 的空间管理和引用返回','~v~ 指向元素区，~sz~ 是长度。~Elem~ 检查越界后返回元素的引用，因此能放在赋值号左边。拷贝构造先分配新空间再复制，析构配对使用 delete[]。以下把课件拷贝形参改为常引用，未演示对象间的拷贝赋值。',vec);
page(18,'Matrix 的行列与一维偏移','~szl~ 是行数，~szr~ 是列数。一行有 szr 个元素，跳过 i 行，再前进 j 个元素。4 行 3 列时，(2,1) 对应下标 7。课件中的矩阵两维必须为正，向量构造只拒绝负长度。',mat);
page(19,'通过 Elem 与 Size 计算矩阵乘向量','先检查列数与向量长度。第 i 行的累加器只在进入内层循环前清零一次。4×3 矩阵乘 3 维列向量，得到 4 个分量。课件提出要减少内层重复的接口访问。',multi+'\n'+matrixMain);
demo('elem',17,19,'矩阵乘向量 · 公共接口版','按课件第 19 页的原矩阵和向量，用 Elem、SizeL、SizeR、Size 完成乘法。先手算第 0 行，再运行。',head+[vec,mat,multi,matrixMain].join('\n'),'4 1 3 4','先写出第 i 行和向量的对应位置，逐个相乘后相加。','结果依次是 1×2+2×1+3×0、0×2+1×1+2×0、1×2+1×1+3×0、1×2+2×1+1×0。');
page(20,'2.2　课件练习　把 Multiply 改成友元','课件给出了下方的 friend 声明。改写时在两类中各放同一条声明。类外定义仍写普通函数，用 ~m.m~ 和 ~v.v~ 访问数据。下面的函数体是照要求补写的参考解。',declare+'\n// 上面的声明放入两个类。下面是类外定义。\n'+direct);
page(21,'friend 的位置、定义与调用','普通友元函数不属于授权类，没有该类的 this。friend 在 public、protected 或 private 区的授权效果相同。课件采用类内声明、类外定义，本章照此练习。C++17 也允许类内直接定义非成员友元，不能把课件写法理解成语言的唯一写法。课件还提到友元可方便运算符的使用。',`// 两个类中均声明
friend Vector Multiply(Matrix& m, Vector& v);
// 应用程序中
Vector va = Multiply(ma, ve);`);
const grant=s=>s.replace('public:', '    '+declare+'\npublic:');
demo('friend',20,21,'矩阵乘向量 · 双类友元版','按第 20 页的要求改写。对照接口版，检查谁给 Multiply 授权，谁负责检查尺寸。尝试暂时注释其中一个 friend 声明，看编译器指出哪一处访问失效。',head+'class Matrix;\n'+[grant(vec),grant(mat),direct,matrixMain].join('\n'),'4 1 3 4','m.m 的第一个 m 是形参，第二个 m 是 Matrix 的成员指针。','两种实现结果相同。友元省掉这里反复写的取元素调用，也把下标正确性和边界检查的责任交给 Multiply。');
const school=`class Student;
class Teacher {
public:
    void assignGrade(Student& s);
protected:
    int noOfStudents;
    Student* pList[100];
};`;
const grades=`class Student {
public:
    friend void Teacher::assignGrade(Student& s);
    float grade() const { return gpa; }
protected:
    Teacher* pT;
    int semesterHours;
    float gpa = 0;
};
void Teacher::assignGrade(Student& s) {
    s.gpa = 4.0;
}`;
const teacherMain=`int main() {
    Teacher t;
    Student s;
    t.assignGrade(s);
    cout << s.grade() << endl;
}`;
page(22,'前向声明　先让两个类认识彼此','课件第 22 页写作 ~assignGrades(Students& s)~，第 23 页用单数形式。可运行版统一为 ~assignGrade(Student& s)~。有了 ~class Student;~，便可在 Teacher 里写指针数组与引用参数，暂时还不能在函数体中读写 gpa。',school);
page(23,'只授权 Teacher 的一个成员函数','在 Student 里用 Teacher:: 限定获权的成员函数。等 Student 类完整定义后再写函数体。课件的 ~s.gpa=4.0~ 补上了分号，另加初值、grade() 与主程序用于观察结果。这里 this 属于 Teacher，成绩属于实参 s。',grades+'\n'+teacherMain);
demo('teacher',22,23,'只允许 assignGrade 改分','跟着声明顺序读。试把三处 Student& 都改为 Student，比较调用后原对象中的成绩。',head+[school,grades,teacherMain].join('\n'),'4','函数访问权限决定能否写 s.gpa，参数类型决定写入影响哪个对象。','使用引用，原对象的 gpa 改为 4.0，默认输出为 4。改成按值传参时，只有副本改变，原对象仍为 0。');
const friendClass=grades.replace('friend void Teacher::assignGrade(Student& s);','friend class Teacher;');
page(24,'友类的权限与封装代价','若 Student 写 ~friend class Teacher;~，Teacher 的每个成员函数均可访问 Student 的保护或私有成员。授权方向不能反推。课件指出，直接访问便于编程，但也增加了对类内部实现的依赖，只在确有需要时扩大权限。',friendClass.split('void Teacher::')[0].trim());
demo('whole',24,24,'从一个成员扩展到整个友类','由第 24 页规则改写第 23 页。增加 Teacher::showGrade，比较它与 assignGrade 的访问权限。',head+school.replace('protected:', '    void showGrade(Student& s);\nprotected:')+'\n'+friendClass+`
void Teacher::showGrade(Student& s) {
    cout << s.gpa << endl;
}
`+teacherMain.replace('cout << s.grade() << endl;', 't.showGrade(s);'),'4','如果仅授权 assignGrade，showGrade 就不能直接读 s.gpa。','扩大授权后两个函数都能直接访问成绩。若只需读分，使用公开的 grade() 就能避免扩大授权。');


const notes=[
String.raw`@ 第四章 · 第 1～6 页　1.1～1.3 静态成员的需要性、使用与静态数据成员
## 一份还是多份
- **谁拥有数据？** 每位学生有自己的 ~name~。在 Student 类中声明 ~static int noOfStudents;~ 后，所有 Student 对象共享这一份人数。即使还没有创建任何学生，也可调用公开的 ~Student::number()~。
- **为什么不用全局变量？** 计数本应只随学生的创建和销毁而变化。把它放在 protected 区，再通过公共函数查询，可以限制类外随意修改。
## 声明、定义、访问
|
位置 || 第 3～4 页的写法 || 作用
类内 protected 区 || ~static int noOfStudents;~ || 声明类共享的计数器
类外实现文件 || ~int Student::noOfStudents = 0;~ || 给出一次定义和初值，省去 static
类内 public 区 || ~static int number() { return noOfStudents; }~ || 提供公共读取入口
主函数 || ~cout << Student::number();~ || 通过类名调用
|
! **课件标注**　第 4 页写明所有 Student 对象共享，调用用类名引导。第 5 页改成 public 时，~s1.noOfStudents~、~s2.noOfStudents~、~Student::noOfStudents~ 都可用。访问形式不能绕过访问权限。
- **版本提示**　按课件，第 3 页普通静态 int 在类内写 ~static int noOfStudents = 0;~ 不合法。C++17 的 ~inline static~ 另有规则。本章练习用课件的类外定义法。
## 读程序先画存活表
- fn 中按顺序声明 s1、s2。每次执行构造函数加一，析构函数减一。~number()~ 只查询，不创建新学生。
|
事件 || 仍存活的对象 || 此处打印的数
构造 s1 || s1 || 1
构造 s2 || s1、s2 || 2
fn 内查询 || s1、s2 || 2
离开 fn，先析构 s2 || s1 || 1
再析构 s1 || 无 || 0
main 中查询 || 无 || 0
|
> **遮住表格回想**　为什么两个 2、两个 0 紧挨着？一次由构造或析构打印，一次由查询打印。题目若要写完整输出，别漏掉提示文字和换行。
## 第 6 页列举的三种用途
- **计数**　保存正在变化的对象个数。数的是还活着的对象，销毁后要减一。课件本例没有拷贝操作。
- **标志**　一个对象开始写文件，其他对象也能看到“占用中”的状态。释放后才能再次申请。
- **链表入口**　所有对象共享首指针或尾指针。下一讲的 ~pFirst~ 正是一个入口。
@ 例程使用 C++17 标准头文件和 int main()。各页代码片段可能只展示类内或类外的一部分，可打开完整例程运行。`,
String.raw`@ 第四章 · 第 7～15 页　1.4 静态成员函数与 1.5 this 指针
## 先找当前对象
|
检查项 || 普通成员函数 || 静态成员函数
类内声明 || ~void nsfn(int a);~ || ~static void sfn(int a);~
当前对象 || 有隐含的 this || 无 this
调用例 || ~obj.nsfn(3);~ || ~Sc::sfn(3);~ 或 ~obj.sfn(3);~
读本类成员 || 可直接用当前对象的字段 || 直接读共享字段，实例字段要指定对象
|
- **第 8 页与上一讲分开看**　该页把 noOfStudents 初始化为 1，创建 s 时没有再加一。~s.number()~ 与 ~Student::number()~ 均输出 1。
## 为什么第 9 页说不能，第 10 页又说能
- 第 9 页的 ~return name;~ 缺少对象。即使用对象调用静态函数，函数体里也没有默认的 this。下面三种访问要分开判断。
~~~
static const char* sName(const Student& s) {
    cout << noOfStudents << endl;  // 共享人数，合法
    // return name;               // 哪位学生？缺少对象
    return s.name;                 // 明确是参数 s 的姓名
}
~~~
! **课件提问**　第 13 页的根本区别是有没有 this。静态成员函数仍有本类的访问权限，凭显式传入的对象、引用或指针就能访问其实例成员。
## 查找 Jenny，先还原链表
- **一个表头，多份后继**　~static Student* pFirst;~ 只有一份，初值为 0。每个对象有自己的 ~Student* pNext;~ 和 ~char name[40];~。第 11 页用 strncpy 后补 ~'\0'~，确保以空字符结束。
- **头插**　先 ~pNext = pFirst;~ 保留旧链，再 ~pFirst = this;~。依次创建 Randy、Jenny、Kinsey，遍历方向恰好相反。
- **查找**　令 pS 从 pFirst 出发，~strcmp(pS->name, pName) == 0~ 才是命中。命中返回 pS，未命中沿 ~pS = pS->pNext~ 前进，走到空指针返回 0。
- **删除表头**　如果 ~pFirst == this~，执行 ~pFirst = pNext;~ 后立刻返回。
- **删除中间或尾结点**　找到满足 ~pS->pNext == this~ 的前驱，再令 ~pS->pNext = pNext;~。这里右侧是被删除对象的后继。只改局部变量 pS 无法改变链。
@ 以下可手动演练头插、查找与摘链。课件第 12 页的局部变量按逆序析构，手动删除中间结点用于检验第 11 页的另一条分支。
{{list}}
## this 是地址，*this 是对象
- 构造、析构和普通非静态成员函数都可使用 ~this~。若 ~a.set(3)~ 调用 ~void set(int x)~，~this~ 指向 a。成员与形参同名时用 ~this->x = x;~。
- **不能给 this 赋值**　课件称 this 为非左值表达式。普通成员函数里的 ~this~ 是指向本类的指针，~this = p;~ 不合法。非 const 成员函数中仍可通过 this 修改允许写的字段。
> 记住读题顺序　先判静态，再找对象，最后检查访问权限。`,
String.raw`@ 第四章 · 第 16～21 页　2.1 需要友元的原因与 2.2 友元的使用
## 从公共接口读到友元
- **题目**　让普通函数 ~Multiply(Matrix& m, Vector& v)~ 求矩阵乘列向量。第 19 页通过公有成员取数据，第 20 页要求改写为友元，直接访问两个类的受保护成员。
|
含义 || 公有接口版 || 获得双类授权后
行数和列数 || ~m.SizeL()~、~m.SizeR()~ || ~m.szl~、~m.szr~
向量长度 || ~v.Size()~ || ~v.sz~
第 i 行、第 j 列 || ~m.Elem(i,j)~ || ~m.m[i*m.szr+j]~
第 j 个输入分量 || ~v.Elem(j)~ || ~v.v[j]~
第 i 个输出分量 || ~r.Elem(i)~ || ~r.v[i]~
|
- **为什么写成 int&**　~Elem~ 返回对应元素的引用，~ma.Elem(0,0)=1;~ 能写回底层数组。普通 int 返回值没有这个效果。用 new[] 分配的元素区由 delete[] 释放，拷贝构造需要另开空间。
## 读程序先看维度，再看下标
- 设矩阵是 L×R，输入向量长度必须为 R，输出长度为 L。矩阵按行存成一维数组。越过 i 行要跨过 i×R 个元素，不能拿行数 L 当步长。
- **外层定行，内层累加**　每一行开始时只清零一次。原向量第三项为 0，可以试着改成 1，观察四个结果分别增加多少。
{{matrix}}
## 第 20 页课堂编程题
- **先声明类**　若先定义 Vector，先写 ~class Matrix;~。此时函数原型可以使用 Matrix 的引用。
- **两处授权**　下列声明在 Vector 与 Matrix 内各写一遍，两个原型须指向同一个函数。只声明在一个类中，只能获得那个类的非公开访问权限。
~~~
friend Vector Multiply(Matrix& m, Vector& v);
~~~
- **外部定义**　定义普通函数时去掉 friend，也不要写成 ~Matrix::Multiply~。先检查维度，再分配结果向量，按行累加后返回。
~~~
Vector r(m.szl);
for (int i = 0; i < m.szl; ++i) {
    r.v[i] = 0;
    for (int j = 0; j < m.szr; ++j)
        r.v[i] += m.m[i * m.szr + j] * v.v[j];
}
return r;
~~~
- **调用不变**　~Vector va = Multiply(ma, ve);~。普通友元函数不带授权类的 this，靠参数确定处理哪个矩阵、哪个向量。
! **易错**　friend 可以放在不同访问区，授权效果相同。课件按“类内声明、类外定义”组织，练习也用此写法。直接访问绕过 Elem 的越界检查，必须自己保证行列范围正确。
> **手算核对**　输入向量为 (2,1,0)，每一行的前两项按 2 倍和 1 倍相加。结果是 4、1、3、4。`,
String.raw`@ 第四章 · 第 22～24 页　成员函数作友元与友类
## 谁把什么权限给了谁
- 第 23 页要让教师改分，成绩 ~gpa~ 是学生的 protected 数据。授权语句写在拥有成绩的 **Student** 里，获权的函数属于 **Teacher**。
|
Student 中的声明 || 可直接访问 Student 非公开成员的范围
~friend void Teacher::assignGrade(Student& s);~ || 只授予匹配的这一个教师成员函数
~friend class Teacher;~ || Teacher 的所有成员函数
|
## 交叉声明，按依赖关系写四步
- **① 前向声明 Student**　让编译器先认识类名。此时可以声明 ~Student*~、~Student&~，还不知道对象布局和 gpa 成员。
- **② 定义 Teacher**　在 public 区先声明 assignGrade。~Student* pList[100];~ 是 100 个指针，不会构造 100 名学生。
- **③ 定义 Student**　现在编译器已知道 Teacher 的成员函数原型，可精确写出带作用域符的 friend 声明。
- **④ 写函数体**　此时才能访问学生对象里的 gpa。
~~~
class Student;
class Teacher {
public:
    void assignGrade(Student& s);
};
class Student {
    friend void Teacher::assignGrade(Student& s);
protected:
    float gpa;
};
void Teacher::assignGrade(Student& s) {
    s.gpa = 4.0;
}
~~~
! **课件校对**　第 22 页写的是 ~assignGrades(Students& s)~，第 23 页写的是 ~assignGrade(Student& s)~。本章示例按第 23 页统一单数拼写，并补齐分号。两种拼写混用会导致声明不匹配。
## 判断能不能改、改的是谁
- **有没有权限**　~Teacher::assignGrade~ 仍是 Teacher 的成员函数，拥有指向该教师的 this。它凭友元关系访问 s.gpa。其他教师成员函数不会因这个单独声明自动获权。
- **是不是原对象**　修改原学生要传引用。若各处一致改为按值传递，只会改变形参副本。只有引用却没有访问权，仍不能直接写 protected 数据。
- **权限是否过大**　若确实需要教师类的所有成员函数都访问学生内部数据，再考虑整类授权。授权从 Student 指向 Teacher，不会自动反向。写友类时不必在 Student 中逐个列出教师成员函数。
> 第 24 页的取舍　友元能方便跨类编程，也可能减少重复的接口调用，但会降低封装性。只需改分时，单独授权一个成员函数通常就够了。`
];
window.fourth={units,demos,first:15,pageCount:pages.length};
window.atlas.push(...pages);
window.summaries.push(...notes);
})();


/* 页面里的演算只使用课件给出的样例，切换页面后复原。 */
function fourthOverview(){
    const list=all.filter(q=>inFourth(q.lesson));
    const n=solved(list);
    app.innerHTML=`<div class="wrap page"><a class="crumb" href="#course">课程目录 / 第四章</a>
    ${heading('第 15～18 讲 · 课件 1～24 页','静态成员与友元','先判断数据属于类还是对象，再判断哪一个函数有权访问它。例程可直接运行，随堂题与编程题计入学习记录。')}
    <div class="actions">${btn('lesson/15','开始本章','primary')}${btn('bank/all/4','整章题库')}${btn('bank/code/4','编程实战')}${btn('bank/read/4','读程序')}${btn('exam/chapter/4','整章自测')}</div>
    <div class="between"><b>已通过 ${n} / ${list.length} 题</b><small>${list.filter(q=>q.tests).length} 道编程 · ${list.filter(q=>!q.tests).length} 道客观题 · ${fourth.demos.length} 个可运行例程</small></div>
    ${meter(n,list.length)}${courseList(inFourth)}
    <section class="panel end"><p class="kicker">课件第 20 页 · 课堂编程题</p><h2>把 Multiply 改为友元</h2>
    <p>比较公共接口与友元两种写法，再自己补全程序。课件样例已设为第一组测试，另加不同尺寸和维度不匹配的情况。</p>
    <div class="actions">${btn('example/elem','运行接口版')}${btn('example/friend','运行友元版')}${btn('q/c406','自己编写','primary')}</div></section>
    </div>`;
}
function fourthExample(id){
    const d=fourth.demos.find(x=>x.id===id);
    if(!d)return fourthOverview();
    app.innerHTML=`<div class="wrap wide page"><div class="between qnav">
    <a href="#lesson/${d.lesson}">返回第 ${d.lesson} 讲</a>
    <div class="actions">${btn('chapter/4','第四章')}${btn('lesson/'+d.lesson+'/practice','本讲练习')}</div></div><div id="task"></div></div>`;
    return coding(d);
}
function listDemo(el){
    const names=['Randy','Jenny','Kinsey'];
    let chain=names.slice().reverse(),message='第 12 页原例，最后构造的 Kinsey 位于表头。',path=[],found='';
    el.innerHTML=`<p class="kicker">第 10～12 页 · 动手改链</p>
        <div class="links" id="chain"></div><div class="actions"><select id="person" aria-label="选择学生">${names.map(s=>'<option>'+s+'</option>').join('')}</select>
        <button class="btn primary" data-do="find">查找</button><button class="btn" data-do="del">摘除</button>
        <button class="btn" data-do="add">头插</button><button class="btn" data-do="reset">还原</button></div>
        <div id="chain-note" aria-live="polite"></div>`;
    const person=el.querySelector('select');person.value='Jenny';
    const paint=()=>{
        $('#chain').innerHTML='<b>pFirst</b> → '+chain.map(n=>`<span class="node ${found===n?'hit':path.includes(n)?'walk':''}">${n}</span> → `).join('')+'0';
        $('#chain-note').textContent=message;
    };
    el.onclick=e=>{
        const action=e.target.dataset.do;if(!action)return;
        const name=person.value,k=chain.indexOf(name),next=chain[k+1]||'0',prev=chain[k-1];
        path=[];found='';
        if(action==='reset'){person.value='Jenny';chain=names.slice().reverse();message='已按 Randy、Jenny、Kinsey 的构造顺序还原。'}
        if(action==='find'){
            path=chain.slice(0,k<0?chain.length:k+1);found=k<0?'':name;
            message='访问顺序为 '+(path.length?path.join(' → '):'空链表')+'。'+(k<0?'到达空指针，输出 no find.':'第 '+(k+1)+' 次比较相等，输出 ok.');
        }
        if(action==='del'){
            if(k<0)message=name+' 不在链表内，指针不变。';
            else{chain.splice(k,1);message=(k===0?'pFirst = pNext，表头改为 '+next:prev+' 是前驱。执行 pS->pNext = pNext，将 '+prev+' 的后继改为 '+next)+'。';}
        }
        if(action==='add'){
            if(k>=0)message=name+' 已在链中。先摘除，再作为新结点插入。';
            else{message='先让 '+name+' 的 pNext 指向 '+(chain[0]||'0')+'，再让 pFirst 指向 '+name+'。';chain.unshift(name);found=name}
        }
        paint();
    };paint();
}
function matrixDemo(el){
    const rows=[[1,2,3],[0,1,2],[1,1,3],[1,2,1]],base=[2,1,0];let i=0;
    el.innerHTML=`<p class="kicker">第 19 页 · 矩阵乘列向量</p><p>点选矩阵的一行查看计算过程。可把向量中的整数改为 −9 到 9。</p>
        <div class="work-matrix"><div>${rows.map((row,k)=>`<button class="mrow" aria-label="下标为 ${k} 的行">${row.map(x=>'<span>'+x+'</span>').join('')}</button>`).join('')}</div>
        <span>×</span><div>${base.map((v,j)=>`<input type="number" aria-label="向量下标 ${j}" min="-9" max="9" step="1" value="${v}">`).join('')}</div>
        <span>=</span><div class="res"></div></div>
        <p class="formula" aria-live="polite"></p><button class="btn">还原课件数据</button>`;
    const inputs=Array.from(el.querySelectorAll('input')),buttons=Array.from(el.querySelectorAll('.mrow')),result=el.querySelector('.res'),math=el.querySelector('.formula');
    function show(){
        buttons.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));
        const v=inputs.map(e=>e.valueAsNumber);
        if(v.some(x=>!Number.isInteger(x)||Math.abs(x)>9)){result.textContent='？';math.textContent='请在每格填入 −9 到 9 的整数。';return}
        const values=rows.map(row=>row.reduce((sum,n,j)=>sum+n*v[j],0));
        result.innerHTML=values.map((x,k)=>`<div class="${i===k?'active':''}">${x}</div>`).join('');
        const terms=rows[i].map((x,j)=>x+' × '+(v[j]<0?'('+v[j]+')':v[j]));
        math.textContent=`r[${i}] = ${terms.join(' + ')} = ${values[i]}　（矩阵下标 ${3*i}～${3*i+2}）`;
    }
    buttons.forEach((b,k)=>b.onclick=()=>{i=k;show()});
    el.oninput=show;el.querySelector('.btn').onclick=()=>{i=0;inputs.forEach((e,j)=>e.value=base[j]);show()};show();
}
