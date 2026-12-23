'use strict';
const Cloud=(()=>{
 const guest='strata-cpp-v1',identityKey=guest+':zxy',api='https://zxy-cpp-account.zhengxinyu811.workers.dev';
 const read=(k,def=null)=>{try{return JSON.parse(localStorage.getItem(k))??def}catch{return def}};
 const write=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
 let profile=read(identityKey),version=0,busy=null,timer=null,state='本机记录',notice='',pending=false;
 const blank=()=>({records:{},drafts:{},marks:[],history:[],read:[],last:1});
 const slot=()=>profile?guest+':zxy-data:'+profile.id:guest;
 const local=()=>({...blank(),...read(slot(),{})});
 let baseline=local();

 const count=s=>Object.keys(s?.records||{}).length;
 const guestData=()=>read(guest,blank());
 const snapshot=guest+':v13-snapshot';
 let dialog,frameTimeout,needsLogin=false;
 function sameUser(p){return p&&read(identityKey)?.token===p.token&&profile?.token===p.token}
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
    if((b.avatarAt||0)>(a.avatarAt||0)&&Portrait.valid(b.avatar)){
      a.avatar=b.avatar;a.avatarAt=b.avatarAt;
    }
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

 async function unpack(doc){
   const bytes=Uint8Array.from(atob(doc.text),c=>c.charCodeAt(0));
   const body=doc.zip?new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))):new Response(bytes);
   const raw=await body.json(),data=Backup.clean(raw);
   if(Number.isSafeInteger(raw.avatarAt)&&raw.avatarAt>0&&raw.avatarAt<=Date.now()+86400000&&Portrait.valid(raw.avatar)){
      data.avatar=raw.avatar;data.avatarAt=raw.avatarAt;
   }
   return data;
 }
 function cache(){
    write(slot(),store);
    baseline=structuredClone(store);
 }
 function status(label,detail=''){
    state=label;notice=detail;
    const link=$('#accountLink');
    if(link){
        const key=profile?profile.id+'-'+(store.avatarAt||0):'guest';
        if(link.dataset.face!==key){
          link.dataset.face=key;
          link.className=profile?'user faceButton':'user';
          link.innerHTML=profile?Portrait.bar(store.avatar):'<span>登录</span>';
          if(profile&&$('#editPicture'))$('#editPicture .portrait').innerHTML=link.firstElementChild.innerHTML;
        }
        link.title=profile?profile.name+' · '+label+' · 学习记录与账号设置':'登录与云端同步';
        link.setAttribute('aria-label',link.title);
        link.setAttribute('aria-haspopup','dialog');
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
    if(profile?!sameUser(profile):read(identityKey))return;
    changed(store,baseline);
    if(!profile&&count(baseline)&&!read(snapshot)){try{write(snapshot,baseline)}catch{}}
    if(JSON.stringify(store)===JSON.stringify(baseline))return;
    cache();version++;
    if(profile){pending=true;if(!profile.dirty){profile.dirty=true;write(identityKey,profile)}status('等待同步');schedule()}
 }

 async function request(who,path,method='GET',body){
    const headers={Authorization:'Bearer '+who.token};
    if(body)headers['Content-Type']='application/json';
    const res=await fetch(api+path,{method,headers,body:body&&JSON.stringify(body),credentials:'omit',cache:'no-store',redirect:'error',signal:AbortSignal.timeout(24000)});
    if(!res.ok)throw Error(String(res.status));
    return res.json();
 }
 async function run(){
   const who=profile;
   if(!sameUser(who))return false;
   const remote=await request(who,'/progress');
   if(remote.id!==who.id)throw Error('401');
   const other=remote.data?await unpack(remote.data):null;
   if(!sameUser(who))return false;
   const data=structuredClone(store);
   if(other)merge(data,other);
   if(JSON.stringify(data)!==JSON.stringify(store)){
     if(location.hash==='#paper'&&JSON.stringify(data.exam)!==JSON.stringify(store.exam)){
       status('待合并','请离开当前试卷后同步。');return false;
     }
     if(store.exam&&JSON.stringify(data.exam)===JSON.stringify(store.exam))data.exam=store.exam;
     store=data;cache();
     if(['#progress','#marks','#mistakes','#course'].includes(location.hash))render();
   }
   const v=version;
   if(!other||JSON.stringify(other)!==JSON.stringify(data)){
      const packed=await pack(data);
      if(!sameUser(who))return false;
      await request(who,'/progress','PUT',{id:who.id,revision:remote.revision,data:packed});
   }
   if(!sameUser(who))return false;
   if(v!==version){schedule(300);return false}
   who.at=Date.now();who.dirty=false;write(identityKey,who);pending=false;
   needsLogin=false;status('已同步');
   if($('#cloudCount'))$('#cloudCount').textContent=count(store);
   return true;
 }
 function sync(){
    if(!profile)return Promise.resolve(false);
    if(busy)return busy;
    clearTimeout(timer);status('同步中…');
    busy=run().catch(e=>{
      if(e.message==='409'){schedule(650);return false}
      if(e.message==='401')needsLogin=true;
      if(profile)status('未同步',needsLogin?'请重新登录原账号，本机进度仍保留。':e.message==='413'?'进度较大，请先导出本地备份。':offlineText);
      return false;
    }).finally(()=>{busy=null});
    return busy;
 }
 function combine(data){
   const s=structuredClone(store),incoming=Backup.clean(data);
   if(s.exam)delete incoming.exam;
   if(!incoming.exam&&incoming.stamps)incoming.stamps.exam=0;
   if(!count(s))s.last=incoming.last;
   merge(s,incoming);
   store=s;cache();version++;
   if(profile){pending=true;profile.dirty=true;write(identityKey,profile);schedule(200)}
 }
 function restore(data){
    const id=profile?.id;
    confirmAction('合并学习记录？','这份备份含 '+count(data)+' 道答题记录。合并到'+(profile?'当前账号':'本机游客记录')+'后，同一道题保留较新的提交，未交卷的试卷优先保留本机版本。',()=>{
      if(id!==profile?.id)return;
      try{combine(data);render();notify('已合并，共 '+count(store)+' 道答题记录。')}catch{notify('合并失败，请保留备份文件。')}
    });
 }
 const canRestore=()=>{const copy=read(snapshot);return !profile&&count(copy)>count(store)};
 function tools(){
    Backup.bind(restore);
    if($('#recoverCopy'))$('#recoverCopy').onclick=()=>restore(read(snapshot));
 }
 function backupPanel(){
    return Backup.html()+(canRestore()?'<button class="btn" id="recoverCopy">找回升级前的 '+count(read(snapshot))+' 道记录</button>':'');
 }
 function goGuest(){dialog.close()}
 const heading=t=>'<h2 id="authHeading">'+t+'</h2>';
 const btn13=(id,t,cl='go')=>'<button type="button" class="'+cl+'" id="'+id+'">'+t+'</button>';
 function login(){
    const box=$('#content13');
    box.innerHTML=heading('欢迎回来')+`<p id="formHint">登录后，学习进度会自动同步。</p>
    <div id="frameWrap"><p id="loadHint">正在准备登录…</p><iframe title="站内账号登录与注册" id="authFrame" referrerpolicy="no-referrer" hidden></iframe></div>`+btn13('skip','继续以游客身份学习','later');
    $('#skip').onclick=goGuest;
    const frame=$('#authFrame');
    frame.onload=()=>frame.contentWindow.postMessage({kind:'zxy-guest',count:count(guestData())},api);
    frame.src=api+'/form';
    clearTimeout(frameTimeout);frameTimeout=setTimeout(()=>{
      if(frame.isConnected&&frame.hidden){$('#loadHint').innerHTML='账号服务暂时未连接。你仍可使用本机进度。'+btn13('retryLogin','重试连接');$('#retryLogin').onclick=login}
    },13000);
 }
 function recent(){return Math.max(0,...Object.values(guestData()?.records||{}).map(v=>v.at||0))}
 const mergeKey=()=>guest+':merged:'+profile.id;
 function offer(){
    const n=count(guestData());
    $('#content13').innerHTML=heading('欢迎回来')+'<p>已登录 '+esc(profile.name)+' · 开启自动同步</p><div class="note"><strong>这台设备上有 '+n+' 道练习记录</strong><p>如果是你做的，可以合并到账号。同一道题保留最近提交的答案，原游客记录仍会保留。</p></div>'+btn13('importGuest','合并我的进度')+btn13('laterMerge','暂不合并','later');
    $('#importGuest').onclick=()=>{try{takeGuest();render();details();sync()}catch{notify('未能合并，请先在游客模式导出备份。')}};
    $('#laterMerge').onclick=()=>{write(mergeKey(),recent());details()};
 }
 function takeGuest(){
    combine(guestData());write(mergeKey(),recent());
 }
 function details(){
    const n=count(guestData());
    $('#content13').innerHTML=Portrait.top(store.avatar,profile.name)+`<p><span id="cloudState"></span> · <span id="syncTime"></span></p>
    <div class="note"><strong>已作答 <span id="cloudCount">${count(store)}</span> 道题</strong><p>答题记录、收藏、代码草稿和自测成绩会自动同步。</p><p id="cloudMessage" role="status"></p><a class="view-log" id="myLog" href="#progress">查看学习记录<span aria-hidden="true">→</span></a></div>
    <div class="sync-actions">${btn13('syncNow','立即同步','textAction')}${n?btn13('mergeGuest','合并本机记录','textAction'):''}${btn13('backups','备份与恢复','textAction')}</div>`+btn13('resume','继续学习')+btn13('logout','退出并返回游客模式','later');
    status(state,notice);
    $('#myLog').onclick=()=>dialog.close();
    $('#editPicture').onclick=$('.changeFace').onclick=()=>{
       const owner=profile;
       Portrait.edit(store.avatar??0,value=>{
          if(!sameUser(owner)||!Portrait.valid(value))return;
          const previous=[store.avatar,store.avatarAt];
          store.avatar=value;store.avatarAt=Math.max(Date.now(),(store.avatarAt||0)+1);
          try{saveLocal()}catch{
            [store.avatar,store.avatarAt]=previous;
            $('#faceHint').textContent='未保存，请检查浏览器存储空间。';return;
          }
          dialog.close();schedule(80);
       },details);
    };
    $('#syncNow').onclick=()=>needsLogin?login():sync();
    if($('#mergeGuest'))$('#mergeGuest').onclick=offer;
    $('#resume').onclick=()=>{dialog.close();if(['#account','#home','#progress',''].includes(location.hash))location.hash='lesson/'+store.last};
    $('#backups').onclick=()=>{dialog.close();location.hash='progress';setTimeout(()=>$('#backupTitle')?.scrollIntoView({block:'center'}),150)};
    $('#logout').onclick=logout;
 }
 async function receive(e){
    const f=$('#authFrame'),a=e.data;
    if(!dialog.open||!f||e.origin!==api||e.source!==f.contentWindow||!a)return;
    if(a.kind==='zxy-height'){
       clearTimeout(frameTimeout);$('#loadHint').hidden=true;
       f.hidden=false;f.style.height=Math.max(210,Math.min(700,Math.ceil(a.height)+2))+'px';
       f.contentWindow.postMessage({kind:'zxy-guest',count:count(guestData())},api);return;
    }
    if(a.kind==='zxy-mode'){
       $('#authHeading').textContent=a.signup?'创建账号':'欢迎回来';
       $('#formHint').textContent=a.signup?'只需用户名和密码，无需绑定邮箱或手机。':'登录后，学习进度会自动同步。';return;
    }
    if(a.kind!=='zxy-account'||!(/^[a-f0-9]{64}$/.test(a.id)&&/^[a-f0-9]{64}$/.test(a.token)))return;
    if(profile&&profile.id!==a.id){details();status('未同步','请先退出当前账号再更换用户。');return}
    clearTimeout(timer);needsLogin=false;profile={id:a.id,name:a.name,token:a.token,expires:a.expires};
    write(identityKey,profile);version++;store=local();baseline=structuredClone(store);pending=false;
    const ask=!a.signup&&count(guestData())>0&&recent()>(read(mergeKey())||0);
    let failed=false;
    if(a.signup&&a.carry&&count(guestData()))try{takeGuest()}catch{failed=true}
    if(a.signup&&!a.carry)write(mergeKey(),recent());
    trail=[];backTo='bank';status('同步中…');render();
    if(ask||failed)offer();else details();
    await sync();
    if($('#syncNow')&&needsLogin)$('#syncNow').textContent='重新登录';
 }
 async function logout(){
    if(!profile)return;
    if((pending||busy||profile.dirty)&&!await sync()){
        return confirmAction('仍有记录待同步','未同步的记录会暂存在此设备，下次登录原账号时继续同步。',()=>leave(false));
    }
    leave(true);
 }
 function leave(clear){
    const old=profile;
    clearTimeout(timer);version++;
    if(clear)localStorage.removeItem(slot());
    localStorage.removeItem(identityKey);profile=null;pending=false;needsLogin=false;
    store=local();baseline=structuredClone(store);trail=[];backTo='bank';status('游客模式');
    dialog.close();render();notify('已退出，当前为游客模式');
    request(old,'/logout','POST',{}).catch(()=>{});
 }
 function account(){
   if(profile)details();else login();
   if(!dialog.open)dialog.showModal();dialog.scrollTop=0;
 }
 function init(){
   dialog=$('#portal');status(profile?'正在连接':'游客模式');
   if(!profile&&count(store)&&!read(snapshot)){try{write(snapshot,store)}catch{}}
   $('#accountLink').onclick=e=>{e.preventDefault();e.stopPropagation();account()};
   dialog.querySelector('.x').onclick=goGuest;
   dialog.onclose=()=>{clearTimeout(frameTimeout);$('#content13').replaceChildren()};
   dialog.onclick=e=>{if(e.target===dialog)goGuest()};
   window.addEventListener('message',receive);
   if(profile)schedule(100);
   window.addEventListener('online',()=>schedule(150));
   document.addEventListener('visibilitychange',()=>{
     if(!profile)return;
     if(document.hidden){if(pending)sync()}else if(Date.now()-(profile.at||0)>12000)schedule(350);
   });
   window.addEventListener('storage',e=>{
     if(e.key===identityKey&&read(identityKey)?.token!==profile?.token)return location.reload();
     if(e.key===slot()&&e.newValue&&location.hash!=='#paper'){
        const prior=read(slot());if(prior){merge(store,prior);baseline=structuredClone(store);status(state,notice)}
     }
   });
   window.addEventListener('hashchange',()=>{if(profile&&state==='待合并')schedule(100)});
 }
 return {saveLocal,local,account,init,logged:()=>!!profile,tools,backupPanel};
})();
