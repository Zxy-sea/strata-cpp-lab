'use strict';
// Only study data belongs in a backup. Never serialize localStorage or account/session settings.
const Backup=(()=>{
  const format='strata-cpp-v1', limit=16*1024*1024;
  function check(ok){
    if(!ok)throw Error('学习记录格式不兼容或已损坏。');
  }
  function obj(v){
    check(v&&typeof v==='object'&&!Array.isArray(v));
    for(const k of ['__proto__','constructor','prototype'])check(!Object.hasOwn(v,k));
    return v;
  }
  function integer(v,max=Number.MAX_SAFE_INTEGER,min=0){
    check(Number.isSafeInteger(v)&&v>=min&&v<=max);return v;
  }
  function time(v,signed=false){
    const max=Date.now()+86400000;
    return integer(v,max,signed?-max:0);
  }
  function str(v,max=limit){check(typeof v==='string'&&v.length<=max);return v}
  function bool(v){check(typeof v==='boolean');return v}
  function arr(v,max=byId.size){check(Array.isArray(v)&&v.length<=max);return v}
  function question(id){check(typeof id==='string'&&byId.has(id));return byId.get(id)}
  function dict(v,parse){
    const result={};
    for(const [id,item] of Object.entries(obj(v)))result[id]=parse(item,question(id));
    return result;
  }
  function idList(a){
    const v=arr(a).map(id=>{question(id);return id});
    check(v.length===new Set(v).size);return v;
  }
  function answer(v,q){
    return q.options?integer(v,q.options.length-1):str(v);
  }
  function record(v,q){
    obj(v);
    const attempts=integer(v.attempts,Number.MAX_SAFE_INTEGER,1);
    const out={ok:bool(v.ok),attempts,wrong:integer(v.wrong,attempts),at:time(v.at)};
    if(v.answer!=null)out.answer=answer(v.answer,q);
    return out;
  }
  function grade(v,q){
    obj(v);check(q.tests);
    const out={ok:bool(v.ok),message:str(v.message,4096)};
    if(v.i!=null)out.i=integer(v.i,q.tests.length-1);
    for(const k of ['diagnostic','actual'])if(v[k]!=null)out[k]=str(v[k],8192);
    return out;
  }
  function exam(v,submitted=false){
    obj(v);
    const ids=idList(v.ids),n=ids.length,inPaper=new Set(ids);
    check(n>0);
    const weights=arr(v.weights,n).map(w=>{check(Number.isFinite(w)&&w>0&&w<=100);return w});
    check(weights.length===n&&Math.abs(weights.reduce((a,b)=>a+b,0)-100)<.001);
    const title=str(v.title,180);
    check(!/[<>\u0000-\u001f]/.test(title));
    const answers=dict(v.answers,(entry,q)=>{check(inPaper.has(q.id));return answer(entry,q)});
    const out={title,ids,weights,answers,start:time(v.start),pos:integer(v.pos,n-1),mock:bool(v.mock??false)};
    if(submitted){
      check(Number.isFinite(v.score)&&v.score>=0&&v.score<=100);
      out.at=time(v.at);out.score=v.score;out.hits=integer(v.hits,n);out.seconds=integer(v.seconds);
      // Early versions recorded scores without item-level grading details.
      if(v.verdicts!=null){
        out.verdicts=arr(v.verdicts,n).map(bool);
        check(out.verdicts.length===n);
      }
      if(v.grades!=null)out.grades=dict(v.grades,(entry,q)=>{check(inPaper.has(q.id));return grade(entry,q)});
    }
    return out;
  }
  function clean(raw){
    const input=obj(raw);
    if(Object.hasOwn(input,'format'))check(input.format===format&&input.version===1);
    const data=input.format?obj(input.data):input;
    const lesson=v=>integer(v,titles.length,1);
    const out={
      records:dict(data.records,record),
      drafts:dict(data.drafts,v=>str(v)),
      marks:idList(data.marks),
      read:arr(data.read??[],10000).map(v=>typeof v==='string'?str(v,256):integer(v)),
      history:arr(data.history,30).map(v=>exam(v,true)),
      last:lesson(data.last??1)
    };
    if(data.exam!=null)out.exam=exam(data.exam);
    if(data.retry!=null){
      const retry=obj(data.retry),n=lesson(retry.lesson),ids=idList(retry.ids);
      check(ids.every(id=>question(id).lesson===n));
      out.retry={lesson:n,ids};
    }
    if(data.stamps!=null){
      const m=obj(data.stamps);
      out.stamps={
        drafts:dict(m.drafts??{},v=>time(v)),marks:dict(m.marks??{},v=>time(v,true)),
        last:time(m.last??1),exam:time(m.exam??out.exam?.start??0),retry:time(m.retry??0)
      };
    }
    return out;
  }
  function html(){
    return `<section class="panel backup-panel" aria-labelledby="backupTitle">
      <h2 id="backupTitle">备份与恢复</h2>
      <p class="muted">换浏览器或设备前，在能看到原记录的页面导出备份。到新设备导入文件，确认后再合并。</p>
      <div class="actions"><button type="button" class="btn" id="exportBackup">导出当前记录</button>
      <button type="button" class="btn" id="importBackup">导入备份</button>
      <input id="backupFile" type="file" accept=".json,application/json" hidden></div>
      <small>备份含答题记录、收藏、草稿和自测成绩，请妥善保管。仅导入自己的 JSON 文件。</small>
      <p id="backupStatus" role="status" hidden></p>
    </section>`;
  }
  function bind(merge){
    const input=$('#backupFile'),save=$('#exportBackup'),load=$('#importBackup'),status=$('#backupStatus');
    if(!input||!save||!load||!status)return;
    function message(text){status.hidden=!text;status.textContent=text}
    save.onclick=()=>{
      try{
        const now=new Date(),data=clean(store);
        const file=new Blob([JSON.stringify({format,version:1,exportedAt:now.toISOString(),data})],{type:'application/json'});
        check(file.size<=limit);
        const link=document.createElement('a');
        link.href=URL.createObjectURL(file);
        link.download='ZXY-C++-'+now.toISOString().replace(/\D/g,'').slice(0,14)+'.json';
        document.body.append(link);link.click();link.remove();
        setTimeout(()=>URL.revokeObjectURL(link.href),30000);
        message('已请求下载备份，共 '+Object.keys(data.records).length+' 道答题记录。请检查下载列表。');
      }catch{message('备份导出失败，请保留本机记录并检查浏览器的下载权限。')}
    };
    load.onclick=()=>{message('');input.value='';input.click()};
    input.onchange=async()=>{
      const file=input.files[0],source=store;
      if(!file)return;
      if(file.size>limit)return message('文件过大，请选择不超过 16 MB 的 JSON 备份。');
      load.disabled=true;
      try{
        const imported=clean(JSON.parse(await file.text()));
        if(!input.isConnected||source!==store)return message('当前记录已更新，请重新选择备份。');
        await merge(imported);
      }catch{message('无法导入，请检查备份格式和文件完整性。')}
      finally{load.disabled=false;input.value=''}
    };
  }
  return {clean,html,bind};
})();
