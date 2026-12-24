'use strict';
// 每个用例独立提供键盘输入、预期屏幕输出、预置文件和期望生成文件。null 表示不检查屏幕。
const FileLab = (() => {
const cpp = String.raw;
const prefix = '#include <cstdio>\n#include <cstring>\nusing namespace std;\n\n';
const student = cpp`struct Student_type {
    char name[20];
    int Number;
    int age;
    char addr[15];
};

`;
function add(n,title,question,hint,analysis,tests,body,decl='') {
    const start=prefix+decl+'int main() {\n';
    window.tasks.push({
        id:'file'+String(n).padStart(2,'0'),lesson:11,source:n<=11?'文件实训':'记录处理',fileTask:true,
        title,question,hint,analysis,tests,
        starter:start+'    // 在此完成文件操作\n    return 0;\n}\n',
        solution:start+body+'\n}\n'
    });
}
add(1,'以井号结束的字符写入',
    '第一行是目标文件名。逐字符读取从第二行开始的内容，原样写入指定文件，遇到第一个 # 或输入结束时停止。不要写入 # 和文件名后的换行。文件名不含空格，最多 19 个字符。',
    '读入文件名后，先跳过这一行的换行。正文开头的空格属于数据，不能跳过。',
    '用 int 同时表示字符和 EOF。每次先读取，再判断是否应结束，最后写入。若第一个字符就是 #，仍然要创建一个长度为 0 的文件。',
    [['data.txt\nC++ 17\nfile#end',null,{}, {'data.txt':'C++ 17\nfile'}],
     ['a.txt\n#stop',null,{}, {'a.txt':''}],
     ['xyz\n  first #next#',null,{}, {xyz:'  first '}],
     ['log.txt\nno mark\n',null,{}, {'log.txt':'no mark\n'}]],
    cpp`    char name[20];
    if (scanf("%19s", name) != 1) return 1;
    int c;
    while ((c = getchar()) != '\n' && c != EOF) {}
    FILE *fp = fopen(name, "w");
    if (!fp) return 1;
    while ((c = getchar()) != EOF && c != '#')
        fputc(c, fp);
    return fclose(fp) != 0;`);
add(2,'逐字节复制文件',
    '键盘输入源文件名和目标文件名，用空格隔开，二者不同且各不超过 19 个字符。源文件已经存在。将全部内容复制到目标文件，保留空格、空行以及末尾是否有换行。源文件可能为空。',
    '先用 rb 打开源文件，再用 wb 打开目标文件。读取成功一次才写一次。',
    'feof 只有在读取触及文件尾之后才置位。把 fgetc 的结果保存在 int 中，与 EOF 比较后再写出，避免在文件尾多写一个字节。',
    [['src.txt dst.txt\n',null,{'src.txt':'Hello C++\n  line 2\n'}, {'dst.txt':'Hello C++\n  line 2\n'}],
     ['old new',null,{old:'A\n\nB\tC'}, {new:'A\n\nB\tC'}],
     ['empty out',null,{empty:''}, {out:''}],
     ['a b',null,{a:'x#y  '}, {b:'x#y  '}]],
    cpp`    char src[20], dst[20];
    if (scanf("%19s%19s", src, dst) != 2) return 1;
    FILE *in = fopen(src, "rb");
    if (!in) return 1;
    FILE *out = fopen(dst, "wb");
    if (!out) { fclose(in); return 1; }
    int c;
    while ((c = fgetc(in)) != EOF) fputc(c, out);
    int error = ferror(in) || ferror(out);
    fclose(in);
    fclose(out);
    return error;`);
add(3,'字符串排序后写入文件',
    '键盘输入 3 行非空字符串，每行最多 9 个 ASCII 字符，可含空格。按 strcmp 的字典序从小到大排列，将结果写入 string.txt，每行一个字符串，保留重复项。',
    '用 fgets 保留行内空格。去掉行尾换行后，用选择排序找出剩余字符串的最小项。',
    'strcmp 返回负值表示左边的字符串较小。每一轮先记录最小项下标，再借助临时数组交换内容。fputs 不会自动添加换行。',
    [['pear\napple\nbanana\n',null,{}, {'string.txt':'apple\nbanana\npear\n'}],
     ['rock salt\nrock\nRock\n',null,{}, {'string.txt':'Rock\nrock\nrock salt\n'}],
     ['z\nab\nab',null,{}, {'string.txt':'ab\nab\nz\n'}]],
    cpp`    char s[3][11], temp[11];
    for (int i = 0; i < 3; ++i) {
        if (!fgets(s[i], sizeof s[i], stdin)) return 1;
        s[i][strcspn(s[i], "\r\n")] = '\0';
    }
    for (int i = 0; i < 2; ++i) {
        int k = i;
        for (int j = i + 1; j < 3; ++j)
            if (strcmp(s[j], s[k]) < 0) k = j;
        if (k != i) {
            strcpy(temp, s[i]);
            strcpy(s[i], s[k]);
            strcpy(s[k], temp);
        }
    }
    FILE *fp = fopen("string.txt", "w");
    if (!fp) return 1;
    for (int i = 0; i < 3; ++i) {
        fputs(s[i], fp);
        fputc('\n', fp);
    }
    return fclose(fp) != 0;`);
add(4,'按行保存与回读',
    '键盘逐行输入字符串，每行不超过 80 个 ASCII 字符。遇空行或输入结束时停止，将有效行写入 file.txt。关闭文件，再重新打开，依次读回并输出到屏幕。空行及以后的内容均不保存，行内空格保留。',
    'fgets 一般会保留换行，不要重复追加。只有换行的行才是空行。',
    '写入和读取分为两个阶段。关闭写入流后用 r 重新打开，读位置回到开头。读取循环由 fgets 的返回值控制。判题同时检查文件和屏幕。',
    [['hello C++\nsecond line\n\nskip\n','hello C++\nsecond line\n',{}, {'file.txt':'hello C++\nsecond line\n'}],
     ['\nnext\n','',{}, {'file.txt':''}],
     ['A\n \nB','A\n \nB',{}, {'file.txt':'A\n \nB'}],
     ['a'.repeat(80)+'\nxy\n','a'.repeat(80)+'\nxy\n',{}, {'file.txt':'a'.repeat(80)+'\nxy\n'}]],
    cpp`    char line[82];
    FILE *fp = fopen("file.txt", "w");
    if (!fp) return 1;
    while (fgets(line, sizeof line, stdin)) {
        if (line[0] == '\n') break;
        fputs(line, fp);
    }
    fclose(fp);
    fp = fopen("file.txt", "r");
    if (!fp) return 1;
    while (fgets(line, sizeof line, fp))
        fputs(line, stdout);
    return fclose(fp) != 0;`);

const students = [
    ['Lin',101,19,'Wuhan'],['Zhou',102,18,'Xian'],['Li',103,20,'Nanjing'],
    ['Wu',104,19,'Chengdu'],['He',105,18,'Qingdao'],['Sun',106,21,'Dali'],
    ['Du',107,19,'Shanghai'],['Xi',108,20,'Yantai'],['An',109,18,'Beijing'],['Qi',110,22,'Jinan']
];
const cohort = [students, students.slice().reverse().map(([name,no,age,addr],i)=>[name+'Yu',no+110000,age+1,i?addr:'Shijiazhuang'])];
const lines = rows => rows.map(row=>row.join(' ')+'\n').join('');
const binary = rows => {
    const buf=new Uint8Array(rows.length*44), view=new DataView(buf.buffer), enc=new TextEncoder();
    rows.forEach(([name,id,age,addr],i)=>{
        const pos=44*i;
        buf.set(enc.encode(name),pos);
        view.setInt32(pos+20,id,true);
        view.setInt32(pos+24,age,true);
        buf.set(enc.encode(addr),pos+28);
    });
    return buf;
};
const layout='使用模板中的 Student_type，字段依次为姓名、学号、年龄、住址。姓名和住址为不含空格的英文字符串，最多分别为 19 和 14 个字符。';
add(5,'学生记录的二进制存储',
    '键盘输入 10 名学生的数据，每人一行，字段间用空格分隔。按输入顺序将 10 个结构体写入二进制文件 stu.dat。'+layout,
    '以 wb 打开，用 fwrite(&s, sizeof s, 1, fp) 写入一条完整记录。',
    '姓名和住址用字符数组，数值字段用 int。每次读到四项才写入一条。本站环境中一条记录为 44 字节，10 条共 440 字节。写成可读文字会改变存储格式。',
    cohort.map(rows=>[lines(rows),null,{}, {'stu.dat':binary(rows)}]),
    cpp`    FILE *fp = fopen("stu.dat", "wb");
    if (!fp) return 1;
    for (int i = 0; i < 10; ++i) {
        Student_type s{};
        if (scanf("%19s%d%d%14s", s.name, &s.Number,
                  &s.age, s.addr) != 4 ||
            fwrite(&s, sizeof s, 1, fp) != 1) {
            fclose(fp);
            return 1;
        }
    }
    return fclose(fp) != 0;`,student);
add(6,'从二进制文件读回学生记录',
    '预置的二进制文件 stu.dat 含有 10 条学生记录。逐条读出，按原顺序在屏幕上每人输出一行，字段间用空格或制表符分隔。'+layout,
    '文件已准备好，无须键盘输入。用 rb 打开，用 fread 的返回值判断整条记录是否读完。',
    '预览展示的是解码后的字段。文件本身按结构体布局存放，不能用 fscanf 当作文本解析。fread 每次读一个结构体，返回 1 表示本次成功。',
    cohort.map(rows=>['',lines(rows),{'stu.dat':binary(rows)},{}]),
    cpp`    FILE *fp = fopen("stu.dat", "rb");
    if (!fp) return 1;
    Student_type s;
    while (fread(&s, sizeof s, 1, fp) == 1)
        printf("%s\t%d\t%d\t%s\n", s.name, s.Number, s.age, s.addr);
    return fclose(fp) != 0;`,student);
add(7,'二进制记录转存',
    '预置的二进制文件 stu_list 中有 0～10 条学生记录。逐条读出，按原顺序写入另一个二进制文件 stu.dat。只写实际读到的记录。'+layout,
    '输入流用 rb，输出流用 wb。每次 fread 成功后再执行一次 fwrite。',
    '一边读一边写，只需一个结构体变量。若源文件仅有两条记录，第三次读取失败后应立即退出循环，不能再写入旧值。空文件也要创建目标文件。',
    [students,cohort[1].slice(1,3),[]].map(rows=>['',null,{stu_list:binary(rows)},{'stu.dat':binary(rows)}]),
    cpp`    FILE *in = fopen("stu_list", "rb");
    if (!in) return 1;
    FILE *out = fopen("stu.dat", "wb");
    if (!out) { fclose(in); return 1; }
    Student_type s;
    while (fread(&s, sizeof s, 1, in) == 1) {
        if (fwrite(&s, sizeof s, 1, out) != 1) break;
    }
    int error = ferror(in) || ferror(out);
    fclose(in);
    fclose(out);
    return error;`,student);

add(8,'文件中正数、零与负数的计数',
    '文本文件 a.txt 存放若干个 int 范围内的整数，整数之间由空白分隔。按正整数、零、负整数的顺序，在屏幕上输出三个计数，用空格分隔。文件可能为空。',
    '用 fscanf(fp, "%d", &x) == 1 控制循环，避免在文件末尾重复统计。',
    '每读到一个整数，就让它进入三个互斥分支之一。样例有 7 个数，因此三个计数之和应为 7。文件为空时三个计数均为 0。',
    [['', '3 2 2',{'a.txt':'6 -3 0 7\n0 -5 9\n'},{}],
     ['', '0 0 0',{'a.txt':''},{}],
     ['', '0 3 0',{'a.txt':'0 0\t0'},{}],
     ['', '1 0 3',{'a.txt':'-2147483648\n-17 2147483647  -1'},{}]],
    cpp`    FILE *fp = fopen("a.txt", "r");
    if (!fp) return 1;
    int x, positive = 0, zero = 0, negative = 0;
    while (fscanf(fp, "%d", &x) == 1) {
        if (x > 0) ++positive;
        else if (x == 0) ++zero;
        else ++negative;
    }
    fclose(fp);
    printf("%d %d %d\n", positive, zero, negative);
    return 0;`);

const classes=[
    [['001','Li',90,82,85],['002','Su',95,95,95],['003','Yu',61,75,81],['004','Mo',80,80,80],['005','Wu',96,94,95]],
    [['32','Zhou',0,0,0],['19','Ma',100,100,100],['71','Gao',1,0,0],['08','Gu',0,1,1],['60','Jin',99,99,100]],
    [['01','An',70,80,90],['99','Mo',90,80,70],['14','Hu',71,79,90],['05','Qi',80,80,80],['17','He',100,70,70]]
];
const averaged=rows=>rows.map(row=>[...row,((row[2]+row[3]+row[4])/3).toFixed(2)]);
const gradeFields='学号和姓名均为不含空格的字符串，各不超过 19 个字符。成绩为 0～100 的整数。';
add(9,'计算三门课程的平均分并存档',
    '键盘输入 5 名学生的数据，每行依次为学号、姓名、三门课程的成绩。'+gradeFields+'计算每人的平均分，按原顺序把五个原始字段和平均分写入文本文件 stud。每人一行，字段间用空格分隔，平均分保留两位小数，学号保留前导零。',
    '用字符串保存学号。三门课总分除以 3.0 以保留小数，输出时用 %.2f。',
    '首位学生的平均分为 (90+82+85)/3.0，约为 85.6667，写入 85.67。若三个整数相加后直接除以整数 3，将先得到 85，再输出 85.00。',
    classes.map(rows=>[lines(rows),null,{}, {stud:lines(averaged(rows))}]),
    cpp`    FILE *fp = fopen("stud", "w");
    if (!fp) return 1;
    char id[20], name[20];
    int a, b, c;
    for (int i = 0; i < 5; ++i) {
        if (scanf("%19s%19s%d%d%d", id, name, &a, &b, &c) != 5) {
            fclose(fp);
            return 1;
        }
        double avg = (a + b + c) / 3.0;
        fprintf(fp, "%s %s %d %d %d %.2f\n", id, name, a, b, c, avg);
    }
    return fclose(fp) != 0;`);
add(10,'按平均分排序并另存学生记录',
    '文本文件 stud 有 5 行，每行依次为学号、姓名、三门课程成绩和平均分。'+gradeFields+'按平均分从高到低排序，同分保持原先顺序。将完整记录写入文本文件 stu_sort。每人一行，字段间用空格分隔，保留学号前导零和平均分的两位小数。',
    '先读入结构体数组。冒泡排序时，只有左侧平均分严格小于右侧时才交换两条完整记录。',
    '比较的是平均分，移动的是整条记录。如果只交换平均分，姓名与成绩会错位。样例中 Su 和 Wu 都是 95.00，Su 在文件中先出现，排序后仍应排在 Wu 前。',
    classes.map(rows=>{
        const items=averaged(rows);
        return ['',null,{stud:lines(items)}, {stu_sort:lines(items.slice().sort((a,b)=>b[5]-a[5]))}];
    }),
    cpp`    Student s[5];
    FILE *in = fopen("stud", "r");
    if (!in) return 1;
    for (int i = 0; i < 5; ++i) {
        Student &t = s[i];
        if (fscanf(in, "%19s%19s%d%d%d%lf", t.id, t.name,
                   &t.a, &t.b, &t.c, &t.avg) != 6) {
            fclose(in);
            return 1;
        }
    }
    fclose(in);
    for (int i = 0; i < 4; ++i)
        for (int j = 0; j < 4 - i; ++j)
            if (s[j].avg < s[j + 1].avg) {
                Student temp = s[j];
                s[j] = s[j + 1];
                s[j + 1] = temp;
            }
    FILE *out = fopen("stu_sort", "w");
    if (!out) return 1;
    for (const Student &t : s)
        fprintf(out, "%s %s %d %d %d %.2f\n", t.id, t.name,
                t.a, t.b, t.c, t.avg);
    return fclose(out) != 0;`,
    cpp`struct Student {
    char id[20], name[20];
    int a, b, c;
    double avg;
};

`);
add(11,'从职工档案提取工资表',
    '文本文件 employee 每行依次存放姓名、职工号、性别、年龄、住址、工资、健康情况、文化程度，字段用空格分隔。每个字段最多 29 个字符且内部无空格，工资为非负数，至多两位小数。按原顺序将姓名和工资写入文本文件 salary.txt，每人一行，两项间用空格分隔，工资保留两位小数。',
    '工资位于第六列。可以读全八列，也可以用 %*s 跳过无需保存的字段。',
    'fscanf 的返回值只统计成功赋值的项。这里实际保存姓名、工资两项，故判断返回值是否为 2。最后两列也要读过，才能让下次读取从下一名职工的姓名开始。',
    [['',null,{employee:'Lin E01 F 30 Xian 6750.5 Good BA\nWu E02 M 42 Wuhan 8123.75 Good MS\n'},{'salary.txt':'Lin 6750.50\nWu 8123.75\n'}],
     ['',null,{employee:'Li 02 F 23 Suzhou 0 Good BA\nLi 11 M 31 Shenzhen 9900 Good PhD\nSu 19 M 50 Xiamen 2000.01 Fair HS'},{'salary.txt':'Li 0.00\nLi 9900.00\nSu 2000.01\n'}],
     ['',null,{employee:''},{'salary.txt':''}]],
    cpp`    FILE *in = fopen("employee", "r");
    if (!in) return 1;
    FILE *out = fopen("salary.txt", "w");
    if (!out) { fclose(in); return 1; }
    char name[30];
    double pay;
    while (fscanf(in, "%29s%*s%*s%*s%*s%lf%*s%*s",
                  name, &pay) == 2)
        fprintf(out, "%s %.2f\n", name, pay);
    fclose(in);
    return fclose(out) != 0;`);
add(12,'由文件长度计算记录数',
    '二进制文件 stu.dat 没有文件头，仅含 0～10 条完整的 Student_type 记录。用 fseek 和 ftell 确定文件长度，依次输出文件字节数和记录条数，用空格分隔。模板中的结构体在本站环境占 44 字节，请用 sizeof 计算。',
    '从文件末尾偏移 0 个字节，当前位置就是文件长度。用长度除以一条记录的大小。',
    '若文件有 4 条记录，指针定位到末尾后，ftell 返回 176。用 176 除以 sizeof(Student_type) 得 4。ftell 返回 long，输出可用 %ld。定位和取位置都需要检查是否成功。',
    [students.slice(0,4),students,[],students.slice(0,1)].map(rows=>['',rows.length*44+' '+rows.length,{'stu.dat':binary(rows)},{}]),
    cpp`    FILE *fp = fopen("stu.dat", "rb");
    if (!fp) return 1;
    if (fseek(fp, 0L, SEEK_END) != 0) {
        fclose(fp);
        return 1;
    }
    long length = ftell(fp);
    fclose(fp);
    if (length < 0) return 1;
    long size = sizeof(Student_type);
    printf("%ld %ld\n", length, length / size);
    return 0;`,student);
add(13,'随机读取奇数序号的学生',
    '二进制文件 stu.dat 已保存 10 条学生记录，无文件头。从 1 开始编号，使用 fseek 依次定位到第 1、3、5、7、9 条记录。每条用 fread 读入，按原字段顺序在屏幕上输出一行，用空格或制表符分隔。'+layout,
    '把文件中的第 1 条看成数组的下标 0。下标每次加 2，位移量用下标乘以记录长度。',
    '按每条 44 字节计算，五次定位的绝对偏移为 0、88、176、264、352。偏移以文件开头为基准，不必再减去刚读过的字节。序号只由存放位置决定，不能筛选学号的奇偶性。',
    cohort.map(rows=>['',lines(rows.filter((_,i)=>i%2===0)),{'stu.dat':binary(rows)},{}]),
    cpp`    FILE *fp = fopen("stu.dat", "rb");
    if (!fp) return 1;
    Student_type s;
    long size = sizeof s;
    for (int i = 0; i < 10; i += 2) {
        if (fseek(fp, i * size, SEEK_SET) != 0 ||
            fread(&s, size, 1, fp) != 1) {
            fclose(fp);
            return 1;
        }
        printf("%s %d %d %s\n", s.name, s.Number, s.age, s.addr);
    }
    return fclose(fp) != 0;`,student);
add(14,'修改指定位置的一条记录',
    '二进制文件 stu.dat 中有 10 条学生记录，无文件头。键盘输入记录序号 k（1～10）和新年龄（16～30）。将第 k 条记录的年龄改为新值，写回原文件。保留其余字段、记录顺序和文件长度。'+layout,
    '用 rb+ 打开已有文件。读取第 k 条后，当前位置已移动到下一条的开头。写回前必须重新定位。',
    '第 3 条从字节偏移 88 开始。读取后位置是 132，再定位到 88 才能覆盖第 3 条。wb+ 会清空文件，ab+ 的写入会追加到末尾，都不能直接完成原位修改。',
    [[3,25],[1,16],[10,30]].map(([k,age],i)=>{
        const rows=cohort[i%2];
        const revised=rows.map((r,j)=>j===k-1?[r[0],r[1],age,r[3]]:r);
        return [k+' '+age+'\n',null,{'stu.dat':binary(rows)},{'stu.dat':binary(revised)}];
    }),
    cpp`    int k, age;
    if (scanf("%d%d", &k, &age) != 2 || k < 1 || k > 10) return 1;
    FILE *fp = fopen("stu.dat", "rb+");
    if (!fp) return 1;
    Student_type s;
    long pos = (k - 1) * static_cast<long>(sizeof s);
    if (fseek(fp, pos, SEEK_SET) != 0 ||
        fread(&s, sizeof s, 1, fp) != 1) {
        fclose(fp);
        return 1;
    }
    s.age = age;
    bool ok = fseek(fp, pos, SEEK_SET) == 0 &&
              fwrite(&s, sizeof s, 1, fp) == 1;
    int closed = fclose(fp);
    return !ok || closed != 0;`,student);

const drills=[
    {id:'ioMode',type:'选择',title:'保留原记录的打开方式',
     question:'已有二进制文件 stu.dat，需要读取第 2 条记录并在原位置修改它，保留其余记录。应使用哪种打开方式？',
     options:['"wb+"','"ab+"','"rb+"','"rb"'],answer:2,
     analysis:'rb+ 读写已有文件且不清空内容。wb+ 会截断文件，ab+ 总在末尾写入，rb 只允许读。'},
    {id:'ioRaw',type:'判断',title:'格式化输出与存储形式',
     question:'将文件按 wb 方式打开后，调用 fprintf(fp, "%d", 123) 会把整数 123 的内存表示直接写入文件。',options:['正确','错误'],answer:1,
     analysis:'b 指定二进制模式，fprintf 仍按格式输出字符 1、2、3。若要写出 int 变量 x 的内存表示，应使用 fwrite(&x, sizeof x, 1, fp)。'},
    {id:'ioPartial',type:'选择',title:'不足一条的尾部数据',
     question:'一个二进制文件剩余 90 字节。数组 s 有 5 个元素，每个元素恰好 44 字节。若读取过程中没有 I/O 错误，执行 fread(s, 44, 5, fp) 后可以使用哪些完整记录？',
     options:['仅 s[0]','s[0] 和 s[1]','s[0] 到 s[2]','全部 5 条'],answer:1,
     analysis:'90 = 2 × 44 + 2。只能读到两条完整记录，函数返回 2。多出的 2 字节无法构成一条记录，不可使用 s[2] 的内容。'},
    {id:'ioPointer',type:'判断',title:'结构体中的地址',
     question:'若结构体只有一个 char* 成员指向动态分配的姓名字符串，将该结构体整体 fwrite 到文件，就会连同姓名字符串的内容一起保存。',options:['正确','错误'],answer:1,
     analysis:'结构体内只有地址，字符串另存于动态内存。需要另行写出字符内容，或使用能容纳姓名的定长字符数组。'},
    {id:'ioUnit',type:'填空',title:'分块方式与返回值',
     question:'数组 s 恰好含 10 条记录，sizeof s 为 440。若写入全部成功，fwrite(s, sizeof s, 1, fp) 的返回值为多少？',answer:'1',
     analysis:'第 2 个参数给每块的字节数，第 3 个参数给块数。这里把整个数组作为一块。改为 fwrite(s, sizeof s[0], 10, fp) 才会在成功时返回 10。'},
    {id:'ioPosition',type:'读程序',title:'定位与读取后的位置',
     question:'已打开的二进制文件含 10 条完整记录，每条 44 字节。下列操作均成功，s 是一个记录变量。写出屏幕输出。',
     code:'fseek(fp, 2L * 44, SEEK_SET);\nlong a = ftell(fp);\nfread(&s, 44, 1, fp);\nlong b = ftell(fp);\nprintf("%ld %ld", a, b);',answer:'88 132',
     analysis:'定位时先跳过 2 条，处于第 3 条开头。再读 44 字节后处于第 4 条开头。'},
    {id:'ioSet',type:'补充程序',title:'使用绝对偏移量定位',
     question:'要从文件头开始计算偏移量，定位到第 k 条记录的起点。只填标准库中表示文件开头的宏名。',code:'long size = sizeof(Student_type);\nfseek(fp, (k - 1) * size, __BLANK__);',
     answer:'SEEK_SET',output:'无屏幕输出',analysis:'SEEK_SET 的基点是文件开头。SEEK_CUR 以当前位置为基点，SEEK_END 以末尾为基点。'},
    {id:'ioBack',type:'补充程序',title:'读取后回到本条开头',
     question:'fp 按 rb+ 打开，刚成功读完一条记录。size 是正的 long 型记录长度。以当前位置为基点，回到刚读完的记录开头。只填含变量 size 和一个负号的表达式。',
     code:'fseek(fp, __BLANK__, SEEK_CUR);\nfwrite(&s, size, 1, fp);',answer:'-size',output:'无屏幕输出',
     analysis:'读完一条已向前移动 size 字节，因此需退回 size 字节。size 采用有符号的 long，避免直接对无符号的 sizeof 结果取负。'},
    {id:'ioRewind',type:'读程序',title:'文件尾与重新定位',
     question:'二进制文件恰有 2 个 int，从开头读取。下列读取均未发生 I/O 错误，写出屏幕输出。',
     code:'int a[3];\nint n = fread(a, sizeof(int), 3, fp);\nprintf("%d %d ", n, feof(fp) != 0);\nrewind(fp);\nprintf("%ld %d", ftell(fp), feof(fp) != 0);',answer:'2 1 0 0',
     analysis:'请求 3 个，实际只有 2 个，读取触及文件尾。比较 != 0 得到 1。rewind 回到位置 0 并清除文件结束标志。'},
    {id:'ioStop',type:'选择',title:'文件复制的循环条件',
     question:'已成功打开源文件 in 和目标文件 out，且 c 的类型为 int。以下哪个循环会在成功读取一个字节后才写入，并能在空文件时立即结束？',
     options:['while (!feof(in)) fputc(fgetc(in), out);','while ((c = fgetc(in)) != EOF) fputc(c, out);','while ((c = fgetc(in)) > 0) fputc(c, out);','while (feof(in)) fputc(fgetc(in), out);'],answer:1,
     analysis:'读取函数返回 EOF 时不应写入。预先判断 feof 会晚一步；用大于 0 判断则会在值为 0 的字节处提前停止。'},
    {id:'ioLine',type:'判断',title:'空行与文件尾',
     question:'文本文件首行只有一个换行符。若 char s[81]，则首次执行 fgets(s, 81, fp) 会因读到空行而返回空指针。',options:['正确','错误'],answer:1,
     analysis:'空行仍然可以读到换行符。若读取成功，s[0] 为换行符，s[1] 为字符串结束符，函数返回 s。'},
    {id:'ioSize',type:'填空',title:'结构体数组的文件长度',
     question:'一个空的二进制文件中连续写入 10 条学生记录，sizeof(Student_type) 为 44。若全部写入成功且没有其他数据，文件长度为多少字节？只填数字。',answer:'440',
     analysis:'每条按 sizeof(Student_type) 写出，结构体内的填充也占空间。总长度为 10 × 44 = 440 字节。'},
    {id:'ioCopy',type:'补充程序',title:'按实际读取数量转存',
     question:'in 和 out 分别为已打开的二进制输入和输出流，文件仅含完整记录。将实际读入的记录全部写出，只填表示写入条数的变量名。',
     code:'Student_type s[10];\nsize_t n = fread(s, sizeof s[0], 10, in);\nfwrite(s, sizeof s[0], __BLANK__, out);',
     answer:'n',output:'无屏幕输出',analysis:'fread 返回成功读到的完整记录数 n。若源文件只有 3 条，写出 10 条会把无效数据也带入新文件。'},
    {id:'ioCount',type:'读程序',title:'整数分类与循环结束',
     question:'fp 已打开并指向文本文件开头，文件内容为 0 -3 7 0 12 -1 5。写出屏幕输出。',
     code:'int x, p = 0, z = 0, n = 0;\nwhile (fscanf(fp, "%d", &x) == 1) {\n    if (x < 0) ++n;\n    else if (x == 0) ++z;\n    else ++p;\n}\nprintf("%d %d %d", p, z, n);',
     answer:'3 2 2',analysis:'正数是 7、12、5，零出现两次，负数是 -3、-1。按 printf 的参数顺序写出三个计数。'},
    {id:'ioSkip',type:'填空',title:'跳过字段后的返回值',
     question:'文件首行为 Lin E01 F 30 Xian 6750.50 Good BA。fp 指向行首，下面 n 的值是多少？',
     code:'char name[30]; double pay;\nint n = fscanf(fp, "%29s%*s%*s%*s%*s%lf%*s%*s", name, &pay);',
     answer:'2',analysis:'八项中只有 name 和 pay 接收赋值。带 * 的六项会被读取并跳过，不计入返回值。'},
    {id:'ioAvg',type:'读程序',title:'平均分计算中的整数除法',
     question:'写出以下代码的屏幕输出，保留格式指定的小数位数。',
     code:'int a = 90, b = 82, c = 85;\ndouble x = (a + b + c) / 3;\ndouble y = (a + b + c) / 3.0;\nprintf("%.2f %.2f", x, y);',
     answer:'85.00 85.67',analysis:'总分是 257。第一式先做整数除法，赋给 double 时小数部分已经丢失。第二式先得到 85.666…，输出时保留两位小数。'},
    {id:'ioSort',type:'补充程序',title:'同分记录的相对顺序',
     question:'用冒泡排序使学生平均分从高到低排列，要求同分者的先后顺序不变。只填一个关系运算符。',
     code:'for (int i = 0; i < 4; ++i)\n    for (int j = 0; j < 4-i; ++j)\n        if (s[j].avg __BLANK__ s[j+1].avg) {\n            Student t = s[j];\n            s[j] = s[j+1];\n            s[j+1] = t;\n        }',
     answer:'<',output:'无屏幕输出',analysis:'只交换左边分数严格低于右边的相邻记录。相等时不交换，因此同分记录的相对次序不变。'}
];
if(window.questions)window.questions.push(...drills.map(q=>({...q,source:'文件操作',lesson:11})));
return {binary};
})();
