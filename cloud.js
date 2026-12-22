'use strict';
// Local guest data is never used as account data until the learner explicitly merges it.
const Cloud=(()=>{
 const guest='strata-cpp-v1',identityKey=guest+':account',prefix='zxy-cpp-progress-v1-',blk='zxy-cpp-chunk-';
 const read=(k,def=null)=>{try{return JSON.parse(localStorage.getItem(k))??def}catch{return def}};
 const write=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
 let profile=read(identityKey),loading=null,version=0,busy=null,timer=null,state='本机记录',notice='',pending=false;
 const blank=()=>({records:{},drafts:{},marks:[],history:[],read:[],last:1});
 const slot=()=>profile?guest+':profile:'+profile.id:guest;
 const local=()=>({...blank(),...read(slot(),{})});
 let baseline=local();
 function sdk(){
   if(window.puter?.auth)return Promise.resolve(window.puter);
   if(loading)return loading;
   loading=new Promise((resolve,reject)=>{
      const s=document.createElement('script');s.src='https://js.puter.com/v2/';s.async=true;s.referrerPolicy='origin';
      const failure=()=>{loading=null;s.remove();reject(Error('登录服务暂不可用，请稍后重试。'))};
      const limit=setTimeout(failure,16000);
      s.onload=()=>{clearTimeout(limit);if(!window.puter?.auth)return failure();resolve(window.puter)};
      s.onerror=()=>{clearTimeout(limit);failure()};
      document.head.append(s);
   });return loading;
 }
 function userInfo(u){
    if(!u||!u.username||u.is_temp||u.is_temporary)throw Error('请使用正式 Puter 账号登录。');
    return {id:String(u.uuid||u.uid||u.username),name:u.username};
 }
 function sameUser(p){return p&&read(identityKey)?.id===p.id&&profile?.id===p.id}
 function meta(s){
    const m=s.stamps??={};m.drafts??={};m.marks??={};
    for(const k of s.marks||[])m.marks[k]??=1;
    for(const k of Object.keys(s.drafts||{}))m.drafts[k]??=1;
    m.last??=1;m.exam??=s.exam?.start||0;m.retry??=0;
    return m;
 }
 function changed(s,b){
    const m=meta(s),t=Date.now();
    for(const k of new Set([...s.marks,...b.marks])){
      if(s.marks.includes(k)!==b.marks.includes(k))m.marks[k]=s.marks.includes(k)?t:-t;
    }
    for(const k of Object.keys(s.drafts))if(s.drafts[k]!==b.drafts[k])m.drafts[k]=t;
    for(const k of ['last','exam','retry'])if(JSON.stringify(s[k])!==JSON.stringify(b[k]))m[k]=t;
 }
 function merge(a,b){
    if(!b?.records||!Array.isArray(b.history)||!Array.isArray(b.marks)||typeof b.drafts!=='object')throw Error('云端记录格式异常，本机数据已保留。');
    const m=meta(a),n=meta(b);
    for(const [k,v] of Object.entries(b.records)){
      if(!byId.has(k)||!v)continue;
      const old=a.records[k];
      if(!old||old.at<v.at)a.records[k]={...v};
      if(old){
        a.records[k].wrong=Math.max(old.wrong||0,v.wrong||0);
        a.records[k].attempts=Math.max(old.attempts||0,v.attempts||0);
      }
    }
    for(const [k,t] of Object.entries(n.drafts))if(/^[a-zA-Z0-9-]+$/.test(k)&&t>(m.drafts[k]||0)&&typeof b.drafts[k]==='string'){m.drafts[k]=t;a.drafts[k]=b.drafts[k]}
    for(const [k,t] of Object.entries(n.marks))if(byId.has(k)&&Math.abs(t)>Math.abs(m.marks[k]||0))m.marks[k]=t;
    a.marks=Object.keys(m.marks).filter(k=>m.marks[k]>0);
    for(const k of ['last','exam','retry'])if(n[k]>m[k]){
       m[k]=n[k];if(b[k]===undefined)delete a[k];else a[k]=b[k];
    }
    a.read=[...new Set([...a.read,...(b.read||[])])];
    a.history=Array.from(new Map([...a.history,...b.history].map(v=>[v.at,v])).values()).sort((x,y)=>y.at-x.at).slice(0,30);
    return a;
 }
 async function pack(data){
    let bytes=new TextEncoder().encode(JSON.stringify(data)),zip=false;
    if(typeof CompressionStream!=='undefined'&&typeof DecompressionStream!=='undefined'){
       const stream=new Blob([bytes]).stream().pipeThrough(new CompressionStream('gzip'));
       bytes=new Uint8Array(await new Response(stream).arrayBuffer());zip=true;
    }
    let raw='';for(let i=0;i<bytes.length;i+=8192)raw+=String.fromCharCode(...bytes.subarray(i,i+8192));
    const encoded=btoa(raw);
    return {zip,text:encoded};
 }
 async function unpack(kv,doc){
    if(!doc||doc.format!==1)throw Error('不支持的云端记录版本。');
    let raw=doc.text;
    if(doc.chunks){
        if(doc.chunks.length>64||doc.chunks.some(k=>!k.startsWith(blk)))throw Error('云端分片异常。');
        const xs=await Promise.all(doc.chunks.map(k=>kv.get(k)));
        if(xs.some(x=>typeof x!=='string'))throw Error('云端同步尚未完成，请稍后重试。');
        raw=xs.join('');
    }
    const bytes=Uint8Array.from(atob(raw),c=>c.charCodeAt(0));
    const body=doc.zip?new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))):new Response(bytes);
    return await body.json();
 }
 async function put(kv,name,data,old){
    const {zip,text}=await pack(data);
    const doc={format:1,zip};
    async function saveEntry(k,v){
      if(await kv.set(k,v,{disableSharing:true})!==true)throw Error('云端写入失败。');
    }
    if(text.length<235000)doc.text=text;
    else{
      doc.chunks=[];const id=crypto.randomUUID();
      for(let i=0;i<text.length;i+=235000){
        const k=blk+id+'-'+i;await saveEntry(k,text.slice(i,i+235000));doc.chunks.push(k);
      }
    }
    await saveEntry(name,doc);
    if(old?.chunks)for(const k of old.chunks)if(k.startsWith(blk))kv.del(k).catch(()=>{});
 }
 function cache(){
    write(slot(),store);
    baseline=structuredClone(store);
 }
 function status(label,detail=''){
    state=label;notice=detail;
    const link=$('#accountLink');
    if(link){
        link.innerHTML='<i></i><span>'+esc(profile?.name||'登录')+'</span>';
        link.className=profile?'user '+(label==='已同步'?'online':'pending'):'user';
        link.title=profile?profile.name+' · '+label:'登录与云端同步';
    }
    if($('#cloudState'))$('#cloudState').textContent=label;
    if($('#cloudMessage'))$('#cloudMessage').textContent=detail;
    if($('#syncTime'))$('#syncTime').textContent=profile?.at?'上次同步 '+new Date(profile.at).toLocaleString('zh-CN'):'尚未完成同步';
 }
 const offlineText='数据已保存在当前浏览器。请检查网络，确认登录后重试。';
 function schedule(ms=1400){
   if(!profile)return;
   clearTimeout(timer);timer=setTimeout(()=>sync(),ms);
 }
 function saveLocal(){
    if(profile&&!sameUser(profile))return;
    changed(store,baseline);
    if(JSON.stringify(store)===JSON.stringify(baseline))return;
    cache();version++;
    if(profile){pending=true;if(!profile.dirty){profile.dirty=true;write(identityKey,profile)}status('等待同步');schedule()}
 }
 async function run(){
    const who=profile;
    if(!sameUser(who))return false;
    const api=await sdk();
    if(!api.auth.isSignedIn()||userInfo(await api.auth.getUser()).id!==who.id)throw Error('SESSION');
    const rows=await api.kv.list(prefix,true);
    if(!Array.isArray(rows))throw Error('读取云端失败。');
    const documents=await Promise.all(rows.map(x=>unpack(api.kv,x.value)));
    if(!sameUser(who))return false;
    const combined=structuredClone(store);
    for(const other of documents)merge(combined,other);
    const different=JSON.stringify(combined)!==JSON.stringify(store);
    if(different&&['#paper','#q/','#review/','#example/'].some(path=>location.hash.startsWith(path))){
       const current=store.exam;
       if(current&&combined.exam?.start===current.start&&JSON.stringify(current)===JSON.stringify(combined.exam))combined.exam=current;
       if(location.hash==='#paper'&&JSON.stringify(combined.exam)!==JSON.stringify(current)){
         status('待合并','另一台设备更新了试卷，请先离开答题页后同步。');return false;
       }
    }
    if(different){
      store=combined;cache();
      if(['#progress','#home','#marks','#mistakes','#course'].includes(location.hash))render();
    }
    const v=version;
    let device=read(guest+':device');if(!device){device=crypto.randomUUID();write(guest+':device',device)}
    const name=prefix+device,own=rows.find(r=>r.key===name);
    if(!own||pending||different||who.dirty){
        if(!sameUser(who))return false;
        await put(api.kv,name,combined,own?.value);
    }
    if(!sameUser(who))return false;
    if(v!==version){schedule(200);return false}
    who.at=Date.now();who.dirty=false;write(identityKey,who);
    pending=false;status('已同步');
    if($('#cloudCount'))$('#cloudCount').textContent=Object.keys(store.records).length;
    return true;
 }
 function sync(){
    if(!profile)return Promise.resolve(false);
    if(busy)return busy;
    clearTimeout(timer);status('同步中…');
    busy=run().catch(e=>{
      if(profile)status('未同步',e.message==='SESSION'?'登录已过期。请重新登录同一账号以同步。':offlineText);
      return false;
    }).finally(()=>{busy=null});
    return busy;
 }

 function guestCount(){return Object.keys(read(guest,{})?.records||{}).length}
 function importGuest(){
   if(!profile)return;
   const g=read(guest);
   if(!g)return notify('本机还没有游客记录。');
   confirmAction('合并游客记录？','本机游客的练习、收藏、草稿和成绩会合并到当前账号，原游客记录保留。同一题以较新的提交为准。',()=>{
       const s=structuredClone(store);
       if(g.exam&&s.exam)delete g.exam;
       if(!g.exam&&g.stamps)g.stamps.exam=0;
       merge(s,g);store=s;cache();pending=true;profile.dirty=true;write(identityKey,profile);version++;
       account();sync();
   });
 }
 async function login(button){
    if(!window.puter?.auth)return;
    button.disabled=true;status('等待授权','请在弹出的 Puter 窗口中完成登录或注册。');
    try{
       const api=window.puter;
       await api.auth.signIn({attempt_temp_user_creation:false,request_auth:true});
       const who=userInfo(await api.auth.getUser());
       if(profile&&profile.id!==who.id)throw Error('MISMATCH');
       write(identityKey,who);profile=who;version++;
       store=local();baseline=structuredClone(store);pending=true;trail=[];backTo='bank';
       if(location.hash==='#account')account();else render();
       await sync();
    }catch(e){
       const msg=e.message==='MISMATCH'?'请先退出当前账号，再切换用户。':e.error==='popup_blocked'?'请允许此网站打开登录弹窗。':'登录未完成，学习记录没有变化。';
       status(profile?'未同步':'游客模式',msg);
    }finally{button.disabled=false}
 }
 async function logout(){
    if(!profile)return;
    if(pending||busy||profile.dirty){
       if(!await sync())return confirmAction('仍有待同步的记录','退出后将保留本机待同步的记录，重新登录此账号后可继续同步。',()=>leave(false));
    }
    await leave(true);
 }
 async function leave(synced){
    const cacheKey=slot();
    clearTimeout(timer);version++;profile=null;pending=false;
    localStorage.removeItem(identityKey);
    if(synced)localStorage.removeItem(cacheKey);
    store=local();baseline=structuredClone(store);trail=[];backTo='bank';status('游客模式');
    try{await window.puter?.auth.signOut()}catch{}
    render();
 }
 function account(){
    const count=Object.keys(store.records).length;
    app.innerHTML=`<div class="wrap page narrow user-page">
    <div class="between"><p class="kicker">账号与同步</p><a class="link" href="#progress">查看学习记录 →</a></div>
    <section class="panel sync-box">
    <div class="user-chip">${profile?'云端账号':'游客模式'}</div>
    <h1>${profile?esc(profile.name):'在不同设备上继续学习'}</h1>
    <p class="muted">${profile?'练习记录、错题、收藏、代码草稿、未提交试卷及最近 30 次自测将自动同步。':'游客记录仅存于当前浏览器。登录后，练习、错题、收藏、代码草稿、未提交试卷和最近 30 次自测会同步至你的 Puter 账号。'}</p>
    <div class="sync-line"><span>已作答 <b id="cloudCount">${count}</b> 题</span><span id="cloudState"></span></div>
    <small id="syncTime" ${profile?'':'hidden'}></small>
    <p id="cloudMessage" role="status"></p>
    ${profile?`<div class="actions"><button class="btn primary" id="syncNow">立即同步</button><button class="btn" id="logout">退出并返回游客模式</button></div>
    <details><summary>游客记录与登录设置</summary>
    <p>本机另有 ${guestCount()} 道游客答题记录。只合并自己的记录。同题以最新提交为准，已有试卷优先保留。</p>
    <div class="actions"><button class="btn" id="importGuest">合并本机游客记录</button><button class="btn" id="login" disabled>重新登录</button></div></details>`:
    `<div class="actions"><button class="btn primary" id="login" disabled>正在准备登录…</button>${btn('course','继续以游客学习')}</div>
    <p class="muted">由 Puter 提供登录和云存储。通过弹窗登录或注册，本站不接收你的密码。现有游客记录不会自动上传，登录后可自行合并。</p>`}
    <small>在共用电脑上请记得退出账号。${profile?'离线更改会暂存在此设备，联网后可再次同步。':''}</small>
    </section></div>`;
    const button=$('#login');
    if(profile){
       $('#syncNow').onclick=()=>sync();
       $('#logout').onclick=logout;
       $('#importGuest').onclick=importGuest;
    }
    status(profile?state:'游客模式',profile?notice:'');
    function enable(){
      button.disabled=true;
      sdk().then(()=>{
         button.disabled=false;button.textContent=profile?'重新登录':'登录 / 注册';
         button.onclick=()=>login(button);
      }).catch(()=>{
         button.textContent='重试连接';button.disabled=false;button.onclick=enable;
         status(profile?'未同步':'游客模式','登录服务暂时无法连接。你可以继续使用本机记录。');
      });
    }
    enable();
 }
 function init(){
    status(profile?'正在连接':'游客模式');
    if(profile)schedule(50);
    window.addEventListener('online',()=>schedule(150));
    document.addEventListener('visibilitychange',()=>{
        if(!profile)return;
        if(document.hidden){if(pending)sync()}else if(Date.now()-(profile.at||0)>15000)schedule(300);
    });
    window.addEventListener('storage',e=>{
        if(e.key===identityKey&&read(identityKey)?.id!==profile?.id)location.reload();
        if(e.key===slot()&&e.newValue&&location.hash!=='#paper'){
           const prior=read(slot());
           if(prior){merge(store,prior);baseline=structuredClone(store)}
        }
    });
    window.addEventListener('hashchange',()=>{if(profile&&state==='待合并')schedule(100)});
 }
 return {saveLocal,local,account,init,logged:()=>!!profile};
})();
