'use strict';
const $=s=>document.querySelector(s);
const app=$('#app');
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const plain=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/[~\x60]([^~\x60]+)[~\x60]/g,'<code>$1</code>');
const num=n=>String(n).padStart(2,'0');
const btn=(url,label,style='')=>`<a class="btn ${style}" href="#${url}">${label}</a>`;
const titles=['程序与编译过程','标识符、类型与常量','输入输出与顺序结构','运算符与表达式','构造类型与选择结构','循环、嵌套与转移','数组与字符串','函数与参数传递','递归、重载与默认参数','指针、引用与动态内存','文件操作','对象、类与访问控制','构造函数与析构函数','堆对象与拷贝构造'];
const inFourth=n=>n>=fourth.first&&n<fourth.first+fourth.units.length;
const chapter=n=>n===1?'绪论及第一章':n<12?'第二章':inFourth(n)?'第四章':'第三章';
const inScope=(n,q)=>n===-4?inFourth(q.lesson):!n||q.lesson===n;
const brief=['从源程序到运行结果，认识结构化与面向对象程序设计。','辨认变量名、编码、进制和不同类型的存储范围。','用格式串和输入输出流准确读写数据。','拆开优先级、类型转换和短路，跟踪变量的变化。','根据输入范围选择 if 或 switch，理解结构和联合。','从循环边界、执行顺序到嵌套与级数求和。','从下标、初始化和结束符到排序、矩阵运算。','区分按值、按地址和引用调用，判断实参是否改变。','跟踪递归的展开与返回，判断重载函数如何匹配。','在元素、行指针和地址之间转换，正确释放资源。','根据文件类型选择读写方式，理解定位和错误处理。','把属性和行为封装成类，定义并调用成员函数。','按声明顺序构造成员，推演对象的创建与销毁。','比较深浅拷贝，判断对象的资源归属和生命周期。'];
fourth.units.forEach(([title,summary])=>{titles.push(title);brief.push(summary)});
tasks.forEach(t=>t.type='编程');
const originalBank=[...questions,...tasks].filter(q=>!(/^(?:gap|fillprog|v\d)/.test(q.id)));
const all=orderedBank([...questions,...tasks]);
const byId=new Map(all.map(q=>[q.id,q]));
const groups=[
['格式化输入输出习题','字符编码、格式控制与数据读取',/^2\.5/],['表达式求值习题','算术运算、类型转换与逻辑短路',/3\.8 习题/],['循环控制习题','嵌套循环、终止条件与统计',/^课件例题/],['循环应用习题','计算器、阶乘与次数限制',/^练习/],
['分支与数值计算习题','条件判断、多分支选择与级数',/^4\.5 习题第 [1-7] 题/],['枚举与递推习题','数位分解、因子求和与逆推',/^4\.5 习题第 (9|1[0-5]) 题/],
['矩阵运算习题','边框求和、转置、加法与乘法',/^11 月 5 日/],['函数与指针习题','数组、字符串与物探数据处理',/^11 月 23 日/],['类与对象习题','复数、矩阵与长方体',/^12 月 14 日/],['类的设计习题','字符串封装与统计属性',/^第 3 章第 29 页/],
['文件操作习题','字符与整行读写、二进制记录、成绩排序与字段提取',/^文件实训$/]
];
let store=Cloud.local();
let hide;
function notify(msg){
    const el=$('#message');
    el.textContent=msg;el.hidden=false;
    clearTimeout(hide);hide=setTimeout(()=>el.hidden=true,3000);
}
function save(){
    try{Cloud.saveLocal()}
    catch{notify('浏览器无法保存学习记录，请检查可用空间与网站权限。')}
}
function confirmAction(title,body,accept){
    const modal=$('#confirmBox');
    modal.querySelector('h2').textContent=title;
    modal.querySelector('p').textContent=body;
    modal.returnValue='';
    modal.onclose=()=>{if(modal.returnValue==='ok')accept()};
    modal.showModal();
}
function record(q,ok,answer,flush=true){
    const old=store.records[q.id]||{};
    store.records[q.id]={ok,answer,attempts:(old.attempts||0)+1,wrong:(old.wrong||0)+(ok?0:1),at:Date.now()};
    if(flush){save();afterAnswer(q);Joy.answered(q,ok,!!old.at)}
}
const passed=q=>store.records[q.id]?.ok;
const solved=list=>list.filter(passed).length;
const pct=(n,d)=>d?Math.round(100*n/d):0;
const meter=(n,d)=>`<div class="meter"><i style="width:${pct(n,d)}%"></i></div>`;
const solution=q=>q.options?q.options[q.answer]:[q.answer].flat()[0];
function correct(q,answer){
    if(q.options)return q.answer===answer;
    if(['gap105','gap115'].includes(q.id))return String(answer??'').replace(/\r/g,'').replace(/\n$/,'')===q.answer;
    const norm=s=>String(s).trim().replace(/\r/g,'').replace(/，/g,',').replace(/\s+/g,' ').replace(/\s*,\s*/g,',');
    const clean=s=>shortCode(q)?fragment(s):norm(s);
    return answer!=null&&[q.answer].flat().some(a=>clean(a)===clean(answer));
}
const sameOutput=(a,b,exact)=>{
    if(exact)return a.replaceAll('\r','').trimEnd()===b.replaceAll('\r','').trimEnd();
    const x=a.trim().split(/\s+/), y=b.trim().split(/\s+/);
    const decimal=/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i;
    return x.length===y.length&&x.every((v,i)=>{
        const e=y[i];
        if(v===e)return true;
        if(!decimal.test(v)||!decimal.test(e))return false;
        if(/^[+-]?\d+$/.test(v)&&/^[+-]?\d+$/.test(e))return BigInt(v)===BigInt(e);
        return Number.isFinite(+e)&&Number.isFinite(+v)&&Math.abs(+v-+e)<=1e-6+Number.EPSILON*Math.abs(+e);
    });
};
const heading=(label,title,desc='')=>`<div class="heading"><p class="kicker">${esc(label)}</p><h1>${esc(title)}</h1>${desc?`<p class="muted">${esc(desc)}</p>`:''}</div>`;
function code(src,active=0){
    if(!src)return '';
    const cm=CodeMirror.getMode({indentUnit:4},'text/x-c++src');
    const state=CodeMirror.startState(cm);
    const lines=src.trimEnd().split('\n').map((line,i)=>{
        const stream=new CodeMirror.StringStream(line);
        let html='';
        while(!stream.eol()){
            stream.start=stream.pos;
            const cls=cm.token(stream,state);
            if(stream.pos===stream.start)stream.next();
            html+=cls?`<span class="cm-${cls}">${esc(stream.current())}</span>`:esc(stream.current());
        }
        return `<span class="line ${i+1===active?'lit':''}"><em>${i+1}</em>${html}</span>`;
    });
    return `<pre class="code cm-s-default" tabindex="0">${lines.join('')}</pre>`;
}
function courseList(include=()=>true){
    return `<div class="course-list">${titles.map((title,i)=>{
        const n=i+1;if(!include(n))return '';
        const list=all.filter(q=>q.lesson===n);
        return `<a href="#lesson/${n}" class="course-row"><span class="number">${num(n)}</span>
        <div><h3>${title} ${[6,13].includes(n)?'<small class="focus">课件重点</small>':''}</h3><p class="muted">${brief[i]}</p></div>
        <div class="row-stat">${solved(list)} / ${list.length} 题${meter(solved(list),list.length)}</div></a>`
    }).join('')}</div>`;
}
function course(){
    app.innerHTML=`<div class="wrap page">${heading('课程学习','C++ 程序设计',`按课件顺序学习 ${titles.length} 讲。每讲都有知识梳理、逐页索引、程序跟读和按知识点归类的随堂练习。`)}
    <div class="actions">${btn('lesson/'+store.last,store.last===1?'开始第一讲':'继续第 '+store.last+' 讲','primary')}${btn('homework','习题')}${btn('lookup','查课件')}</div>${courseList()}</div>`;
}
function home(){
    const examples=Array.from({length:56},(_,index)=>{
        const i=index%titles.length;
        const lines=traces.find(t=>t.lesson===i+1).code.trim().split('\n');
        const start=lines.length>9?2:0;
        return '<pre>'+esc(lines.slice(start,start+10).join('\n'))+'</pre>';
    }).join('');
    app.innerHTML=`<section class="hero">
    <div class="stage"><div class="stone"></div><div class="reveal"><div class="ink" aria-hidden="true"><div class="scripts">${examples}</div></div></div></div>
    <div class="constellation" aria-label="按章节进入学习">${titles.map((t,i)=>`<a href="#lesson/${i+1}" class="pin" aria-label="第 ${i+1} 讲 ${t}"><i></i><div><span>第 ${num(i+1)} 讲</span><b>${t}</b></div></a>`).join("")}</div>
    <div class="intro"><h1><i>C++</i><span>程序设计</span></h1></div>
    <div class="herobottom"><div class="hero-stats"><p>${titles.length} 讲<span></span>${all.length} 道练习<span></span>${tasks.length} 道编程题</p><div>移动光圈，探索课程章节</div></div>
    <button id="scroll" aria-label="向下浏览课程"><i></i><span>浏览课程</span><span>轻触岩层查看章节 · 下滑浏览目录</span></button>
    <div class="actions">${btn('lesson/'+store.last,store.last===1?'开始学习':'继续学习','primary large')}${btn('exam','模拟自测','glass large')}</div></div></section>
    <section id="courses" class="wrap page">${heading('课程目录','跟着课件学编程')}<div class="actions">${btn('homework','习题')}${btn('lookup','查课件')}${btn('bank/read','读程序专项')}</div>${courseList()}</section>`;
    const hero=$('.hero'), stage=$('.stage'), mask=$('.reveal');
    $('#scroll').onclick=()=>$('#courses').scrollIntoView({behavior:reduced?'instant':'smooth'});
    const pins=Array.from(document.querySelectorAll('.pin'));
    const ink=$('.ink');
    let active,frame,x,y,tx,ty,armed;
    function revealCode(pin){
        if(pin){
            const title=pin.lastChild.getBoundingClientRect(), r=stage.getBoundingClientRect();
            const cx=title.left+title.width/2, cy=title.top+title.height/2;
            ink.style.setProperty('--cx',(cx-r.left)*stage.offsetWidth/r.width+'px');
            ink.style.setProperty('--cy',(cy-r.top)*stage.offsetHeight/r.height+'px');
            ink.style.setProperty('--rx',Math.ceil(title.width*.83+22)+'px');
            ink.style.setProperty('--ry',Math.ceil(title.height+30)+'px');
        }
        ink.classList.toggle('around',!!pin);
    }
    function hideLight(){select(null);ink.classList.remove('visible')}
    function select(pin){
        if(pin===active)return;
        active?.classList.remove('hot');
        active=pin;pin?.classList.add('hot');revealCode(pin);
    }
    function aim(px,py,instant=false){
        const r=stage.getBoundingClientRect();
        tx=(px-r.left)*stage.offsetWidth/r.width;ty=(py-r.top)*stage.offsetHeight/r.height;
        if(instant||reduced){cancelAnimationFrame(frame);x=tx;y=ty;light()}
        else if(!frame)light();
    }
    function center(pin,instant){
        select(pin);
        const b=pin.firstChild.getBoundingClientRect();
        aim(b.left+b.width/2,b.top+b.height/2,instant);
    }
    const reset=()=>{hideLight();const b=stage.getBoundingClientRect();aim(b.left+b.width*.7,b.top+b.height*.58,true)};
    pins.forEach(pin=>{
        pin.onfocus=()=>{if(pin.matches(':focus-visible'))center(pin)};
        pin.onblur=()=>{if(active===pin)select(null)};
        pin.onclick=e=>{
            if(e.detail && (armed===pin||pin!==active)){e.preventDefault();armed=null;center(pin)}
        };
    });
    addEventListener('resize',reset);
    function light(){
        x+=(tx-x)*.135;y+=(ty-y)*.135;
        mask.style.setProperty('--x',x+'px');mask.style.setProperty('--y',y+'px');
        if(Math.abs(x-tx)+Math.abs(y-ty)>.3)frame=requestAnimationFrame(light);
        else frame=0;
    }
    hero.onpointerdown=e=>{
        const pin=e.target.closest('.pin');
        armed=null;
        if(e.pointerType!=='mouse'&&pin){
            ink.classList.add('visible');
            if(pin!==active)armed=pin;
            center(pin);
        }
    };
    hero.onpointermove=e=>{
        if(e.pointerType!=='mouse')return;
        const pin=e.target.closest('.pin');
        ink.classList.add('visible');
        select(pin);
        aim(e.clientX,e.clientY);
    };
    hero.onpointerleave=e=>{if(e.pointerType==='mouse')hideLight()};
    const scroll=()=>{
        const fraction=Math.min(1,Math.max(0,scrollY/hero.offsetHeight));
        if(fraction>.04)hideLight();
        if(!reduced)stage.style.transform=`scale(${1+.28*fraction}) translateY(${8*fraction}%)`;
        $('header').classList.toggle('solid',scrollY>42);
    };
    reset();scroll();addEventListener('scroll',scroll,{passive:true});
    return ()=>{removeEventListener('resize',reset);removeEventListener('scroll',scroll);cancelAnimationFrame(frame)};
}
function summary(n){
    const lines=summaries[n-1].split('\n');
    let html='';
    while(lines.length){
        const l=lines.shift();
        if(l==='{{cursor}}'){html+='<section class="panel" id="record-demo"></section>';continue}
        if(l.startsWith('{{files ')){html+=FileCheck.links(l);continue}
        if(l==='{{bits}}'||l==='{{format}}'){
            html+='<section class="panel interactive-demo" id="'+(l==='{{bits}}'?'bits-lab':'format-lab')+'"></section>';
        }else if(l==='{{list}}'||l==='{{matrix}}'){
            html+=`<section class="panel lab" id="${l==='{{list}}'?'chain-lab':'matrix-lab'}"></section>`;
        }else if(l==='|'){
            let rows='';
            while(lines.length&&lines[0]!=='|'){
                const row=lines.shift().split(/ \|\| (?=(?:[^~]*~[^~]*~)*[^~]*$)/);
                rows+='<tr>'+row.map(v=>'<td>'+plain(v)+'</td>').join('')+'</tr>';
            }
            lines.shift();html+='<div class="table"><table>'+rows+'</table></div>';
        }else if(l.startsWith('~~~')){
            const list=[];
            while(lines.length&&lines[0]!=='~~~')list.push(lines.shift());
            lines.shift();html+=code(list.join('\n'));
        }else if(l.startsWith('## '))html+='<h2>'+esc(l.slice(3))+'</h2>';
        else if(l)html+=`<p class="${l.startsWith('@')?'muted':/^[>!]/.test(l)?'callout':''}">${plain(l.replace(/^[@!>\-] /,''))}</p>`;
    }
    return html;
}
function lesson(n,tab='summary'){
    if(!titles[n-1])return course();
    store.last=n;save();

    const samples=traces.filter(a=>a.lesson===n);
    const list=all.filter(a=>a.lesson===n);
    const steps=[['summary','知识梳理'],['pages','查阅课件'],['trace','逐行跟读 '+samples.length],['practice','随堂练习 '+list.length]];
    app.innerHTML=`<div class="wrap page"><div class="crumb"><a href="#course">课程目录</a> / ${inFourth(n)?'<a href="#chapter/4">第四章</a>':chapter(n)} / 第 ${num(n)} 讲</div>
    <div class="between"><h1>${titles[n-1]}</h1><select id="jump" aria-label="切换课程">${lessonOptions(n,false)}</select></div>
    <div class="tabs">${steps.map(([k,v])=>`<a href="#lesson/${n}/${k}" class="${tab===k?'on':''}">${v}</a>`).join('')}</div>
    <div id="lesson-content"></div></div>`;
    $('#jump').onchange=e=>location.hash='lesson/'+e.target.value;
    const box=$('#lesson-content');
    if(tab==='pages')return slideIndex(n,previous==='slides');
    if(tab==='trace')return tracePanel(samples,box,n);
    if(tab==='practice'){
        box.innerHTML=`<div class="between"><p>通过 ${solved(list)} / ${list.length} 题</p><div class="actions">${retryButton(n)}${btn('exam/lesson/'+n,'本讲自测','primary')}</div></div>`+rows(list,'lesson/'+n+'/practice')+`<div class="actions">${retryButton(n,true)}${btn('lesson/'+n,'回看知识点')}</div>`;
        return;
    }
    const demos=fourth.demos.filter(d=>d.lesson===n);
    const run=demos.length?`<h2>运行示例</h2><div class="actions">${demos.map(d=>btn('example/'+d.id,d.title)).join('')}${n===17?btn('q/c406','自己编写矩阵乘法','primary'):''}</div>`:'';
    box.innerHTML=`<article>${summary(n)}${run}${n===11?btn('hw/10','文件操作习题 · 11 题'):''}</article>`+`<div class="actions end">${btn('lesson/'+n+'/trace','逐行跟读','primary')}${btn('lesson/'+n+'/practice','开始练习')}${n<titles.length?btn('lesson/'+(n+1),'下一讲'):btn('exam/chapter/4','第四章自测')}</div>`;
    if($('#chain-lab'))listDemo($('#chain-lab'));
    if($('#matrix-lab'))matrixDemo($('#matrix-lab'));
    if(n===11)FileCheck.lesson();
    return studyArticle(n);
}
function tracePanel(samples,el,n){
    let s=0,i=0;
    el.innerHTML=`<div class="actions">${samples.map((t,k)=>`<button class="btn" data-sample="${k}">${esc(t.title)}</button>`).join('')}</div><div id="trace"></div>`;
    function draw(){
        const a=samples[s], step=a.steps[i];
        document.querySelectorAll('[data-sample]').forEach((b,k)=>b.classList.toggle('selected',k===s));
        $('#trace').innerHTML=`<div class="split trace"><div>${code(a.code,step[0])}</div><div class="panel">
        <span class="kicker">第 ${i+1} / ${a.steps.length} 步 · 行 ${step[0]}</span><h2>${esc(step[1])}</h2><p>${esc(step[2])}</p>
        <input type="range" aria-label="跟读进度" value="${i}" min="0" max="${a.steps.length-1}">
        <div class="actions"><button class="btn" id="prev" ${!i?'disabled':''}>上一步</button><button id="next" class="btn primary">${i===a.steps.length-1?'重新跟读':'下一步'}</button></div>
        <div class="end">${btn('lesson/'+n+'/practice','练习这一讲')}</div></div></div>`;
        const pane=$('#trace .code'),lit=pane.querySelector('.lit');
        if(lit)pane.scrollTop=lit.getBoundingClientRect().top-pane.getBoundingClientRect().top-pane.clientHeight*.42;
        $('#prev').onclick=()=>{i--;draw()};$('#next').onclick=()=>{i=(i+1)%a.steps.length;draw()};
        $('#trace input').onchange=e=>{i=+e.target.value;draw()};
    }
    el.onclick=e=>{if(e.target.dataset.sample!=null){s=+e.target.dataset.sample;i=0;draw()}};
    draw();
}



const empty=msg=>`<p class="panel muted empty">${esc(msg)}</p>`;
const lessonOptions=(n,any=true)=>(any?`<option value="0">全部课程</option><option value="-4" ${n===-4?'selected':''}>第四章 · 静态成员与友元</option>`:'')+titles.map((t,i)=>`<option value="${i+1}" ${n===i+1?'selected':''}>${num(i+1)} · ${t}</option>`).join('');
const missed=q=>passed(q)===false;
const marked=q=>store.marks.includes(q.id);
let trail=[],backTo='bank',filter={},backScroll=0;
function practiceTopic(q){
    const title=topicOf.get(q.id)||titles[q.lesson-1];
    return `<a class="topic-link" href="#lesson/${q.lesson}"><span>第 ${q.lesson} 讲</span> · ${esc(title)}</a>`;
}
function rows(list,back){
    trail=list;backTo=back;
    return list.map((q,i)=>`${back.startsWith("lesson/")&&topicOf.get(q.id)!==topicOf.get(list[i-1]?.id)?`<h3 class="concept">${esc(topicOf.get(q.id))}</h3>`:""}<div class="bank-row"><a href="#q/${q.id}" class="qrow">
    <small>${typeName(q.type)}</small><div><b>${marked(q)?'★ ':''}${esc(q.title)}</b></div>
    <span class="${passed(q)?'ok':missed(q)?'bad':'muted'}">${passed(q)?'已通过':missed(q)?'待订正':'未作答'}</span></a>${practiceTopic(q)}</div>`).join('')||empty('暂无题目，可调整筛选或继续学习。');
}
function homework(){
    app.innerHTML=`<div class="wrap page">${heading('专项练习','习题','选择知识主题，查看练习内容与完成进度。')}
    <div class="actions">${btn('q/c406','友元矩阵乘法','primary')}${btn('exam','专项小测')}${btn('course','课程目录')}</div>
    ${groups.map(([t,sub,reg],i)=>{
        const list=originalBank.filter(q=>reg.test(q.source));
        return `<a href="#hw/${i}" class="course-row"><span class="number">${num(i+1)}</span><div><h3>${t}</h3><p class="muted">${sub}</p></div><div class="row-stat">${solved(list)} / ${list.length} 题${meter(solved(list),list.length)}</div></a>`;
    }).join('')}</div>`;
}
function bank(mode,arg,restore,sub){
    const hw=mode==='hw'?groups[Number(arg)]:null,err=mode==='mistakes',prog=arg==='code',rd=arg==='read';
    const ch4=mode==='bank'&&sub==='4',fill=arg==='complete';
    const extra=parts.find(p=>encodeURIComponent(p.type)===arg)?.type||'';
    const route=ch4?(prog?'bank/code/4':rd?'bank/read/4':'bank/all/4'):hw?'hw/'+Number(arg):err?'mistakes':prog?'bank/code':rd?'bank/read':fill?'bank/complete':extra?'bank/'+arg:'bank';
    const f=restore&&filter.route===route?filter:{route,type:prog?'编程':rd?'读程序':fill?'补充程序':extra,status:'',query:'',n:ch4?-4:0};
    filter=f;
    const base=hw?originalBank.filter(q=>hw[2].test(q.source)):err?all.filter(missed):all;
    app.innerHTML=`<div class="wrap page">${hw?'<a href="#homework" class="crumb">习题</a>':''}
    ${heading(hw?hw[1]:err?'复习':'专项练习',hw?hw[0]:err?'错题本':prog?'编程实战':rd?'看程序写结果专项':fill?'补充程序专项':'练习题库',err?'只列出最近一次没答对的题，订正后会自动移出。':prog?'在浏览器中编写并运行 C++17，逐组核对结果。':'按知识点练习，提交后查看答案和解析。')}
    <div class="actions filters"><input class="search" id="search" aria-label="搜索题目" placeholder="搜索知识点、题目或代码" value="${esc(f.query)}">
    <select id="scope" aria-label="课程">${lessonOptions(f.n)}</select>
    ${!prog&&!rd&&!fill?`<select id="type" aria-label="题型"><option value="">全部题型</option>${parts.map(({type:t,label})=>`<option value="${t}" ${t===f.type?'selected':''}>${label}</option>`).join('')}</select>`:''}
    <select id="status" aria-label="作答情况"><option value="">全部状态</option>${(err?['已收藏']:['未作答','已通过','待订正','已收藏','曾错过']).map(t=>`<option ${t===f.status?'selected':''}>${t}</option>`).join('')}</select></div>
    <div class="between"><p id="count" class="muted"></p><div class="actions">${btn('homework','习题')}${!fill?btn('bank/complete','补充程序专项'):''}${!rd?btn('bank/read','看程序写结果'):''}${(rd||prog||fill)?btn('bank','全部题目'):''}</div></div>
    <div id="matches"></div></div>`;
    const refresh=()=>{
        f.n=+$('#scope').value;f.query=$('#search').value;f.status=$('#status').value;f.type=$('#type')?.value??f.type;
        const list=base.filter(q=>inScope(f.n,q)&&(!f.type||q.type===f.type)&&
            [topicOf.get(q.id),q.question,q.title,q.code,titles[q.lesson-1],chapter(q.lesson)].join(' ').toLowerCase().includes(f.query.trim().toLowerCase())&&
            (!f.status||({'已收藏':marked(q),'待订正':missed(q),'已通过':passed(q),'未作答':!store.records[q.id],'曾错过':store.records[q.id]?.wrong})[f.status]));
        $('#count').textContent=`共 ${list.length} 题 · 已通过 ${solved(list)} 题`;
        $('#matches').innerHTML=rows(list,route);
    };
    $('.filters').oninput=refresh;refresh();
}
const written=a=>a!=null&&String(a).trim()!=='';
const answerText=(q,a)=>!written(a)?'未作答':q.options?q.options[a]:a;
function promptHTML(q,exam=false){
    const tag=`<div class="kicker question-meta"><span>${esc(typeName(q.type))}</span>${exam?"":practiceTopic(q)}</div>`;
    return tag+(exam?'':'<h2>'+esc(q.title)+'</h2>')+'<p class="stem">'+esc(q.question)+'</p>'+(q.type==='补充程序'?renderBlank(q):code(q.code));
}
function inputs(q,v,change){
    const box=$('#answers');
    if(q.options){
        box.innerHTML=q.options.map((o,i)=>`<button aria-pressed="${i===v}" class="choice ${v===i?'selected':''}"><span>${String.fromCharCode(65+i)}</span>${esc(o)}</button>`).join('');
        Array.from(box.children).forEach((b,i)=>b.onclick=()=>{
            for(const e of box.children){e.classList.toggle('selected',e===b);e.setAttribute('aria-pressed',e===b)}
            change(i);
        });
    }else{
        box.innerHTML=`<textarea rows="${q.type==='读程序'?4:2}" aria-label="你的答案" spellcheck="false" placeholder="${q.type==='读程序'?'按程序的实际输出填写':q.type==='补充程序'?'填入缺少的代码':'输入答案'}">${esc(v)}</textarea>`;
        box.firstChild.oninput=e=>change(e.target.value);
    }
}
function review(q,a){
    const ok=correct(q,a);
    return `<div class="feedback ${ok?'pass':'fail'}"><b class="${ok?'ok':'bad'}">${ok?'回答正确':written(a)?(q.type==='补充程序'?'与收录的写法不符':'回答有误'):'未作答'}</b>
    ${ok?'':`<p>你的答案　<code>${esc(answerText(q,a))}</code></p>`}<p>参考答案　<code>${esc(solution(q))}</code></p><p>${esc(q.analysis)}</p>${q.type==='补充程序'?blankReview(q,a,ok):''}
    <a class="link" href="#lesson/${q.lesson}">回看第 ${q.lesson} 讲 · ${titles[q.lesson-1]}</a></div>`;
}
function question(q,retrying=false){
    if(!q)return bank('bank');
    if(!trail.includes(q)){trail=all.filter(t=>t.type===q.type);backTo=q.tests?'bank/code':'bank';backScroll=0}
    const i=trail.indexOf(q);
    const next=retrying?retryNext(q,i):trail[i+1]?btn('q/'+trail[i+1].id,'下一题'):btn(backTo,'返回列表');
    app.innerHTML=`<div class="wrap page ${q.tests?'wide':'narrow'}"><div class="between qnav"><a href="#${backTo}">${retrying?"← 返回第 "+q.lesson+" 讲":"返回列表"}</a><div class="actions">
    <button class="btn" id="mark">${marked(q)?'★ 已收藏':'☆ 收藏'}</button>${i?btn((retrying?'review/'+q.lesson+'/':'q/')+trail[i-1].id,'上一题'):''}
    <small>${retrying?"错题重练 · ":""}${i+1} / ${trail.length}</small>${next}</div></div><div id="task"></div></div>`;
    $('#mark').onclick=e=>{
        if(marked(q))store.marks=store.marks.filter(id=>id!==q.id);else store.marks.push(q.id);
        e.currentTarget.textContent=marked(q)?'★ 已收藏':'☆ 收藏';save();
    };
    if(q.tests)return coding(q);
    let answer;
    $('#task').innerHTML=`<div class="panel">${promptHTML(q)}<div id="answers"></div>
    <div class="actions"><button class="btn primary" id="submit">提交答案</button><small id="past">${store.records[q.id]?`已练习 ${store.records[q.id].attempts} 次`:''}</small></div><div id="feedback" aria-live="polite"></div></div>`;
    inputs(q,null,a=>answer=a);
    $('#submit').onclick=()=>{
        if(!written(answer))return notify('请先作答');
        record(q,correct(q,answer),answer);
        document.querySelectorAll('#answers button,#answers textarea').forEach((b,k)=>{b.disabled=true;if(q.options&&k===q.answer)b.classList.add('right-choice')});
        $('#submit').hidden=$('#past').hidden=true;
        $('#feedback').innerHTML=review(q,answer)+`<div class="actions"><button id="redo" class="btn">再练一次</button>${next}${retrying?'':retryButton(q.lesson)}</div>`;
        $('#redo').onclick=()=>{question(q,retrying);window.scrollTo(0,0)};
        $('#feedback').scrollIntoView({block:'nearest',behavior:reduced?'instant':'smooth'});
    };
}


const output=s=>`<pre class="output">${esc(s||'（空）')}</pre>`;
let worker;
function coding(q){
    const check=['a10','a11','a12'].indexOf(q.id);
    $('#task').innerHTML=`<div class="split coding"><div class="panel statement">${promptHTML(q)}
    ${q.fileTask?'<h3>样例</h3>'+FileCheck.fixture(q,q.tests[0]):'<h3>样例输入</h3>'+output(q.tests[0][0])+'<h3>期望输出</h3>'+output(q.tests[0][1])}
    ${q.fileTask?FileCheck.rule(q):q.demo?'<p class="muted">可直接运行或改写。例程只保存草稿，不计入答题成绩。</p>':`<p class="muted">${q.exact?'按格式比较输出，忽略末尾空白。':'按空白分隔比较，小数允许 10⁻⁶ 绝对误差。'} 提交会运行 ${q.tests.length} 组测试。解题方法请对照解析检查。</p>`}
    ${check<0?'':`<p class="callout">${plain(rechecks[check].slice(2))}</p>`}
    <details><summary>解题提示</summary><p>${esc(q.hint)}</p></details>
    <details><summary>${q.demo?'例程解析':'参考代码与解析'}</summary><p>${esc(q.analysis)}</p>${q.demo?'':code(q.solution)}</details>
    <a class="link" href="#lesson/${q.lesson}">第 ${q.lesson} 讲 · ${titles[q.lesson-1]}</a></div>
    <div class="panel workbench"><div class="between"><b>main.cpp　<small>C++17</small></b><button class="btn" id="reset">恢复模板</button></div>
    <div id="editor"></div><div class="actions"><button class="btn" id="run">▷ 运行</button><button class="btn primary" id="grade">提交判题</button>
    <button class="btn" id="stop" hidden>停止</button><small id="draft"></small></div>
    ${q.fileTask?FileCheck.custom(q):""}
    <label ${q.fileTask&&!q.tests[0][0]?"hidden":""}>${q.fileTask?"键盘输入":"自定义输入"} <small>仅用于运行</small><textarea id="stdin" spellcheck="false" rows="3">${esc(q.tests[0][0])}</textarea></label>
    <div id="console" role="status">首次运行加载约 26 MB 编译器，支持分块缓存。Ctrl + Enter 运行，代码保存在当前浏览器。${q.fileTask?"使用题目指定的文件名，不带路径。运行后可预览和下载文件。提交时使用系统测试数据。":"支持标准输入输出，不支持本机文件和异常抛出。"}</div>${q.demo?'':'<div id="after-answer"></div>'}</div></div>`;
    if(q.demo){$('#grade').hidden=true;$('#reset').textContent='还原例程'}
    const editor=CodeMirror($('#editor'),{value:store.drafts[q.id]??q.starter,lineNumbers:true,mode:'text/x-c++src',indentUnit:4,tabSize:4,matchBrackets:true,autoCloseBrackets:true,lineWrapping:true,extraKeys:{'Ctrl-Enter':()=>run(false),'Cmd-Enter':()=>run(false),'Tab':cm=>cm.somethingSelected()?cm.indentSelection('add'):cm.replaceSelection('    '),'Esc':()=>$('#run').focus()}});
    const out=$('#console');
    let busy=false,timer,current=-1;
    editor.on('change',()=>{store.drafts[q.id]=editor.getValue();save();$('#draft').textContent='草稿已保存';if(!busy)out.textContent='代码已修改，请重新运行。'});
    $('#reset').onclick=()=>confirmAction('恢复模板？','本题的当前草稿会被覆盖。',()=>editor.setValue(q.starter));
    function state(v){
        busy=v;editor.setOption('readOnly',v);
        $('#stdin').disabled=$('#run').disabled=$('#grade').disabled=$('#reset').disabled=v;
        if($('#fileInput'))$('#fileInput').disabled=v;
        $('#stop').hidden=!v;clearTimeout(timer);
    }
    function stop(msg){
        worker?.terminate();worker=null;state(false);out.textContent=msg;
    }
    function run(grade){
        if(q.demo)grade=false;
        if(busy)return;
        const source=editor.getValue();
        if(!source.trim())return notify('请先编写代码');
        if(source.length>100000)return notify('请将代码控制在 10 万字符以内。');
        const inputs=grade?q.tests.map(t=>t[0]):[$('#stdin').value];
        let files;
        if(q.fileTask){
            try{files=grade?q.tests.map(t=>t[2]):[FileCheck.input(q,inputs[0])]}
            catch(e){out.textContent=e.message;return}
        }
        current=-1;state(true);
        out.textContent='准备编译器…';
        const watch=ms=>{clearTimeout(timer);timer=setTimeout(()=>{
            if(current>=0&&grade)record(q,false,'运行超时');
            stop(current>=0?`第 ${current+1} 组运行超时，请检查循环终止条件和递归出口。输入为\n${inputs[current]}`:'加载或编译超时，请检查网络和浏览器内存后重试。');
        },ms)};
        watch(205000);
        try{worker??=new Worker('judge.js?v=15',{type:'module'})}catch(e){return stop('加载失败，请用新版浏览器打开网站。'+e.message)}
        worker.onerror=e=>stop('判题器加载失败，请刷新后重试。'+e.message);
        worker.onmessage=({data:d})=>{
            if(d.type==='status'){
                if(d.name==='loading')watch(205000);
                if(d.name==='loading')out.textContent='加载编译器… '+Math.max(0,Math.min(100,d.value||0))+'%';
                if(d.name==='compiling'){watch(55000);out.textContent='编译中…'}
                if(d.name==='running'){current=d.value;watch(4500);out.textContent=`运行测试 ${current+1} / ${inputs.length}`}
                return;
            }
            state(false);
            if(d.type==='systemError')return stop('判题环境暂不可用，请用新版浏览器重试。'+d.error);
            if(d.type==='compileError'){
                if(grade)record(q,false,'编译未通过');
                const line=/main.cpp:(\d+):(\d+): (?:fatal )?error/.exec(d.diagnostics);
                const reason=[[/expected ';'/,'检查该行和上一行末尾的分号。'],[/undeclared identifier/,'检查变量名、声明位置与命名空间。'],[/expected '}'/,'检查花括号是否成对。'],[/no matching function/,'核对函数参数的个数和类型。'],[/undefined symbol/,'检查函数是否有定义以及 main 的拼写。']].find(([r])=>r.test(d.diagnostics))?.[1];
                out.innerHTML=`<b class="bad">编译未通过</b> ${reason||'先处理第一条错误，再重新运行。'} ${line?`<button class="link" id="locate">定位第 ${line[1]} 行</button>`:''}${output(d.diagnostics)}`;
                if(line)$('#locate').onclick=()=>{editor.setCursor(+line[1]-1,+line[2]-1);editor.focus()};
                return;
            }
            let count=0;
            const downloads=[];
            const cases=d.results.map((r,i)=>{
                const {out:actual,err,code:rc}=r;
                if(q.fileTask){
                    const issue=grade?FileCheck.problem(q,i,r):rc?'程序运行出错':'';
                    if(!issue)count++;
                    const header=(grade?'测试 '+(i+1)+' · ':'')+(issue||(grade?'通过':'运行结果'));
                    return '<details '+(!grade||issue?'open':'')+'><summary class="'+(issue?'bad':'ok')+'">'+esc(header)+'</summary>'+
                        (grade?FileCheck.fixture(q,q.tests[i]):'')+'<h3>实际结果</h3>'+
                        FileCheck.result(q,r,files[i],downloads)+(err?output(err):'')+'</details>';
                }
                const expected=q.tests[i][1];
                const ok=rc===0&&(!grade||sameOutput(actual,expected,q.exact));
                if(ok)count++;
                return `<details ${!ok||!grade?'open':''}><summary class="${ok?'ok':'bad'}">${grade?'测试 '+(i+1)+' · ':''}${rc?'运行出错':!grade?'运行结果':ok?'通过':'输出不符'}</summary>
                输入${output(inputs[i])}${grade?'期望输出'+output(expected):''}实际输出${output(actual)}${err?output(err):''}</details>`;
            }).join('');
            if(grade)record(q,count===inputs.length,count+'/'+inputs.length);
            out.innerHTML=(grade?`<b class="${count===inputs.length?'ok':'bad'}">通过 ${count} / ${inputs.length} 组测试</b>`:'')+cases+(d.warnings?`<details><summary>编译提示</summary>${output(d.warnings)}</details>`:'');
            if(q.fileTask)FileCheck.bind(out,downloads);
        };
        worker.postMessage({source,inputs,files});
    }
    $('#run').onclick=()=>run(false);$('#grade').onclick=()=>run(true);$('#stop').onclick=()=>stop('已停止运行。');
    return ()=>{if(busy)stop('');if(worker){worker.onmessage=worker.onerror=null}};
}
const duration=s=>num(Math.floor(s/60))+':'+num(s%60);
const date=t=>new Date(t).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'});
const testLabel=t=>/^平时测验 1/.test(t)?'基础语法与运算小测':/^平时测验 2/.test(t)?'数组、函数与指针小测':t;
function exam(scope){
    if(!Number.isInteger(scope))scope=0;
    app.innerHTML=`<div class="wrap page">${heading('模拟自测','检验学习成果','按题型组卷，或选择一讲练习。交卷后查看题型得分、各讲正确率和逐题解析。')}
    ${store.exam?`<div class="between panel"><b>未完成 · ${esc(testLabel(store.exam.title))}</b>${btn('paper','继续答题','primary')}</div>`:''}
    ${!scope?coverCard():btn("exam","全课程期末模拟卷")}<div class="split setups"><div class="panel"><h2>分讲自测</h2><p class="muted">随机抽取非编程题，包含补充程序。每题等分，满分 100 分。题量不足则取全部可用题。</p>
    <label>出题范围<select id="scope">${lessonOptions(scope)}</select></label>
    <label>题目数量<select id="amount"><option>10</option><option>20</option><option>30</option><option>40</option><option value="999">全部</option></select></label><p id="available" class="muted"></p>
    <button class="btn primary" id="start">开始自测</button></div>
    <div class="panel quiz-picker"><h2>专项小测</h2><p class="muted">每组题目固定，适合重复练习。提交后查看得分和解析。</p>
    <button class="choice" id="first">基础语法与运算<small>4 题</small></button>
    <button class="choice" id="second">数组、函数与指针<small>28 题</small></button>
    <a class="link" href="#progress">查看历次成绩</a></div></div></div>`;
    function available(){
        const n=+$('#scope').value;
        const pool=questions.filter(q=>eligible(q)&&inScope(n,q));
        $('#available').textContent='本次抽取 '+Math.min(pool.length,+$('#amount').value)+' / '+pool.length+' 题';
    }
    $('#scope').onchange=$('#amount').onchange=available;available();
    if(!scope)wireCover(begin);
    function begin(title,list,orig=false,weights=null){
        if(!list.length)return notify('当前范围没有可用题目。');
        const go=()=>{
            store.exam={title,mock:!!weights,ids:list.map(q=>q.id),weights:weights||list.map((q,i)=>!orig?100/list.length:i<10?3:i<15?2:i<23?3:i===23?6:i<26?8:7),answers:{},start:Date.now(),pos:0};save();location.hash='paper';
        };
        if(store.exam)confirmAction('开始新测验？','未交卷的答题记录将被替换。',go);else go();
    }
    $('#first').onclick=()=>begin('基础语法与运算小测',questions.slice(0,4));
    $('#second').onclick=()=>begin('数组、函数与指针小测',questions.slice(4,32),true);
    $('#start').onclick=()=>{
        const n=+$('#scope').value;
        const pool=shuffle(questions.filter(q=>eligible(q)&&inScope(n,q)));
        begin(n===-4?'第四章 · 静态成员与友元':n?'第 '+n+' 讲 · '+titles[n-1]:'全课程自测',pool.slice(0,+$('#amount').value));
    };
}
function report(at){
    const t=store.history.find(x=>x.at===at);
    if(!t)return progress();
    const list=t.ids.map(id=>byId.get(id)),good=q=>t.verdicts?.[t.ids.indexOf(q.id)]??correct(q,t.answers[q.id]);
    const groups=Array.from(new Set(list.map(q=>q.lesson))).map(n=>{
        const section=list.filter(q=>q.lesson===n),yes=section.filter(good).length;
        return {n,yes,len:section.length};
    }).sort((a,b)=>a.yes/a.len-b.yes/b.len);
    app.innerHTML=`<div class="wrap page narrow">${heading(testLabel(t.title),t.score+' / 100 分',`答对 ${t.hits} / ${list.length} 题　·　用时 ${duration(t.seconds)}　·　${date(at)}`)}
    <div class="actions">${btn('exam','再次自测','primary')}${groups.length===1?retryButton(groups[0].n):''}${btn('mistakes','订正错题')}${btn('progress','学习记录')}</div>
    ${scoreBreakdown(t,list,good)}<h2>分讲正确率</h2>${groups.map(({n,yes,len})=>`<a class="between stat" href="#lesson/${n}"><span>${num(n)} · ${titles[n-1]}</span><span class="${yes===len?'ok':'bad'}">${yes} / ${len}　${pct(yes,len)}%</span></a>`).join('')}
    <h2>逐题解析</h2>${list.map((q,i)=>`<details class="ref" ${good(q)?'':'open'}><summary><span class="${good(q)?'ok':'bad'}">${esc(q.title)}</span><small>${good(q)?+t.weights[i].toFixed(2):0} 分</small></summary>
    ${promptHTML(q)}${q.options?q.options.map((s,k)=>`<p>${String.fromCharCode(65+k)}. ${esc(s)}</p>`).join(''):''}${q.tests?programReview(q,t):review(q,t.answers[q.id])}${btn('q/'+q.id,'重练本题')}</details>`).join('')}</div>`;
}
function progress(){
    const done=all.filter(q=>store.records[q.id]);
    app.innerHTML=`<div class="wrap page">${heading('学习记录','已通过 '+solved(all)+' / '+all.length+' 题',Cloud.logged()?'以每题最近一次提交为准。登录后自动同步，可在账号页查看状态。':'游客进度仅保存在当前浏览器。注册时可带上已有记录，也可以导出备份。')}
    ${meter(solved(all),all.length)}<div class="stats">${[['已作答',done.length],['作答正确率',pct(solved(done),done.length)+'%'],['编程通过',solved(tasks)+' / '+tasks.length],['待订正',all.filter(missed).length]].map(([k,v])=>`<div><small>${k}</small><b>${v}</b></div>`).join('')}</div>
    <div class="actions">${btn('account',Cloud.logged()?'账号与同步':'登录与同步')}${btn('mistakes','错题本','primary')}${btn('exam','模拟自测')}${btn('marks','我的收藏 '+store.marks.length)}<button class="btn" id="joySwitch"></button></div>
    ${Cloud.backupPanel()}<h2>最近 30 次自测</h2>${store.history.map(t=>`<a href="#report/${t.at}" class="between stat"><span>${esc(testLabel(t.title))} <small>${date(t.at)}</small></span><b>${t.score} 分</b></a>`).join('')||empty('完成自测后，在这里查看分数与各讲正确率。')}
    <h2>各讲通过情况</h2>${courseList()}</div>`;
    Joy.switcher();Cloud.tools();
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let cleanup,previous;
const burger=$('.hamburger');
function menu(open){burger.setAttribute('aria-expanded',open);$('#menu').classList.toggle('open',open)}
burger.onclick=()=>menu(!$('#menu').classList.contains('open'));
$('header').addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
document.addEventListener('click',rememberOrigin);
function render(){
    Joy.onPage();
    const [page='home',arg,sub]=location.hash.slice(1).split('/');
    const restore=(previous==='q'||previous==='review')&&location.hash==='#'+backTo;
    if(page==='q'&&previous!=='q')backScroll=scrollY;
    if(page==='retry')backScroll=0;
    cleanup?.();cleanup=null;menu(false);
    const start=!page||page==='home';
    document.body.classList.toggle('home',start);$('header').classList.toggle('solid',!start);
    const active=({slides:'course',review:'course',retry:'course',chapter:'course',example:'course',lesson:'course',lookup:'course',homework:'bank',hw:'bank',marks:'bank',paper:'exam',report:'exam',q:byId.get(arg)?.tests?'bank/code':'bank'})[page]||((page==='bank'&&arg==='code')?'bank/code':page);
    document.querySelectorAll('header a').forEach(a=>a.classList.toggle('active',a.hash==='#'+active));
    window.scrollTo(0,0);
    switch(page){
        case 'course':course();break;
        case 'chapter':arg==='4'?fourthOverview():course();break;
        case 'example':cleanup=fourthExample(arg);break;
        case 'lesson':cleanup=lesson(+arg,sub);break;
        case 'slides':cleanup=readDeck(+arg,+sub);break;
        case 'retry':retryLesson(+arg);break;
        case 'review':cleanup=reviewRun(+arg,sub);break;
        case 'lookup':lookup();break;
        case 'homework':homework();break;
        case 'marks':app.innerHTML=`<div class="wrap page">${heading('学习记录','我的收藏')}${rows(all.filter(marked),'marks')}</div>`;break;
        case 'hw':case 'mistakes':case 'bank':bank(page,arg,restore,sub);break;
        case 'q':cleanup=question(byId.get(arg));break;
        case 'exam':exam(arg==='chapter'&&sub==='4'?-4:+sub);break;
        case 'paper':if(store.exam)store.exam.title=testLabel(store.exam.title);cleanup=paper();break;
        case 'report':report(+arg);break;
        case 'account':history.replaceState(null,'','#progress');progress();Cloud.account();break;
        case 'progress':progress();break;
        default:cleanup=home();
    }
    if(page!=='example'&&!byId.get(page==='review'?sub:arg)?.tests&&worker){worker.terminate();worker=null}
    document.title=(start?'C++ 程序设计':$('#app h1,#app h2')?.textContent||'C++ 程序设计')+' · Z·Axis';
    previous=page;
    if(restore)window.scrollTo(0,backScroll);
}
history.scrollRestoration='manual';
addEventListener('hashchange',render);Cloud.init();render();
