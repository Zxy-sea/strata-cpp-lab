'use strict';
function studyArticle(n){
    const el=$('#lesson-content article'),chapters=Array.from(el.querySelectorAll('h2'));
    const toc=document.createElement('details');
    toc.className='lesson-outline';
    toc.open=window.innerWidth>=960;
    toc.innerHTML=`<summary>本讲要点 · ${chapters.length}</summary><div>${chapters.map((s,i)=>`<button type="button" data-section="${i}"><small>${num(i+1)}</small><span class="outline-title">${esc(s.textContent)}</span></button>`).join('')}</div>`;
    const reader=document.createElement('div');
    reader.className='lesson-layout';
    el.before(reader);reader.append(toc,el);
    chapters.forEach((h,i)=>{h.tabIndex=-1;h.dataset.step=num(i+1)});
    const tabs=Array.from(toc.querySelectorAll('button'));
    tabs.forEach((b,i)=>b.onclick=()=>{
        if(innerWidth<960)toc.open=false;
        chapters[i].focus({preventScroll:true});
        chapters[i].scrollIntoView({behavior:reduced?'instant':'smooth'});
    });
    const mark=()=>{
        let k=0;
        chapters.forEach((h,i)=>{if(h.getBoundingClientRect().top<150)k=i});
        tabs.forEach((b,i)=>{
            b.classList.toggle('reading',i===k);
            if(i===k)b.setAttribute('aria-current','location');
            else b.removeAttribute('aria-current');
        });
    };
    mark();window.addEventListener('scroll',mark,{passive:true});
    if(n===3)formatDemo();
    if(n===1||n===2)bitsDemo();
    return ()=>window.removeEventListener('scroll',mark);
}
function bitsDemo(){
    const lab=$('#bits-lab');
    if(!lab)return;
    lab.innerHTML='<h3>同样的 8 位，换一种读法</h3><p>点任意一位切换 0 和 1，观察最高位对结果的影响。</p><div class="bit-row"></div><p id="binaryResult" aria-live="polite"></p><button class="btn" id="resetBits">还原 −7</button>';
    let x=249;
    const row=$('.bit-row');
    for(let i=7;i>=0;i--){
        const button=document.createElement('button');
        button.onclick=()=>{x^=1<<i;display()};row.append(button);
    }
    function display(){
        const binary=x.toString(2).padStart(8,'0');
        [...row.children].forEach((b,i)=>{b.textContent=binary[i];b.setAttribute('aria-label','从左数第 '+(i+1)+' 位，当前 '+binary[i]);b.classList.toggle('set',binary[i]==='1')});
        $('#binaryResult').textContent='无符号值为 '+x+'。按有符号补码读取，'+(x>=128?'最高位是 1，计算 '+x+' − 256 = '+(x-256):'最高位是 0，结果仍为 '+x)+'。';
    }
    $('#resetBits').onclick=()=>{x=249;display()};display();
}
function formatDemo(){
    const lab=$('#format-lab');
    if(!lab)return;
    const vals=[
        ['x','42.4907',Math.fround(42.4907),'指数 +01 表示乘 10。普通小数保留六位，末尾补两个零。'],
        ['y','3.8872e-12',Math.fround(3.8872e-12),'小数点向左移 12 位才得到实际数值。试把精度改成 12，再看 %f。'],
        ['a','55.23289108',55.23289108,'普通小数从小数点后开始计位。科学计数法先把数写成 5.523289108 × 10¹，再按指定精度显示。'],
        ['b','-84.3456e15',-84.3456e15,'负号保留。把 −84.3456 × 10¹⁵ 改写为 −8.43456 × 10¹⁶，指数从 15 变成 16。']
    ];
    lab.innerHTML=`<h3>动手试一试 · 只改显示方式</h3><div class="actions"><label>变量 <select id="valuePick">${vals.map(([name,txt],i)=>`<option value="${i}" ${i===1?'selected':''}>${name} = ${txt}</option>`).join('')}</select></label>
    <label>小数位数 <select id="digits">${[2,6,12,16].map(v=>`<option ${v===6?'selected':''}>${v}</option>`).join('')}</select></label></div><div id="formatResult" aria-live="polite"></div>`;
    function draw(){
        const [name,txt,x,hint]=vals[+$('#valuePick').value],d=+$('#digits').value;
        const exp=x.toExponential(d).replace(/e([+-])(\d)$/,'e$10$2');
        const rows=[['e',exp],['E',exp.toUpperCase()],['f',x.toFixed(d)]];
        $('#formatResult').innerHTML=rows.map(([tag,out])=>`<div class="fmt-line"><code>printf("%${d===6?'':'.'+d}${tag}", ${name});</code><code>${out}</code></div>`).join('')+
        `<p>${esc(hint)}${name==='y'&&d<=6?' 现在输出的 0 只代表显示精度不够。':''}${d>6?' 位数增多时，末尾可能显示二进制浮点数的近似误差。':''}</p>`;
    }
    $('#valuePick').onchange=$('#digits').onchange=draw;draw();
}
const wrongIn=n=>all.filter(q=>q.lesson===n&&missed(q));
function retryButton(n,primary=false){
    const count=wrongIn(n).length;
    return count?btn('retry/'+n,'重做本讲错题（'+count+'）',primary?'primary':''):'';
}
function retryLesson(n){
    if(!titles[n-1])return course();
    const list=wrongIn(n);
    if(!list.length){location.replace('#lesson/'+n+'/practice');return}
    const state={lesson:n,ids:list.map(q=>q.id)};
    store.retry=state;save();
    location.replace('#review/'+n+'/'+list[0].id);
}
function reviewRun(n,id){
    if(!titles[n-1])return course();
    const session=store.retry;
    if(!session||session.lesson!==n){location.replace('#lesson/'+n+'/practice');return}
    const items=session.ids.map(s=>byId.get(s)).filter(q=>q?.lesson===n);
    const current=items.find(q=>q.id===id);
    if(!current){
        if(Joy.enabled()&&id==='done'){
            lesson(n,'practice');Joy.show(n,items.length,true);return;
        }
        const remaining=wrongIn(n);
        app.innerHTML=`<div class="wrap page narrow">${heading('第 '+num(n)+' 讲 · 错题重练',remaining.length?'本讲还有 '+remaining.length+' 道错题':'本讲错题已全部订正','本轮 '+items.length+' 道，已订正 '+solved(items)+' 道。跳过或仍未答对的题会保留。')}
        <div class="actions">${retryButton(n,true)}${btn('lesson/'+n+'/practice','返回随堂练习')}${btn('lesson/'+n,'复习知识点')}</div></div>`;
        return;
    }
    trail=items;backTo='lesson/'+n+'/practice';
    return question(current,true);
}
function afterAnswer(q){
    const panel=$('#after-answer');
    if(!panel)return;
    const i=trail.indexOf(q),reviewing=location.hash.startsWith('#review/');
    panel.innerHTML=`<div class="actions">${reviewing?retryNext(q,i):retryButton(q.lesson)}${!reviewing&&i>=0&&trail[i+1]?btn('q/'+trail[i+1].id,'下一题'):''}</div>`;
}
function retryNext(q,i){
    return btn('review/'+q.lesson+'/'+(trail[i+1]?.id||'done'),trail[i+1]?'下一道错题':'查看重练结果','primary');
}
