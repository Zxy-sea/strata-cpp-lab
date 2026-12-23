const Portrait=(()=>{
 const base=(color,inner)=>'<svg viewBox="0 0 48 48" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><circle cx="24" cy="24" r="24" fill="'+color+'"/>'+inner+'</svg>';
 const faces=[
  base('#f3eee5','<g fill="none" stroke="#272622" stroke-width="2.35" stroke-linecap="round"><circle cx="24" cy="18" r="6.5"/><path d="M12.5 35c.9-5.6 5.2-8 11.5-8s10.6 2.4 11.5 8"/></g>'),
  base('#ffab70','<path fill="#27252a" d="M7 29l3-18q.3-2 2-1l8 6q5-1 9 0l8-6q2-1 2 1l2 17c1 8-6 11-17 11S6 35 7 29"/><g fill="#fff0c8"><ellipse cx="17" cy="26" rx="3" ry="4"/><ellipse cx="31" cy="26" rx="3" ry="4"/></g><path d="M23 30h2l-1 1.5z" fill="#ffab70" stroke="#ffab70" stroke-linejoin="round"/><path d="M18 25v2m14-2v2" stroke="#242424" stroke-width="2.5" stroke-linecap="round"/>'),
  base('#abbfd7','<circle cx="24" cy="23" r="12.8" fill="#fff3d3"/><path d="M12 19c6-4 14-2 21-5m-15 19 16-9" fill="none" stroke="#eac1a1" stroke-width="2.5"/><path d="M11 24c-11 9-3 12 15 4s20-15 10-12" fill="none" stroke="#343043" stroke-width="2.6" stroke-linecap="round"/><path fill="#fff" d="M11 8l1 4 4 1-4 1-1 4-1-4-4-1 4-1zm25 23 1 3 3 1-3 1-1 3-1-3-3-1 3-1z"/>'),
  base('#b1c9b9','<g transform="translate(24 24)" fill="#fff7e7">'+[0,45,90,135,180,225,270,315].map(d=>'<ellipse rx="4.2" ry="8" cy="-9.5" transform="rotate('+d+')"/>').join('')+'<circle r="7.5" fill="#f8af41"/><path d="M-3 0q3 4 6 0" stroke="#75462a" stroke-width="1.7" fill="none" stroke-linecap="round"/></g>')
 ];
 const names=['默认头像','黑猫','星环','小花'];
 const photo='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" aria-hidden="true"><path d="M4 7h4l1.5-2.5h5L16 7h4a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z"/><circle cx="12" cy="13" r="4"/></svg>';
 const photoURL=a=>typeof a==='string'&&a.length<120000&&/^data:image\/(?:jpeg|webp);base64,[A-Za-z0-9+/]+=*$/.test(a);
 const valid=a=>(Number.isInteger(a)&&a>=0&&a<faces.length)||photoURL(a);
 function icon(a){
   if(photoURL(a))return '<img src="'+a+'" alt="">';
   return faces[Number.isInteger(a)?a:0]||faces[0];
 }
 function bar(a){return '<span class="portrait">'+icon(a)+'</span>'}
 function top(a,name){
    return '<div class="identity"><button type="button" id="editPicture" aria-label="更换头像">'+bar(a)+'<i>'+photo+'</i></button><div><h2 id="authHeading">'+esc(name)+'</h2><button type="button" class="changeFace">更换头像</button></div></div>'
 }
 function edit(current,onSave,onCancel){
    let selected=current;
    const content=document.querySelector('#content13');
    content.innerHTML='<h2 id="authHeading">更换头像</h2><div id="bigFace">'+bar(selected)+'</div><div class="portraits">'+faces.map((v,i)=>'<button aria-label="'+names[i]+'" title="'+names[i]+'" type="button" data-portrait="'+i+'" aria-pressed="'+(i===selected)+'">'+bar(i)+'</button>').join('')+'</div><input id="localPhoto" type="file" accept="image/png,image/jpeg,image/webp" hidden><button type="button" id="browsePhoto">'+photo+'选择本机照片</button><p id="faceHint" role="status">照片在本机裁剪，确认后随账号同步。</p><button type="button" class="go" id="okFace">使用这个头像</button><button type="button" class="later" id="cancelFace">取消</button>';
    const show=next=>{
      selected=next;document.querySelector('#bigFace').innerHTML=bar(next);
      content.querySelectorAll('[data-portrait]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.portrait)===next));
    };
    const input=document.querySelector('#localPhoto'),ok=document.querySelector('#okFace'),hint=document.querySelector('#faceHint');
    const defaultHint=hint.textContent;
    let revision=0;
    content.querySelectorAll('[data-portrait]').forEach(b=>b.onclick=()=>{
       revision++;ok.disabled=false;hint.textContent=defaultHint;
       show(Number(b.dataset.portrait));
    });
    document.querySelector('#browsePhoto').onclick=()=>input.click();
    input.onchange=async()=>{
       const file=input.files[0];if(!file)return;
       const job=++revision;
       input.value='';ok.disabled=true;hint.textContent='正在准备照片…';
       let url;
       try{
         if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>12*1024*1024)throw Error();
         const image=new Image();url=URL.createObjectURL(file);image.src=url;await image.decode();
         if(!input.isConnected||job!==revision)return;
         const w=image.naturalWidth,h=image.naturalHeight,side=Math.min(w,h);
         if(!side)throw Error();
         const canvas=document.createElement('canvas');
         canvas.width=canvas.height=192;
         const ctx=canvas.getContext('2d');ctx.imageSmoothingQuality='high';
         ctx.fillStyle='#f3eee5';ctx.fillRect(0,0,192,192);
         ctx.drawImage(image,(w-side)/2,(h-side)/2,side,side,0,0,192,192);
         const value=canvas.toDataURL('image/jpeg',.87);
         if(!photoURL(value))throw Error();
         show(value);hint.textContent='确认后只同步这张小图。';
       }catch{if(job===revision)hint.textContent='请用 12 MB 以内的 JPG、PNG 或 WebP 照片。'}
       finally{if(url)URL.revokeObjectURL(url);if(job===revision)ok.disabled=false}
    };
    document.querySelector('#okFace').onclick=()=>onSave(selected);
    document.querySelector('#cancelFace').onclick=onCancel;
 }
 return {top,bar,edit,valid};
})();
