'use strict';
const slideTitles=['绪论及第一章','第二章','第三章','第四章'];
const deckOf=n=>n===1?1:n<=11?2:n<=14?3:4;
const slideRange=a=>a.source.match(/\d+/g).map(Number);
const matchText=s=>s.toLowerCase().replace(/\s+/g,'');
const slideFile=c=>'slides/chapter-'+c+'.pdf';
const slideLink=(c,p,caption,cls='btn')=>`<a class="${cls}" href="#slides/${c}/${p}">${caption}</a>`;
const deckState={query:'',filter:0,scroll:0,from:'lookup',lesson:0};
function slideResults(a,word){
    const c=deckOf(a.lesson),[start,end=start]=slideRange(a);
    const matches=[];
    for(let p=start;p<=end;p++){
        const t=pageText[c-1][p-1];
        if(!word||matchText(t).includes(word)||word===String(p)||word==='第'+p+'页')matches.push(p);
    }
    if(!matches.length&&![a.title,a.source,a.body,a.code||''].some(s=>matchText(s).includes(word)))return '';
    const p=matches[0]||start;
    const buttons=matches.length>1&&word?matches.map(i=>slideLink(c,i,'第 '+i+' 页','link')).join(''):'';
    return `<div class="entry"><details class="ref"><summary><span>${esc(a.title)}</span><small>${esc(a.source)}</small></summary>
    <p>${plain(a.body)}</p>${code(a.code)}<div class="actions">${btn('lesson/'+a.lesson,'回到第 '+a.lesson+' 讲')}${a.demo?btn('example/'+a.demo,'运行例程'):''}${a.page===20?btn('q/c406','自己编写','primary'):''}</div></details>
    ${slideLink(c,p,'打开第 '+p+' 页','btn turn')}${buttons?'<div class="hits">匹配原文 '+buttons+'</div>':''}</div>`;
}
function slideIndex(n=0,restore=false){
    const c=n?deckOf(n):0, topics=n?atlas.filter(a=>a.lesson===n):atlas;
    if(!restore||deckState.lesson!==n){deckState.query='';deckState.filter=c;deckState.scroll=0}
    deckState.lesson=n;
    const first=slideRange(topics[0])[0];
    const box=n?$('#lesson-content'):app;
    box.innerHTML=`${n?'':'<div class="wrap page">'+heading('课件索引','查找原课件','在 4 章、388 页中搜索知识点，点击页码即可翻阅原文。')}
    ${n?`<div class="between locator"><p>按知识点打开对应的原页，可前后翻阅整章。</p><div class="actions">${slideLink(c,first,'从本讲首页读起','btn primary')}${btn('lookup','搜索全部课件')}</div></div>`:
    `<div class="books">${slideTitles.map((title,i)=>slideLink(i+1,1,`<small>${pageText[i].length} 页</small><b>${title} <span>↗</span></b>`,'book')).join('')}</div>`}
    <div class="actions slide-search">${n?'':`<select id="chapterSearch" aria-label="课件范围"><option value="0">全部章节</option>${slideTitles.map((t,i)=>`<option value="${i+1}" ${deckState.filter===i+1?'selected':''}>${t}</option>`).join('')}</select>`}
    <input type="search" class="search" id="search" value="${esc(deckState.query)}" placeholder="搜索知识点、代码或页码，例如 strcpy" aria-label="搜索课件原文"></div>
    <small id="totalHits"></small><div id="matches"></div>${n?'':'</div>'}`;
    const update=()=>{
        const query=$('#search').value.trim(),word=matchText(query);
        deckState.query=query;deckState.filter=n?c:+$('#chapterSearch').value;
        const cards=topics.filter(a=>!deckState.filter||deckOf(a.lesson)===deckState.filter).map(a=>slideResults(a,word)).filter(Boolean);
        $('#totalHits').textContent=cards.length+' 个知识点';
        $('#matches').innerHTML=cards.join('')||empty('未找到对应内容，试试更短的关键词或页码。');
    };
    $('#search').oninput=update;
    if(!n)$('#chapterSearch').onchange=update;
    update();
    if(restore)window.scrollTo(0,deckState.scroll);
}
function rememberOrigin(e){
    if(!e.target.closest('a[href^="#slides/"]')||location.hash.startsWith('#slides/'))return;
    deckState.from=location.hash.slice(1)||'lookup';
    deckState.scroll=scrollY;
}
function lookup(){slideIndex(0,previous==='slides')}
function readDeck(c,p){
    if(!pageText[c-1])return lookup();
    const pages=pageText[c-1],total=pages.length;
    const clamp=i=>Math.max(1,Math.min(total,Math.trunc(i)||1));
    p=clamp(p);
    const from=deckState.from;
    app.innerHTML=`<div class="wrap page reader" aria-label="课件阅读器"><div class="between"><div class="actions">
    ${btn(from,'← 返回索引')}<select id="deck" aria-label="切换章节">${slideTitles.map((t,i)=>`<option value="${i+1}" ${i+1===c?'selected':''}>${t}</option>`).join('')}</select>
    <small>${total} 页</small></div><a class="link" id="openPDF" target="_blank" rel="noopener">打开整章 PDF ↗</a></div>
    <div class="toolbox"><div class="actions"><button class="btn" id="prevPage">上一页</button><label><input type="number" min="1" max="${total}" id="jumpPage" aria-label="跳至页码"> / ${total}</label><button class="btn" id="nextPage">下一页</button></div>
    <div class="actions"><button class="btn" id="less" aria-label="缩小">−</button><button class="btn" id="fit">适应宽度</button><button class="btn" id="more" aria-label="放大">＋</button></div></div>
    <div id="paperView"><div id="pageStatus" role="status">正在读取课件…</div><div id="mount"></div></div>
    <div class="between"><strong id="pageTopic"></strong><a class="link" id="jumpLesson"></a></div>
    <div class="actions within"><input id="inside" type="search" class="search" placeholder="在本章查找文字或代码" aria-label="在本章查找"><small id="howMany"></small><button id="prevHit" class="btn">上个匹配</button><button id="nextHit" class="btn">下个匹配</button></div>
    <details class="ref"><summary>本页可复制文字</summary><p id="raw"></p></details></div>`;
    const frame=$('#paperView'),status=$('#pageStatus'),mount=$('#mount'),field=$('#jumpPage');
    let token=0,closed=false,task=null,loading,book,zoom=1,hit=[],resize;
    const currentTopic=()=>atlas.find(a=>{const [lo,hi=lo]=slideRange(a);return deckOf(a.lesson)===c&&p>=lo&&p<=hi});
    function updateHits(){
        $('#prevHit').disabled=$('#nextHit').disabled=!hit.length;
        $('#howMany').textContent=!$('#inside').value.trim()?'':(hit.includes(p)?(hit.indexOf(p)+1)+' / ':'共 ')+hit.length+' 页';
    }
    function step(direction){
        const seek=direction>0?hit.find(i=>i>p)??hit[0]:[...hit].reverse().find(i=>i<p)??hit.at(-1);
        if(seek)go(seek);
    }
    async function paint(){
        const id=++token;
        if(task){task.cancel();task=null}
        mount.replaceChildren();status.hidden=false;
        if(!book)return;
        status.textContent='正在显示第 '+p+' 页…';
        try{
            const page=await book.getPage(p);
            if(id!==token||closed)return;
            const base=page.getViewport({scale:1});
            const w=Math.round(Math.max(1,frame.clientWidth-2)*zoom),h=Math.round(w*base.height/base.width);
            const density=Math.min(Math.max(devicePixelRatio,1.5),2,Math.sqrt(8000000/(w*h)));
            const view=page.getViewport({scale:w*density/base.width});
            const canvas=document.createElement('canvas');
            canvas.width=Math.ceil(view.width);canvas.height=Math.ceil(view.height);
            canvas.style.width=w+'px';canvas.style.height=h+'px';
            canvas.setAttribute('aria-label',slideTitles[c-1]+' 第 '+p+' 页，文字可在下方展开');
            task=page.render({canvasContext:canvas.getContext('2d'),viewport:view});
            await task.promise;
            if(id!==token||closed)return;
            task=null;status.hidden=true;mount.replaceChildren(canvas);page.cleanup();
        }catch(err){if(!closed&&token===id)fail()}
    }
    function fail(){
        status.hidden=false;status.textContent='此浏览器暂时无法内嵌阅读，请点击右上方「打开整章 PDF」。';
    }
    function go(i){
        p=clamp(i);field.value=p;
        $('#prevPage').disabled=p===1;$('#nextPage').disabled=p===total;
        $('#openPDF').href=slideFile(c)+'#page='+p;
        $('#raw').textContent=pages[p-1]||'本页没有可提取的文字。';
        const item=currentTopic();
        $('#pageTopic').textContent=item?.title||'第 '+p+' 页';
        $('#jumpLesson').href='#lesson/'+(item?.lesson||1);$('#jumpLesson').textContent=item?'复习第 '+item.lesson+' 讲':'';
        history.replaceState(history.state,'','#slides/'+c+'/'+p);
        frame.scrollLeft=0;frame.scrollTop=0;updateHits();paint();
    }
    $('#prevPage').onclick=()=>go(p-1);$('#nextPage').onclick=()=>go(p+1);
    field.onchange=()=>go(field.value||p);
    field.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();go(field.value||p);field.blur()}};
    $('#deck').onchange=e=>location.hash='slides/'+e.target.value+'/1';
    function changeZoom(z){zoom=Math.min(3,Math.max(.5,z));$('#fit').textContent=zoom===1?'适应宽度':Math.round(zoom*100)+'% · 还原';paint()}
    $('#fit').onclick=()=>changeZoom(1);$('#less').onclick=()=>changeZoom(zoom-.25);$('#more').onclick=()=>changeZoom(zoom+.25);
    $('#inside').oninput=e=>{
        const t=matchText(e.target.value);
        hit=t?pages.flatMap((s,i)=>matchText(s).includes(t)?[i+1]:[]):[];
        updateHits();
    };
    $('#inside').onkeydown=e=>{if(e.key==='Enter')step(e.shiftKey?-1:1)};
    $('#prevHit').onclick=()=>step(-1);$('#nextHit').onclick=()=>step(1);
    function keyNav(e){
        if(e.target.matches('input,select,textarea')||e.altKey||e.metaKey||e.ctrlKey)return;
        if(e.key==='ArrowLeft'&&p>1)go(p-1);
        if(e.key==='ArrowRight'&&p<total)go(p+1);
        if(e.key==='Escape')location.hash=from;
    }
    function adapt(){clearTimeout(resize);resize=setTimeout(paint,180)}
    window.addEventListener('keydown',keyNav);window.addEventListener('resize',adapt);
    go(p);
    import('./slides/pdf.min.js').then(async lib=>{
        if(closed)return;
        lib.GlobalWorkerOptions.workerSrc=new URL('slides/pdf.worker.min.js',document.baseURI).href;
        loading=lib.getDocument({url:slideFile(c),standardFontDataUrl:new URL('slides/standard_fonts/',document.baseURI).href,useSystemFonts:true,isEvalSupported:false});
        book=await loading.promise;if(!closed)paint();
    }).catch(()=>{if(!closed)fail()});
    return ()=>{closed=true;token++;clearTimeout(resize);window.removeEventListener('keydown',keyNav);window.removeEventListener('resize',adapt);task?.cancel();loading?.destroy().catch(()=>{});mount.replaceChildren()};
}
