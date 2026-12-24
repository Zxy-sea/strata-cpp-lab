import {commands} from './lib/clang.js?v=4';
import {createWasi} from './lib/wasi.js?v=15';
const clang=commands['clang++'];
let init, pch, lastSource, lastModule, lastWarnings;
const colorless=['-std=c++17','-O0','-fno-exceptions','-Wall','-fno-color-diagnostics'];
const status=(name,value)=>self.postMessage({type:'status',name,value});

async function initialize(){
    let previous=-1;
    const web=typeof location!=='undefined'&&/^https?:$/.test(location.protocol);
    if(web){
        status('loading',0);
        const {preload}=await import('./lib/loader.js');
        await preload(v=>status('loading',v));
    }
    const download=clang(null,{}, {fetchProgress:({doneLength,totalLength})=>{
        const percent=web?95+Math.floor(5*doneLength/totalLength):Math.floor(100*doneLength/totalLength);
        if (percent!==previous) status('loading',previous=percent);
    }});
    const header=web?null:Promise.all(['common.hpp','common.pch.pack'].map(async file=>{
        const r=await fetch(new URL('./lib/'+file,import.meta.url));
        if(!r.ok) throw Error(r.status);
        if(file.endsWith('hpp')) return r.text();
        return new Uint8Array(await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
    })).then(([text,bytes])=>{pch={'common.hpp':text,'common.pch':bytes}}).catch(()=>{pch=null});
    await Promise.all([download,header]);
}

async function compile(source){
    if(lastModule && lastSource===source) return {module:lastModule,warnings:lastWarnings};
    init ??= initialize();
    await init;
    status('compiling');
    const attempt=async fast=>{
        let log='';
        const decode=new TextDecoder();
        let out;
        const args=[...colorless, '-ferror-limit=6','-Wl,--max-memory=134217728','main.cpp','-o','main.wasm'];
        if(fast) args.unshift('-include-pch','common.pch');
        try {
            out=await clang(args,{'main.cpp':source,...(fast?pch:{})},{
                decodeASCII:false,stdout:null,fetchProgress:()=>{},
                stderr:b=>{if(b && log.length<12000)log+=decode.decode(b,{stream:true})}
            });
        } catch(err){
            if(!log) throw err;
        }
        const buf=out?.['main.wasm'];
        if(!buf && fast && /precompiled|common\.pch|AST file|malformed|modified since|PCH file/i.test(log)) return attempt(false);
        if(!buf) return {diagnostics:log || '编译未通过，请检查 main 函数和头文件。'};
        lastModule=await WebAssembly.compile(buf);
        lastSource=source;
        lastWarnings=log;
        return {module:lastModule,warnings:log};
    };
    const fast=pch && /^\s*#\s*include\s*<iostream>/.test(source);
    return attempt(fast);
}

async function execute(module,input,files){
    let out='',err='';
    try{
        const host=createWasi({
            files,
            args:['main'],stdin:new TextEncoder().encode(input),
            write(fd,text){
                if(out.length+err.length+text.length>65536) throw Error('输出超过 64 KB，请检查循环条件。');
                if(fd===1)out+=text; else err+=text;
            }
        });
        const instance=await WebAssembly.instantiate(module,host.imports);
        const code=host.start(instance);
        if(code)err+='\n程序返回了非零状态码 '+code;
        return files ? {out,err,code,files:host.snapshot()} : {out,err,code};
    }catch(e){
        return {out,err:err+'\n'+e.message,code:1,...(files?{files:{}}:{})};
    }
}

self.onmessage=async ({data:{source,inputs,files}})=>{
    try{
        const {module,diagnostics,warnings}=await compile(source);
        if(!module) return self.postMessage({type:'compileError',diagnostics});
        const results=[];
        for(const [i,input] of inputs.entries()){
            status('running',i);
            results.push(await execute(module,input,files ? files[i] ?? {} : undefined));
        }
        self.postMessage({type:'results',results,warnings});
    }catch(e){
        init=null;
        self.postMessage({type:'systemError',error:e.message});
    }
};


