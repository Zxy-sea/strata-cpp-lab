'use strict';
const FileCheck=(()=>{
    const enc=new TextEncoder(),dec=new TextDecoder('utf-8',{ignoreBOM:true});
    const diskName=t=>Object.keys(t[2])[0];
    const asBytes=v=>typeof v==='string'?enc.encode(v):v;
    const isBinary=(q,name)=>['file05','file06','file07','file12','file13','file14'].includes(q.id)&&['stu.dat','stu_list'].includes(name);
    const strict=q=>q.id==='file01'||q.id==='file02';
    // 比较有效的成员值。字符数组在第一个零字节之后的内容和末尾填充均不参与比较。
    function records(buf){
        if(buf.length%44||buf.length>440)return null;
        const rows=[],dv=new DataView(buf.buffer,buf.byteOffset,buf.byteLength);
        function field(offset,size){
            const s=buf.subarray(offset,offset+size),z=s.indexOf(0);
            return z>0&&s.subarray(0,z).every(b=>b>32&&b<127)?dec.decode(s.subarray(0,z)):null;
        }
        for(let i=0;i<buf.length;i+=44){
            const name=field(i,20),addr=field(i+28,15);
            if(!name||!addr)return null;
            rows.push([name,dv.getInt32(i+20,true),dv.getInt32(i+24,true),addr].join(' '));
        }
        return rows;
    }
    function view(q,name,v){
        const bytes=asBytes(v);
        if(isBinary(q,name)){
            const rows=records(bytes);
            if(!rows)return '无法按学生结构体解读。前 44 字节（十六进制）\n'+Array.from(bytes.slice(0,44),b=>b.toString(16).padStart(2,'0')).join(' ');
            return rows.join('\n');
        }
        return dec.decode(bytes.subarray(0,4096)).replace(/\0/g,'␀')+(bytes.length>4096?'\n…仅预览前 4096 字节':'');
    }
    function info(q,name,v){
        const b=asBytes(v);
        return name+' · '+b.length+' 字节'+(isBinary(q,name)?' · 二进制记录预览':b.length&&b.at(-1)===10?' · 末尾有换行':'');
    }
    const strip=s=>s.replace(/\r\n/g,'\n').replace(/\n$/,'');
    const columns=s=>strip(s).split('\n').map(row=>row.trim().replace(/[ \t]+/g,' '));
    const lineError=(expected,actual,unit)=>{
        if(expected.length!==actual.length)return '应有 '+expected.length+unit+'，实际有 '+actual.length+unit;
        const i=expected.findIndex((s,i)=>s!==actual[i]);
        return i<0?'':'第 '+(i+1)+' '+unit+'不一致';
    };
    function difference(q,name,expected,actual){
        if(!actual)return '未生成 '+name+'，请检查文件名和打开模式';
        if(isBinary(q,name)){
            if(actual.length!==expected.length)return '应为 '+expected.length+' 字节，实际为 '+actual.length+' 字节。每条记录占 44 字节';
            const got=records(actual);
            return got?lineError(records(expected),got,'条记录'):'检查成员顺序、字符数组长度和字符串结束符';
        }
        if(strict(q)){
            const wanted=asBytes(expected);
            const at=wanted.findIndex((b,i)=>actual[i]!==b);
            if(at>=0||wanted.length!==actual.length){
                const i=at<0?wanted.length:at;
                const byte=v=>v===undefined?'已结束':v===10?'换行':v===32?'空格':'0x'+v.toString(16).padStart(2,'0');
                return '第 '+(i+1)+' 字节应为'+byte(wanted[i])+'，实际为'+byte(actual[i]);
            }
            return '';
        }
        const text=dec.decode(actual);
        const lines=['file03','file04'].includes(q.id)?s=>strip(s).split('\n'):columns;
        if(expected===''&&actual.length)return '应生成空文件';
        return lineError(lines(expected),lines(text),'行');
    }
    function problem(q,i,r){
        if(r.code)return '程序运行出错';
        const [,screen,,expected]=q.tests[i];
        for(const [name,v] of Object.entries(expected)){
            const error=difference(q,name,v,r.files?.[name]);
            if(error)return name+' · '+error;
        }
        if(screen!==null){
            if(q.id==='file04'?(screen===''?r.out!=='':strip(r.out)!==strip(screen)):
               ['file06','file13'].includes(q.id)?lineError(columns(screen),columns(r.out),'行'):!sameOutput(r.out,screen,false))return '屏幕输出不符';
        }
        return '';
    }
    function fixture(q,t,expect=true){
        let html=t[0]?'键盘输入'+output(t[0]):'';
        for(const [name,v] of Object.entries(t[2]))
            html+='预置文件　'+esc(info(q,name,v))+output(view(q,name,v));
        if(expect){
            for(const [name,v] of Object.entries(t[3]))
                html+='期望文件　'+esc(info(q,name,v))+output(view(q,name,v));
            if(t[1]!==null)html+='期望屏幕输出'+output(t[1]);
        }
        return html;
    }
    const rule=q=>'<p class="muted">使用临时文件，每组独立运行。'+
        (strict(q)?'按字节核对文件，空格和换行均计入。':
         q.id==='file04'?'同时核对文件和屏幕，保留行内空格。':
         ['file05','file07','file14'].includes(q.id)?'核对二进制记录的条数、顺序和各字段。':
         ['file06','file08','file12','file13'].includes(q.id)?'从预置文件读取，核对屏幕输出。':
         '核对文件中的各行内容及顺序。')+'共 '+q.tests.length+' 组测试。</p>';
    function custom(q){
        const t=q.tests[0],name=diskName(t);
        if(!name)return '';
        const bin=isBinary(q,name);
        return '<label>预置文件　'+esc(name)+' <small>仅用于运行</small>'+
            (bin?'<br><small>下方每行自动转换为一条二进制记录。</small>':'')+
            '<textarea id="fileInput" spellcheck="false" rows="4" maxlength="16000">'+esc(view(q,name,t[2][name]))+'</textarea></label>';
    }
    function input(q,stdin){
        const name=diskName(q.tests[0]);
        if(!name)return {};
        const text=$('#fileInput').value;
        if(!isBinary(q,name)){
            const src=q.id==='file02'?stdin.trim().split(/\s+/)[0]:name;
            return {[src]:text};
        }
        const rows=text.trim()?text.trim().split('\n').map(r=>r.trim().split(/\s+/)):[];
        if(rows.length>10||rows.some(r=>r.length!==4||!/^[A-Za-z]{1,19}$/.test(r[0])||
            !/^[A-Za-z]{1,14}$/.test(r[3])||r.slice(1,3).some(s=>!/^\d+$/.test(s)||+s>2147483647)))
            throw Error('最多 10 行，每行填写英文姓名、整数学号、整数年龄和英文住址。');
        return {[name]:FileLab.binary(rows)};
    }
    function resultText(q,r,initial){
        const parts=[];
        for(const [name,v] of Object.entries(r.files||{})){
            if(Object.hasOwn(initial,name)&&!Object.hasOwn(q.tests[0][3],name))continue;
            parts.push(info(q,name,v)+'\n'+(view(q,name,v)||'（空）'));
        }
        if(!parts.length&&Object.keys(q.tests[0][3]).length)parts.push('没有生成新文件');
        if(r.out||q.tests[0][1]!==null)parts.push('屏幕输出\n'+(r.out||'（空）'));
        return parts.join('\n');
    }
    function result(q,r,initial,downloads){
        let html='';
        for(const [name,v] of Object.entries(r.files||{})){
            if(Object.hasOwn(initial,name)&&!Object.hasOwn(q.tests[0][3],name))continue;
            const idx=downloads.push([name,v])-1;
            html+='<div class="between"><b>'+esc(info(q,name,v))+'</b><button class="link" type="button" data-file-download="'+idx+'">下载文件</button></div>'+output(view(q,name,v));
        }
        if(!html&&Object.keys(q.tests[0][3]).length)html='<p>没有生成新文件。</p>';
        if(r.out||q.tests[0][1]!==null)html+='屏幕输出'+output(r.out);
        return html;
    }
    function bind(panel,downloads){
        panel.querySelectorAll('[data-file-download]').forEach(b=>b.onclick=()=>{
            const [name,bytes]=downloads[Number(b.dataset.fileDownload)];
            const url=URL.createObjectURL(new Blob([bytes],{type:'application/octet-stream'}));
            const a=document.createElement('a');
            a.href=url;a.download=/^[\w-]+(?:\.(?:txt|dat))?$/i.test(name)?name:'result.txt';
            a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);
        });
    }
    function links(line){
        const items=line.slice(8,-2).split(' ').map(n=>byId.get('file'+num(n)));
        return '<div class="actions file-links">'+items.map(q=>btn('q/'+q.id,'练习 · '+esc(q.title))).join('')+'</div>';
    }
    function lesson(){
        document.querySelectorAll('.file-links a').forEach(a=>a.onclick=()=>{
            trail=all.filter(q=>q.fileTask);backTo='lesson/11';
        });
        const el=$('#record-demo');
        if(!el)return;
        el.innerHTML='<h3>记录序号与文件位置</h3><p>每条 44 字节。点选一条记录，再读一条，观察位置和文件尾标志。</p>'+
            '<div class="record-steps">'+Array.from({length:10},(_,i)=>'<button type="button" aria-label="定位到第 '+(i+1)+' 条">'+(i+1)+'<small>'+44*i+'</small></button>').join('')+'</div>'+
            '<small>上行为记录序号，下行为起始字节偏移。</small><div class="actions"><button class="btn primary" type="button">读取一条</button><button class="btn" type="button">回到开头</button></div><div aria-live="polite"></div>';
        const cells=el.querySelectorAll('.record-steps button'),[read,reset]=el.querySelectorAll('.actions button');
        let cur=0;
        function show(op,eof=false){
            cells.forEach((b,i)=>b.setAttribute('aria-pressed',cur===i));
            el.lastElementChild.innerHTML=output(op+'\nftell(fp) = '+cur*44+'    feof(fp) != 0 → '+Number(eof))+
               (cur<10?'下次读取第 '+(cur+1)+' 条。':eof?'读取失败，文件尾标志已置位。':'刚读完最后一条。再尝试读取一次，观察文件尾标志。');
        }
        cells.forEach((b,i)=>b.onclick=()=>{cur=i;show('fseek(fp, '+i*44+'L, SEEK_SET)')});
        read.onclick=()=>{const end=cur===10;if(!end)cur++;show('fread(&s, sizeof s, 1, fp) → '+Number(!end),end)};
        reset.onclick=()=>{cur=0;show('rewind(fp)')};
        show('fopen("stu.dat", "rb")');
    }
    return {fixture,problem,custom,input,rule,resultText,result,bind,links,lesson};
})();
