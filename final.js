'use strict';
// 题量中只有单选 20 题为已知信息。各类分值是模拟练习的默认设置。
const parts=[
    {type:'选择',label:'选择',count:20,points:20},
    {type:'填空',label:'填空',count:10,points:20},
    {type:'判断',label:'判断',count:10,points:10},
    {type:'补充程序',label:'补充程序',count:5,points:15},
    {type:'读程序',label:'看程序写结果',count:5,points:15},
    {type:'编程',label:'编程',count:2,points:20}
];
function typeName(t){return parts.find(p=>p.type===t)?.label||t}
const originalOnly=new Set(['q003','q006','q029']);
const eligible=q=>!originalOnly.has(q.id);
// 同一段作业在不同题型出现时，一张模拟卷只保留一道。
const pairs={file01:'a26',ioCount:'file08',ioCopy:'file07',ioSkip:'file11',ioSort:'file10',ioAvg:'file09',q050:'h01',q051:'h03',q052:'h04',q063:'h09',q064:'h16',q065:'h49',q066:'h05',q067:'h07',q068:'h10',q069:'h47',q070:'h28'};
function topicKey(q){return pairs[q.id]||q.id}
function shuffle(a){
    for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
    return a;
}
function buildPaper(counts,bank,previous=[]){
    const sections=parts.map(p=>shuffle(bank.filter(q=>eligible(q)&&q.type===p.type)));
    const used=new Set(),seen=new Set(previous),frequency=Array(19).fill(0);
    const list=[],weights=[];
    for(const [k,p] of parts.entries()){
        const pool=sections[k], covered=new Set();
        for(let i=0;i<counts[k];i++){
            let pick=null, best=Infinity;
            for(const q of pool){
                if(used.has(topicKey(q)))continue;
                // 两道编程分别侧重过程设计和类与对象。
                const outside=p.type==='编程'&&(i===0?q.lesson>=12:i===1?q.lesson<12:false);
                const rank=(outside?10000:0)+(covered.has(q.lesson)?1000:0)+frequency[q.lesson]*2+(seen.has(q.id)?1:0);
                if(rank<best){pick=q;best=rank}
            }
            if(!pick)throw Error(typeName(p.type)+'可抽题数不足，请减少题量。');
            used.add(topicKey(pick));frequency[pick.lesson]++;covered.add(pick.lesson);
            list.push(pick);weights.push(p.points/counts[k]);
        }
    }
    return {list,weights};
}
function coverCard(){
    return `<section class="panel mock"><div class="between"><div><p class="kicker">全课程 · 18 讲</p>
    <h2>期末模拟卷</h2></div><div class="mock-total"><b id="qty">52</b> 题　/　100 分</div></div>
    <div class="distribution">${parts.map((p,i)=>`<label><span>${p.label}</span><strong>${!i?p.count:`<input class="amount" id="amount-${i}" type="number" inputmode="numeric" min="1" max="${p.type==='编程'?5:Math.min(30,all.filter(q=>q.type===p.type&&eligible(q)).length)}" value="${p.count}" required aria-label="${p.label}题量">`} <em>题</em></strong><small>共 ${p.points} 分</small></label>`).join('')}</div>
    <p class="muted">选择题固定 20 道。其余题量可直接修改，各题型总分为模拟设置，组内均分。编程题交卷时自动编译，全部测试通过得分。</p>
    <div class="actions"><button class="btn primary" id="mock">生成期末模拟卷</button><button class="btn" id="defaults">恢复默认题量</button>${btn('bank/complete','补充程序专项')}${btn('progress','历次成绩')}</div></section>`;
}
function wireCover(begin){
    const controls=Array.from(document.querySelectorAll('.amount'));
    const counts=()=>[20,...controls.map(e=>e.valueAsNumber)];
    function show(){
        const bad=controls.find(e=>!e.validity.valid);
        $('#qty').textContent=bad?'—':counts().reduce((a,b)=>a+b,0);
        return bad;
    }
    controls.forEach(e=>e.oninput=show);
    $('#defaults').onclick=()=>{controls.forEach((e,i)=>e.value=parts[i+1].count);show()};
    $('#mock').onclick=()=>{
        const bad=show();if(bad)return bad.reportValidity();
        const prev=store.history.find(t=>t.mock);
        try{
            const {list,weights}=buildPaper(counts(),all,prev?.ids);
            begin('期末模拟卷',list,false,weights);
        }catch(err){notify(err.message)}
    };
}
// 仅比较补空所需的 C++ 词法片段，保留 ++、字面量及标识符边界。
function fragment(s){
    return JSON.stringify(String(s).match(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|[a-zA-Z_]\w*|(?:\d+\.?\d*|\.\d+)(?:[Ee][+-]?\d+)?[uUlLfF]*|<<=|>>=|\+\+|--|->|::|<<|>>|&&|\|\||[+\-*\/%=!<>^&|]=|[^\s]/g)||[]);
}
function shortCode(q){return q.type==='补充程序'||['h49','h50','q024','q025'].includes(q.id)}
function completed(q,a){return q.code.replace('__BLANK__',()=>a)}
function blankReview(q,a,ok){
    return (ok||!written(a)?'':'<p>按题干限定的写法比对。其他等价表达式可能未收录，可对照完整程序核查。</p>')+
        '<details><summary>查看补全后的程序和输出</summary>'+code(completed(q,solution(q)))+'输出'+output(q.output)+'</details>';
}
function renderBlank(q){
    return code(q.code).replace('__BLANK__','<mark class="blank">　待补　</mark>')+
        '<small class="hint">只填高亮处，按题干限定的写法作答。忽略词与词之间的多余空格，区分大小写。</small>';
}
function scoreBreakdown(t,list,good){
    const sections=parts.map(p=>{
        let count=0,yes=0,score=0,max=0;
        list.forEach((q,i)=>{if(q.type===p.type){
            count++;max+=t.weights[i];
            if(good(q)){yes++;score+=t.weights[i]}
        }});
        if(!count)return '';
        const link=p.type==='编程'?'bank/code':p.type==='读程序'?'bank/read':p.type==='补充程序'?'bank/complete':'bank/'+encodeURIComponent(p.type);
        return `<a href="#${link}" class="stat by-type"><b>${p.label}</b><small>答对 ${yes} / ${count}</small>${meter(yes,count)}<strong class="${yes===count?'ok':'bad'}">${+score.toFixed(1)} / ${+max.toFixed(1)} 分</strong></a>`;
    }).join('');
    return `<h2>各题型得分</h2>${sections}<p class="muted">点击题型可进入专项练习。分数按未舍入的权重相加后取一位小数。</p>`;
}


// 一次只编译一题，复用编译器；超时或切换页面即释放。环境错误不写入成绩。
function examRunner(){
    let w=null,interrupt;
    function close(){if(interrupt)interrupt();w?.terminate();w=null}
    function run(q,source,sample,status){
        return new Promise((resolve,reject)=>{
            let timer,idx=-1;
            function done(result,error,discard=false){
                clearTimeout(timer);interrupt=null;
                if(w){w.onmessage=w.onerror=null;if(discard){w.terminate();w=null}}
                if(error)reject(Error(error));else resolve(result);
            }
            function watch(ms){clearTimeout(timer);timer=setTimeout(()=>{
                if(idx>=0)done({ok:false,message:'第 '+(idx+1)+' 组运行超时。请检查循环或递归。',i:idx},null,true);
                else done(null,'编译器加载或编译超时，请重试。',true);
            },ms)}
            interrupt=()=>done(null,'已停止，作答已保留。',true);
            try{w??=new Worker('judge.js?v=15',{type:'module'})}
            catch{done(null,'此浏览器无法加载编译器。',true);return}
            status('准备编译器…');watch(205000);
            w.onerror=e=>done(null,'编译器加载失败，请检查网络后重试。',true);
            w.onmessage=({data:d})=>{
                if(d.type==='status'){
                    if(d.name==='loading'){watch(205000);status('加载编译器 '+(d.value||0)+'%')}
                    if(d.name==='compiling'){watch(55000);status('编译中…')}
                    if(d.name==='running'){watch(4500);idx=d.value;status(sample?'运行样例…':'测试 '+(idx+1)+' / '+q.tests.length)}
                    return;
                }
                if(d.type==='systemError')return done(null,'判题服务暂不可用，请重试。',true);
                if(d.type==='compileError')return done({ok:false,message:'编译未通过',diagnostic:d.diagnostics.slice(0,1500)});
                if(d.type!=='results')return done(null,'判题结果未返回，请重试。',true);
                if(q.fileTask){
                    if(!d.results.length||d.results.length!==(sample?1:q.tests.length))return done(null,'判题未完成，请重试。',true);
                    const errors=d.results.map((r,i)=>FileCheck.problem(q,i,r));
                    const bad=errors.findIndex(Boolean),i=Math.max(0,bad),r=d.results[i];
                    return done({ok:bad<0,i,message:bad<0?(sample?'样例通过':'通过全部 '+q.tests.length+' 组测试'):
                        (sample?'样例':'第 '+(i+1)+' 组')+' · '+errors[i],
                        actual:FileCheck.resultText(q,r,q.tests[i][2]).slice(0,1800),diagnostic:r.err?.slice(0,700)});
                }
                const bad=d.results.findIndex((r,i)=>r.code!==0||!sameOutput(r.out,q.tests[i][1],q.exact));
                const i=Math.max(bad,0), r=d.results[i];
                if(!r||d.results.length!==(sample?1:q.tests.length))return done(null,'判题未完成，请重试。',true);
                done({ok:bad<0,i,message:bad<0?(sample?'样例通过':'通过全部 '+q.tests.length+' 组测试'):
                    (sample?'样例':'第 '+(i+1)+' 组')+(r.code?'运行出错':'输出不符'),
                    actual:r.out.slice(0,1800),diagnostic:r.err?.slice(0,700)});
            };
            const cases=sample?q.tests.slice(0,1):q.tests;
            w.postMessage({source,inputs:cases.map(t=>t[0]),files:q.fileTask?cases.map(t=>t[2]):undefined});
        });
    }
    return {run,close};
}
function judgeDetail(q,r,sample=false){
    if(!r)return '<p class="bad">未作答</p>';
    return `<b class="${r.ok?'ok':'bad'}">${esc(r.message)}</b>`+
        (r.diagnostic?output(r.diagnostic):'')+
        (r.i!=null&&(!r.ok||sample)?(q.fileTask?FileCheck.fixture(q,q.tests[r.i]):'输入'+output(q.tests[r.i][0])+'期望输出'+output(q.tests[r.i][1]))+(r.actual!=null?'实际输出'+output(r.actual):''):'');
}
function programReview(q,t){
    return `<div class="feedback"><p>${judgeDetail(q,t.grades?.[q.id])}</p>${t.answers[q.id]?'<h3>你的代码</h3>'+code(t.answers[q.id]):''}
    <h3>参考实现</h3>${code(q.solution)}<p>${esc(q.analysis)}</p>
    <a class="link" href="#lesson/${q.lesson}">回看第 ${q.lesson} 讲 · ${titles[q.lesson-1]}</a></div>`;
}
function examProgram(q,answer,change,runner){
    const sampleInfo=q.fileTask?'<details open class="sample"><summary>样例文件与输入输出</summary>'+FileCheck.fixture(q,q.tests[0])+'</details>'+FileCheck.rule(q):`<details open class="sample"><summary>样例输入与输出</summary><div class="split"><div>输入${output(q.tests[0][0])}</div><div>输出${output(q.tests[0][1])}</div></div></details>
    <p class="muted">${q.exact?'按格式比较，忽略末尾空白。':'按空白分隔比较，小数允许 10⁻⁶ 绝对误差。'}交卷检查 ${q.tests.length} 组输入。请自行核对题目要求的解法。</p>`;
    $('#answers').innerHTML=sampleInfo+`<div id="editor"></div><div class="actions"><button class="btn" id="sample">运行样例</button><button class="btn" id="reset">恢复模板</button><small>本卷草稿独立保存</small></div>
    <div id="sampleResult" role="status"></div>`;
    const editor=CodeMirror($('#editor'),{value:answer??q.starter,lineNumbers:true,mode:'text/x-c++src',indentUnit:4,tabSize:4,matchBrackets:true,autoCloseBrackets:true,lineWrapping:true,extraKeys:{'Tab':cm=>cm.somethingSelected()?cm.indentSelection('add'):cm.replaceSelection('    '),'Esc':()=>$('#sample').focus()}});
    const panel=$('#sampleResult'),button=$('#sample');
    editor.on('change',()=>{
        if(button.disabled)runner.close();
        const v=editor.getValue();change(v);panel.textContent='';
    });
    $('#reset').onclick=()=>confirmAction('恢复模板？','将清除本卷当前题目的草稿。',()=>editor.setValue(q.starter));
    button.onclick=async()=>{
        const src=editor.getValue();
        if(!src.trim()||src===q.starter)return notify('请先补写代码。');
        if(src.length>100000)return notify('代码不能超过 10 万字符。');
        button.disabled=true;
        try{
            const result=await runner.run(q,src,true,msg=>panel.textContent=msg);
            panel.innerHTML=judgeDetail(q,result,true);
        }catch(e){if(editor.getValue()===src)panel.textContent=e.message}
        finally{button.disabled=false}
    };
}
function isAnswered(q,v){return written(v)&&(!q.tests||v!==q.starter)}
function sheet(t){
    let html='';
    t.ids.forEach((id,i)=>{
        const q=byId.get(id),before=byId.get(t.ids[i-1]);
        if(i===0||t.mock&&q.type!==before.type){
            if(i)html+='</div>';
            if(t.mock)html+=`<small>${typeName(q.type)} · ${parts.find(p=>p.type===q.type).points} 分</small>`;
            html+='<div class="grid">';
        }
        html+=`<button class="slot" aria-label="第 ${i+1} 题">${i+1}</button>`;
    });
    return html+'</div>';
}
function paper(){
    const test=store.exam;
    if(!test)return exam();
    const {ids,answers,weights}=test;
    const runner=examRunner();
    let active=true,grading=false;
    app.innerHTML=`<div class="wrap page exam-page"><div class="between"><h2>${esc(test.title)}</h2><b id="time"></b></div>
    <div class="split paper"><div class="panel" id="examQuestion"></div>
    <div class="panel card"><div class="between"><b>答题卡</b><small id="filled"></small></div>
    <div class="sheet">${sheet(test)}</div>
    <button class="btn primary" id="finish">交卷评分</button><p class="muted">自动保存，离开页面仍计时。未作答或未修改编程模板均为零分。</p></div></div>
    <div class="grade-wait panel" role="status" hidden><h2>正在评分</h2><p id="checking"></p><button class="btn" id="cancel">停止评分，返回答题</button></div></div>`;
    const seconds=()=>Math.floor((Date.now()-test.start)/1000);
    const tick=()=>$('#time').textContent='已用时 '+duration(seconds());
    const timer=setInterval(tick,1000);tick();
    const answered=id=>isAnswered(byId.get(id),answers[id]);
    const count=()=>ids.filter(answered).length;
    const slots=Array.from(document.querySelectorAll('.slot'));
    function sync(){
        slots.forEach((b,i)=>{b.classList.toggle('filled',answered(ids[i]));b.classList.toggle('selected',test.pos===i);b.setAttribute('aria-current',test.pos===i?'step':'false')});
        $('#filled').textContent=`已答 ${count()} / ${ids.length}`;save();
    }
    function show(i){
        if(grading)return;
        runner.close();
        test.pos=i;
        const q=byId.get(ids[i]);
        $('#examQuestion').innerHTML=`<small>第 ${i+1} / ${ids.length} 题　·　${+weights[i].toFixed(2)} 分</small>${promptHTML(q,true)}
        <div id="answers"></div><div class="actions"><button class="btn" id="prev" ${!i?'disabled':''}>上一题</button>
        <button class="btn primary" id="next">${i===ids.length-1?'交卷评分':'下一题'}</button><button class="btn" id="jumpBlank">下一道未答</button></div>`;
        function change(a){answers[q.id]=a;sync()}
        if(q.tests)examProgram(q,answers[q.id],change,runner);else inputs(q,answers[q.id],change);
        sync();
        const sheetEl=$('.sheet'),slot=slots[i];
        if(sheetEl.scrollHeight>sheetEl.clientHeight){
            const d=slot.getBoundingClientRect().top-sheetEl.getBoundingClientRect().top;
            if(d<0||d+slot.offsetHeight>sheetEl.clientHeight)sheetEl.scrollTop+=d-sheetEl.clientHeight/2;
        }
        $('#prev').onclick=()=>show(i-1);$('#next').onclick=()=>i===ids.length-1?finish():show(i+1);
        $('#jumpBlank').onclick=()=>{
            for(let j=1;j<ids.length;j++){const k=(i+j)%ids.length;if(!answered(ids[k]))return show(k)}
            notify(answered(ids[i])?'已全部作答。':'仅剩当前题未答。');
        };
        window.scrollTo(0,0);
    }
    function finish(){
        if(grading)return;
        const long=ids.find(id=>byId.get(id).tests&&answers[id]?.length>100000);
        if(long){show(ids.indexOf(long));return notify('代码不能超过 10 万字符。')}
        confirmAction('确认交卷？',`已答 ${count()} / ${ids.length} 题，还有 ${ids.length-count()} 题未答。${test.mock?'编程题将运行完整测试，首次约需下载 26 MB 编译器。':''}`,grade);
    }
    async function grade(){
        if(grading||!active)return;
        runner.close();grading=true;
        const spent=seconds(),grades={},area=$('.paper'),wait=$('.grade-wait');
        area.hidden=true;wait.hidden=false;window.scrollTo(0,0);
        $('#cancel').onclick=runner.close;
        try{
            for(const [i,id] of ids.entries()){
                const q=byId.get(id);if(!q.tests||!answered(id))continue;
                grades[id]=await runner.run(q,answers[id],false,msg=>$('#checking').textContent=`第 ${i+1} 题 · ${msg}`);
            }
        }catch(e){
            if(active){grading=false;area.hidden=false;wait.hidden=true;notify(e.message);show(test.pos)}
            return;
        }
        if(!active)return;
        let points=0,hits=0;
        const verdicts=ids.map((id,i)=>{
            const q=byId.get(id),ok=q.tests?!!grades[id]?.ok:correct(q,answers[id]);
            if(ok){points+=weights[i];hits++}
            if(!answered(id))delete answers[id];
            record(q,ok,q.tests?grades[id]?.message:answers[id],false);
            return ok;
        });
        const at=Date.now();
        store.history.unshift({...test,at,seconds:spent,score:+points.toFixed(1),hits,grades,verdicts});
        store.history=store.history.slice(0,30);delete store.exam;save();location.hash='report/'+at;
    }
    slots.forEach((b,i)=>b.onclick=()=>show(i));$('#finish').onclick=finish;show(test.pos);
    return ()=>{active=false;clearInterval(timer);runner.close()};
}
