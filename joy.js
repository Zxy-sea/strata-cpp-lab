'use strict';

function mountGeode(el){
 const canvas=el.querySelector('.ore-gem canvas');if(!canvas)return;
 const g=canvas.getContext('2d'),button=canvas.parentElement;
 const {sin,cos,PI,pow}=Math,tau=PI*2,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const d=Math.min(devicePixelRatio||1,2);canvas.width=360*d;canvas.height=264*d;g.scale(d,d);
 const top=43,bottom=23,flash='#ffb045',haze='#ff8d286b';
 let seed=392;const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 const faces=[],tips=[];
 function prism(x,y,z,r,h,lean,tilt,cool=false){
    const phi=rand(),tip=[x+lean*h-r*.13,y+h,z+tilt*h+r*.21],ring=(t,size)=>Array.from({length:6},(_,k)=>{
      const a=phi+tau*k/6,u=r*size*cos(a),v=r*size*sin(a);
      return [x+t*lean*h+u,y+t*h-lean*u*.55-tilt*v*.55+(t?rand()*r*.4:0),z+t*tilt*h+v];
    });
    const foot=ring(0,.79),head=ring(1-r*1.58/h,1);
    for(let j=0;j<6;j++){
      const k=(j+1)%6;
      faces.push({pts:[head[j],head[k],tip],kind:2,cool},{pts:[foot[j],foot[k],head[k],head[j]],kind:1,cool});
    }tips.push(tip);
 }
 prism(-4,0,-6,28,161,-.05,.02);
 prism(-29,3,6,20,108,-.49,.12);
 prism(27,3,-14,22,125,.34,-.04,true);
 prism(6,1,24,16,88,.16,.35);
 prism(38,4,14,17,77,.64,.24);
 prism(-22,4,28,14,68,-.55,.44,true);
 prism(0,3,-28,11,90,.26,-.33);
 for(let j=0;j<20;j++){const a=tau*j/20;prism(55*cos(a),2,38*sin(a),5+rand()*8,19+rand()*34,.45*cos(a),.45*sin(a),j%4===0)}
 const layers=[[-31,28],[-18,65],[-2,83],[11,58],[7,15]].map(([y,r],i)=>Array.from({length:19},(_,k)=>{
    const a=(k+(i%2)*.55)*tau/19,l=r*(.85+rand()*.27);return [l*cos(a),y+rand()*8,l*sin(a)*.72]
 }));
 for(let h=1;h<layers.length;h++)for(let j=0;j<19;j++){
    const k=(j+1)%19,A=layers[h-1],B=layers[h];
    for(const pts of [[A[j],A[k],B[j]],[A[k],B[k],B[j]]])faces.push({pts,kind:0,metal:rand()>.9});
 }
 let start=performance.now(),click=-10000,yaw=0,target=0,last=-100,turn=0;
 button.onpointermove=e=>{const b=button.getBoundingClientRect();target=((e.clientX-b.left)/b.width-.5)*1.65};
 button.onpointerleave=()=>target=0;
 button.onclick=()=>{const now=performance.now();if(now-click>1150){click=now;if(still){turn+=.86;draw(now+100)}}};
 function draw(now){
   if(!canvas.isConnected)return;
   if(!still)requestAnimationFrame(draw);
   if(document.hidden||now-last<30)return;
   last=now;
   const t=still?5:(now-start)/1000,hit=(now-click)/1000,u=Math.min(1,t/1.2);
   yaw+=(target-yaw)*.08;
   const a=still?turn:.41*sin(t*.75)+yaw-2.2*pow(1-u,3)+tau*(1-pow(1-Math.min(1,hit/1.15),3));
   const sx=sin(a),cx=cos(a),rise=194+3*sin(t*2)+42*pow(1-u,4);
   const project=([x,y,z])=>{const w=z*cx-x*sx,depth=w*.965+y*.26,m=(1-.3*pow(1-u,4))*505/(570-depth);return [180+(x*cx+z*sx)*m,rise+(w*.26-y*.965)*m,depth]};
   g.clearRect(0,0,360,264);
   const glow=(x,y,r,color)=>{const l=g.createRadialGradient(x,y,0,x,y,r);l.addColorStop(0,color);l.addColorStop(1,'transparent');g.fillStyle=l;g.fillRect(x-r,y-r,2*r,2*r)};
   glow(177,135,129,haze);
   const items=faces.map(f=>{const pts=f.pts.map(project);return {...f,pts,z:pts.reduce((s,p)=>s+p[2],0)/pts.length}}).sort((x,y)=>x.z-y.z);
   for(const {pts,kind,cool,metal} of items){
     const [[x,y,z],[b,c,e],[i,j,k]]=pts;
     const nx=(c-y)*(k-z)-(e-z)*(j-y),ny=(e-z)*(i-x)-(b-x)*(k-z),nz=(b-x)*(j-y)-(c-y)*(i-x);
     if(nz<=0)continue;
     const len=Math.hypot(nx,ny,nz),dot=Math.max(0,(-.64*nx-.54*ny+.53*nz)/len),spec=pow(Math.max(0,((.46*nx-.22*ny+.86*nz)/len)),24);
     g.beginPath();for(const p of pts)g.lineTo(p[0],p[1]);g.closePath();
     if(kind){
       // Keep broad facets amber. Only the fine edges and sparkling tips catch pale highlights.
       const lit=dot*17+spec*11+(cool?2:0);
       const H=(h,s,l)=>'hsl('+h+','+s+'%,'+Math.min(81,l)+'%)';
       const grad=g.createLinearGradient(x,y,i,j);
       const glint=pow(Math.max(0,(-.35*nx+.2*ny+.916*nz)/len),20)*12;
       if(kind===2){
          grad.addColorStop(0,H(30,98,38+lit+glint));
          grad.addColorStop(.55,H(top,100,47+lit*.85+glint));
          grad.addColorStop(1,H(47,100,69+lit*.55));
       }else{
          grad.addColorStop(0,'#55200e');
          grad.addColorStop(.16,H(19,85,31+lit*.65+glint*.5));
          grad.addColorStop(.49,H(31,96,42+lit+glint));
          grad.addColorStop(.58,H(29,94,34+lit+glint));
          grad.addColorStop(.89,H(39,100,43+lit*.8+glint));
          grad.addColorStop(1,H(top,100,53+lit*.75));
       }
       g.fillStyle=grad;g.strokeStyle='rgba(255,218,152,.68)';g.lineWidth=.7;
     }else{
       g.fillStyle='hsl('+bottom+','+(metal?45:14)+'%,'+(6+dot*24+spec*27+(metal?15:0))+'%)';g.strokeStyle=g.fillStyle;g.lineWidth=.8
     }
     g.fill();g.stroke();
     if(kind===1){
       const [X,Y]=pts[3];
       g.save();g.clip();
       const line=(x1,y1,x2,y2,alpha,size=1)=>{g.strokeStyle='rgba(255,236,151,'+alpha+')';g.lineWidth=size;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke()};
       for(const f of [.05,.11,.19,.76,.81,.91])line(x*(1-f)+b*f,y*(1-f)+c*f,X*(1-f)+i*f,Y*(1-f)+j*f,.17,.56);
       line(x,y,i,j,.33,.65);line(x,y,X,Y,.7,1.5);
       g.beginPath();g.moveTo(x,y);g.lineTo(i,j);g.lineTo(b*.32+i*.68,c*.32+j*.68);g.fillStyle='rgba(255,228,125,'+(.12+spec*.52)+')';g.fill();
       g.beginPath();g.moveTo(X,Y);g.lineTo(b,c);g.lineTo(x*.31+X*.69,y*.31+Y*.69);g.fillStyle='rgba(61,23,2,.21)';g.fill();
       g.restore();
     }
   }
   g.globalCompositeOperation='lighter';
   for(let i=0;i<tips.length;i++){
      const [x,y]=project(tips[i]),l=pow(Math.max(0,sin(t*2.6+i*7)),10);
      if(l<.05)continue;
      glow(x,y,18*l,flash);g.fillStyle='#ffffff';g.beginPath();g.moveTo(x-10*l,y);g.lineTo(x-1,y-1);g.lineTo(x,y-16*l);g.lineTo(x+1,y-1);g.lineTo(x+10*l,y);g.lineTo(x+1,y+1);g.lineTo(x,y+16*l);g.lineTo(x-1,y+1);g.fill();
   }
   const pulse=Math.min(t,hit);
   if(pulse<1.2)for(let i=0;i<44;i++){
     const r=(1-pow(1-pulse/1.2,3))*(96+(i%7)*9);
     g.fillStyle='rgba(255,226,160,'+(1-pulse/1.2)+')';g.fillRect(180+cos(i*8)*r,151+sin(i*8)*r+25*pulse,2.5,2.5);
   }
   g.globalCompositeOperation='source-over';
 }
 requestAnimationFrame(draw);
}


function rockPanel({lesson=3,total=27,missed=2,retry=false,texture='stone1.webp',lastLesson=false}={}){
 const title=missed?(retry?'再接再厉':'本讲完成'):(retry?'全部订正':'本讲全对');
 const caption=retry?'错题重练':'随堂练习';
 const text=missed?(retry?'本讲还有 <strong>'+missed+'</strong> 道题待订正。':'完成 <strong>'+total+'</strong> 题，答对 <strong>'+(total-missed)+'</strong> 题，还有 <strong>'+missed+'</strong> 题待订正。'):(retry?'本轮订正 <strong>'+total+'</strong> 题，本讲已无错题。':'本讲 <strong>'+total+'</strong> 道练习全部答对！');
 const nav=missed?[['retry','重做错题'],['slides','查看 PPT'],['next',lastLesson?'开始自测':'继续学习']]:[['next',lastLesson?'开始自测':'继续学习'],['slides','查看 PPT'],['practice','返回练习']];
 return `<div class="ore-mask"><section class="ore-card${retry&&!missed?' ore-award':''}" role="dialog" aria-modal="true" aria-label="${title}" style="--texture:url('${texture}')">
  <div class="ore-body"></div>
  ${retry&&!missed?`<svg class="ore-flag" viewBox="0 0 280 180" aria-hidden="true">
  <defs>
   <linearGradient id="joySkin" x2=".4" y2="1"><stop stop-color="#c0fff1"/><stop offset="1" stop-color="#74d4b4"/></linearGradient>
   <radialGradient id="joyFire"><stop stop-color="#fff6ba"/><stop offset=".48" stop-color="#ff9138" stop-opacity=".88"/><stop offset="1" stop-color="#ff4d16" stop-opacity="0"/></radialGradient>
  </defs>
  <ellipse cx="140" cy="145" rx="131" ry="29" fill="url(#joyFire)"/>
  <path fill="#ffb95d" d="M79 153L41 83L95 145L83 68L120 140L153 59L154 141L238 76L177 153Z" opacity=".4"/>
  <path fill="#ffe0a2" d="M5 143L50 144L77 134L90 142L139 135L170 141L199 129L226 137L270 129L229 142L195 138L166 153L129 147L91 156L58 145Z"/>
  <g class="joy-chip" style="--dx:35px"><path fill="#5e3f35" stroke="#ffbe78" d="M32 115L46 104L66 111L61 125L42 124Z"/><path fill="#aa7145" d="M32 115L46 104L66 111L49 115Z"/><path fill="#342627" d="M49 115L66 111L61 125L42 124Z"/></g>
  <g class="joy-chip" style="--dx:-38px"><path fill="#604234" stroke="#ffbe78" d="M205 116L218 98L238 104L232 120L215 126Z"/><path fill="#b37240" d="M205 116L218 98L238 104L219 109Z"/><path fill="#382628" d="M219 109L238 104L232 120L215 126Z"/></g>
  <g class="joy-leap" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" stroke="#20322e">
   <path fill="#68bfa8" d="M96 115Q66 112 72 126Q78 136 107 129ZM140 119Q154 151 166 138Q173 130 152 114Z"/>
   <path fill="#99e8ce" d="M88 98Q54 87 53 63Q56 53 67 62L91 77ZM149 95Q180 74 184 86Q192 102 152 109Z"/>
   <g transform="rotate(-9 120 93)">
    <path fill="#4e9c89" stroke="#fff1c8" stroke-width="7" d="M72 105L79 72L104 49L138 47L161 65L173 103L151 125L105 132L81 124Z"/>
    <path fill="#4e9c89" d="M72 105L79 72L104 49L138 47L161 65L173 103L151 125L105 132L81 124Z"/>
    <path fill="url(#joySkin)" stroke="none" d="M81 102L92 72L122 60L155 69L165 100L145 118L102 123Z"/>
    <path fill="#dffff4" stroke="none" d="M82 72L106 50L135 49L118 58Z"/>
    <path fill="#98e6ca" stroke="none" d="M125 58L138 49L159 66Z"/>
    <path fill="#b1f5d1" d="M98 55L93 37L101 27L111 36L115 47L121 31L133 29L136 38L128 47Z"/>
    <path fill="none" stroke="#fff" d="M99 39L101 46M126 35L123 40"/>
    <g stroke="none" fill="#ff9280"><ellipse cx="98" cy="100" rx="8" ry="4.5"/><ellipse cx="151" cy="98" rx="8" ry="4.5"/></g>
    <path d="M99 91Q105 80 113 90M136 89Q143 79 149 89" stroke-width="4.4" fill="none"/>
    <path fill="#3a2622" d="M114 96Q124 100 136 95Q134 114 124 113Q116 113 114 96Z"/>
    <path fill="#ff9688" stroke="none" d="M119 108Q125 102 132 107Q125 116 119 108"/>
   </g>
   <g class="joy-wave">
    <path stroke="#442e25" stroke-width="8" d="M174 119L196 12"/><path stroke="#ffe1a6" stroke-width="4" d="M174 119L196 12"/>
    <path fill="#ff844d" stroke="#ffd99d" stroke-width="2.5" stroke-linejoin="miter" d="M195 18H215V22H234V18H258V29H253V40H249V53H229V57H208V53H188Z"/>
    <path fill="#fff6ce" stroke="none" d="M206 33H212V38H217V33H222V28H227V24H234V31H229V36H224V41H219V46H212V41H206Z"/>
   </g>
   <path fill="#baf1db" d="M176 87Q184 80 190 86L189 98Q180 105 174 98Z"/>
  </g>
  <g fill="#fff4ad"><path class="joy-shimmer" d="M41 23Q43 39 54 40Q43 42 41 55Q39 42 28 40Q39 39 41 23"/><path class="joy-shimmer" style="animation-delay:-.9s" d="M234 59Q236 73 249 76Q236 78 234 92Q232 78 220 76Q232 73 234 59"/><path class="joy-shimmer" style="animation-delay:-1.4s" d="M153 3L156 13L165 16L156 19L153 29L150 19L141 16L150 13Z"/></g>
  <path fill="#342623" d="M27 147L70 139L96 151L120 146L141 153L183 141L197 145L209 138L257 144L218 152L176 158L151 165L111 162L80 160Z"/>
  <path fill="#935334" d="M27 147L70 139L96 151L61 148ZM96 151L120 146L141 153L112 158ZM141 153L183 141L197 145L178 154ZM197 145L209 138L257 144L220 148Z"/>
  <path d="M27 147L70 139L96 151L120 146L141 153L183 141L197 145L209 138L257 144" fill="none" stroke="#ffc172" stroke-width="2"/>
  </svg>`:''}
  <svg class="ore-relief" viewBox="0 0 860 420" preserveAspectRatio="none" aria-hidden="true">
  <path d="M0 160L34 101L86 59L112 54L138 38L198 40L232 29L318 32L370 17L430 21L473 13L516 21L567 17L628 25L714 17L774 42L817 97L843 181L826 197L860 273L817 319L808 332L765 344L731 382L662 399L593 391L542 403L499 399L421 411L335 403L284 411L241 399L181 399L86 378L43 328L48 311L17 273L26 248Z" fill="none" stroke="#e9a774" stroke-opacity=".3" stroke-width="1.3"/>
  <path d="M31 248L6 162L44 111L87 69L139 42L79 98L64 162L40 174ZM88 377L137 373L208 394L242 384L319 398L414 391L507 395L415 411L334 403L280 410L242 399L181 399ZM800 86L837 179L817 197L855 273L796 318L788 285L818 234Z" fill="#f0b88d" opacity=".13"/>
  <path d="M94 369L174 386L207 380L245 391L299 387M33 178L34 156L76 104L90 75L134 46M570 383L613 365L629 366L652 334L684 326L690 303L719 295L740 276L784 268L795 245L834 233" fill="none" stroke="#fa7d3c" stroke-width="1.7" opacity=".8"/>
  </svg>
  ${Array.from({length:24},(_,i)=>'<i class="ore-spark" style="--dx:'+Math.round(Math.sin(i*2.4)*(70+i*5))+'px;--dy:'+(-65-i*7)+'px;animation-delay:'+(-i*.17)+'s"></i>').join('')}
  ${retry&&!missed?'':`<button type="button" class="ore-gem" title="点击旋转晶簇" aria-label="旋转金色晶簇"><canvas aria-hidden="true"></canvas></button>`}
  <button class="ore-dismiss" data-action="close" aria-label="关闭">×</button>
  <div class="ore-copy"><div class="ore-cap">第 ${String(lesson).padStart(2,'0')} 讲 · ${caption}</div><h2>${title}</h2><p>${text}</p>
  <div class="ore-actions">${nav.map(([a,label],i)=>'<button data-action="'+a+'">'+label+(!i?'　→':'')+'</button>').join('')}</div></div>
 </section></div>`;
}

function joyStreak(count=3){
 const data={3:['#a4e3c9','#578e83','手感来了！'],5:['#ffb680','#ce673c','这就叫稳！'],10:['#ffdc7d','#d58b3d','一口气拿下十题！']}[count];
 if(!data)return '';
 const [light,dark,msg]=data;
 const face=count===3?'<ellipse cx="44" cy="65" rx="3.4" ry="5"/><ellipse cx="75" cy="64" rx="3.4" ry="5"/><path d="M53 70Q60 79 67 69" fill="none" stroke="currentColor" stroke-width="3"/>':count===5?'<path d="M36 64Q42 54 49 64M68 63Q74 53 81 62" fill="none" stroke="currentColor" stroke-width="3.7"/><path d="M51 67Q59 72 68 66Q65 84 54 76Z"/><path d="M55 75Q59 72 64 75Q59 79 55 75" fill="#ff8a81"/>':'<path d="M32 58H87L83 69Q73 77 65 69L62 63H57L54 69Q43 77 36 68Z"/><path d="M43 61L40 66M49 61L45 68M72 61L69 66M78 61L74 68" stroke="#fff7cb" stroke-width="2"/><path d="M54 75Q61 80 68 73" fill="none" stroke="currentColor" stroke-width="2.7"/>';
 return `<div class="joy-burst" role="status" style="--joy:${light}">
 <svg aria-hidden="true" class="joy-face" viewBox="0 0 120 110" stroke-linecap="round" stroke-linejoin="round" color="#222022">
 <g stroke="currentColor" stroke-width="3" fill="${dark}">
 <path d="M24 66Q4 47 6 61Q8 73 24 78M95 64Q115 42 114 55Q114 69 97 76"/>
 <path d="M39 88Q26 108 48 100L54 91M69 91Q83 108 88 96L81 86"/>
 <path d="M16 75Q13 70 23 47L38 32L68 25Q74 24 81 30L97 42L104 75L90 89L69 96L32 92Z" stroke="#f6ead2" stroke-width="5"/>
 <path d="M16 75Q13 70 23 47L38 32L68 25Q74 24 81 30L97 42L104 75L90 89L69 96L32 92Z"/>
 </g>
 <path d="M23 73L35 47L62 38L89 44L97 70L80 85L42 86Z" fill="${light}"/>
 <path d="M28 46L40 34L68 27L58 37Z" fill="#ffffed" opacity=".83"/>
 <path d="M90 43L62 37L72 27Z" fill="#fff2c6" opacity=".5"/>
 <g fill="#ff806c" opacity=".83"><ellipse cx="35" cy="74" rx="6" ry="3"/><ellipse cx="84" cy="73" rx="6" ry="3"/></g>
 <g class="joy-blink" fill="currentColor">${face}</g>
 ${count===10?'<path d="M37 33L25 9L46 18L53 0L64 15L82 3L77 26Z" fill="#ffc244" stroke="#603611" stroke-width="2.4"/><path d="M52 21L55 13L62 19L58 25Z" fill="#ff6646"/>':'<path d="M45 34L42 20L47 11L56 19L61 31L63 16L75 11L78 21L71 28Z" fill="'+light+'" stroke="currentColor" stroke-width="2.3"/><path d="M46 17L49 26M68 19L67 24" stroke="white" stroke-width="2"/>'}
 <path class="joy-star" fill="#fff3a2" d="M98 9Q99 21 110 23Q100 23 98 36Q96 24 86 23Q96 21 98 9"/>
 <path class="joy-star" style="animation-delay:-.65s" fill="#fff4cc" d="M13 21Q15 30 22 31Q14 32 13 41Q11 32 4 31Q12 30 13 21"/>
 </svg>
 <div class="joy-message"><b>连对 <strong>${count}</strong> 题</b>${msg}</div>
 ${Array.from({length:count+3},(_,i)=>'<i style="--dx:'+Math.round(Math.sin(i*2.3)*95)+'px;--dy:'+(-65-i*4)+'px;animation-delay:'+(-i*.19)+'s"></i>').join('')}
 </div>`;
}

const Joy=(()=>{
    const key='zxy-practice-effects';
    let enabled=true,run=new Set(),later,fade,dialog,toast;
    try{enabled=localStorage.getItem(key)!=='off'}catch{}
    function clearToast(){
        clearTimeout(fade);toast?.remove();toast=null;
    }
    function dismiss(){
        clearTimeout(later);
        if(dialog){dialog.close();dialog.remove();dialog=null}
    }
    function onPage(){
        dismiss();
        if(!/^#(q|review)\//.test(location.hash))clearToast();
        if(['#account','#paper','#exam'].includes(location.hash))run.clear();
    }
    function switcher(){
        const button=$('#joySwitch');
        function update(){
            button.textContent=enabled?'练习动效已开启':'练习动效已关闭';
            button.setAttribute('aria-pressed',String(enabled));
        }
        update();
        button.onclick=()=>{
            enabled=!enabled;run.clear();clearToast();update();
            try{localStorage.setItem(key,enabled?'on':'off')}catch{}
        };
    }
    function show(lesson,total,retry=false){
        const missed=wrongIn(lesson).length,lastLesson=lesson===titles.length;
        dismiss();clearToast();
        const panel=document.createElement('dialog');
        dialog=panel;panel.className='joy-dialog';
        panel.innerHTML=rockPanel({lesson,total,missed,retry,lastLesson,texture:'stone1.webp'});
        const section=panel.querySelector('section');
        section.removeAttribute('role');section.removeAttribute('aria-modal');
        panel.setAttribute('aria-label',section.getAttribute('aria-label'));
        const close=()=>{
            dismiss();
            if(retry)location.replace('#lesson/'+lesson+'/practice');
        };
        panel.oncancel=e=>{e.preventDefault();close()};
        panel.onclick=e=>{
            const action=e.target.closest('button')?.dataset.action;
            if(e.target.classList.contains('ore-mask')||action==='close')return close();
            if(!action)return;
            const first=atlas.find(a=>a.lesson===lesson);
            const route={
                retry:'retry/'+lesson,
                next:lastLesson?'exam':'lesson/'+(lesson+1),
                practice:'lesson/'+lesson+'/practice',
                slides:first?'slides/'+deckOf(lesson)+'/'+slideRange(first)[0]:'lesson/'+lesson+'/pages'
            }[action];
            if(!route)return;
            dismiss();
            if(retry)location.replace('#'+route);else location.hash=route;
        };
        document.body.append(panel);panel.showModal();
        if(typeof mountGeode==='function')mountGeode(panel);
        panel.querySelector('.ore-actions button').focus({preventScroll:true});
    }
    function answered(q,ok,seen){
        if(!enabled||!/^#(q|review)\//.test(location.hash))return;
        clearTimeout(later);
        if(!ok){run.clear();clearToast()}
        const before=run.size;
        if(ok)run.add(q.id);
        if(!seen&&location.hash==='#q/'+q.id){
            const items=all.filter(t=>t.lesson===q.lesson);
            if(items.every(t=>store.records[t.id])){
                later=setTimeout(()=>{
                    if(location.hash==='#q/'+q.id)show(q.lesson,items.length);
                },850);
                return;
            }
        }
        if(run.size===before||![3,5,10].includes(run.size))return;
        clearToast();toast=document.createElement('div');
        toast.innerHTML=joyStreak(run.size);document.body.append(toast);
        fade=setTimeout(clearToast,3700);
    }
    return {answered,onPage,switcher,show,enabled:()=>enabled};
})();
