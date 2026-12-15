// Filament — one surface, three projections. No frame runs outside the viewport.
(() => {
  const scope = document.querySelector('.scope');
  const canvas = scope.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx || !window.ResizeObserver || !window.IntersectionObserver) return;
  const controls = document.querySelector('.transport');
  const buttons = [...controls.querySelectorAll('[data-form]')];
  const play = controls.querySelector('[data-play]');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const {sin, cos, PI} = Math;
  const tau = 2*PI, rows = 32, cols = 192, count = rows*cols;
  const pos = new Float32Array(count*3), from = pos.slice();
  const glyph = ['111101111001111010001','100001000100001010010','100001000100001010100','111001111000111011000','100001010000001010100','100001001000001010010','100001000101111010001'];
  const cells = [];
  glyph.forEach((row,y)=>[...row].forEach((bit,x)=>{if(bit==='1') cells.push([x,y]);}));
  // Depth palette: ultraviolet shadows, blue middle plane, green leading edge.
  const spectrum=[[175,60,255],[130,48,255],[19,192,255],[21,255,126],[170,255,220]];
  const ink = Array.from({length:32},(_,i)=>{
    const a=i/31, p=a*4, lo=Math.min(3,Math.floor(p));
    const rgb=spectrum[lo].map((v,j)=>Math.round(v+(spectrum[lo+1][j]-v)*(p-lo)));
    return `rgba(${rgb.join(',')},${.42+.58*a})`;
  });
  // Cache glyphs once. Each column moves in discrete rows on the sculpture clock.
  const symbols='FR3K01<>/{}#%*+=:;ABCDEF';
  const atlas=document.createElement('canvas');
  atlas.width=symbols.length*28;atlas.height=128;
  const pen=atlas.getContext('2d');
  pen.font='bold 23px monospace';pen.textAlign='center';
  ['#9963ff','#489cff','#36ff94','#bdffdf'].forEach((color,j)=>{
    pen.fillStyle=color;
    [...symbols].forEach((ch,i)=>pen.fillText(ch,14+i*28,24+32*j));
  });
  function rain(seconds,height){
    ctx.globalCompositeOperation='source-over';
    const rows=Math.ceil(height/16)+14;
    for(let col=0;col<32;col++){
      const step=Math.floor(seconds*(3+col*13%7));
      const head=(step+col*47+col*col*7)%rows;
      const gain=.24+.55*Math.abs(col/15.5-1);
      for(let j=0;j<13;j++){
        const y=(head-j)*16-height/2;
        if(y < -height/2 || y >= height/2)continue;
        const code=(col*37+(step-j+rows)*17+Math.floor(seconds*1.6))%symbols.length;
        const band=j===0?3:j<4?2:j<7?1:0;
        ctx.globalAlpha=gain*(1-j/14)*(j===0 ? .91 : .64);
        ctx.drawImage(atlas,code*28,band*32,28,32,col*15.5-247,y,14,16);
      }
    }
    ctx.globalAlpha=1;
  }
  let mode=0, time=0, age=0, blend=1, last=0, frame=0;
  let x=0,y=0,tx=0,ty=0,visible=false,paused=reduce.matches;
  function paint(){
    const w=canvas.width,h=canvas.height;
    ctx.clearRect(0,0,w,h);
    const unit=Math.min(w,h*1.25)/500;
    ctx.setTransform(unit,0,0,unit,w/2,h/2);
    rain(time,h/unit);
    const t=time, spin=t*.32+x*.6, tilt=.42*sin(t*.63)+y*.58;
    const c=cos(spin),s=sin(spin),ct=cos(tilt),st=sin(tilt);
    const k=blend*blend*(3-2*blend);
    ctx.globalCompositeOperation='lighter';
    for(let j=0;j<rows;j++){
      const v=j/rows, angle=tau*v+t*.72;
      ctx.beginPath();
      for(let i=0;i<cols;i++){
        const u=i/cols, a=u*tau, n=j*cols+i, p=n*3;
        let X,Y,Z;
        if(mode===0){
          // Braided torus with a travelling twist and a depth-lit rim.
          const r=126+42*cos(3*a+t*.35)+33*cos(angle+5*a);
          const dx=r*cos(2*a),dy=r*sin(2*a)*.87;
          const dz=65*sin(3*a+t*.35)+35*sin(angle+5*a);
          X=dx*c-dy*s; Y=(dx*s+dy*c)*ct-dz*st; Z=(dx*s+dy*c)*st+dz*ct;
        }else if(mode===1){
          const [gx,gy]=cells[n%cells.length], q=Math.floor(n/cells.length);
          Z=26*sin(gx*.42+gy*.3+t*2)+q%9;
          X=(gx-10)*21+((q%9)-4)*2.2+Z*x*.26;
          Y=(gy-3)*21+(Math.floor(q/9)-4.5)*2+Z*(.1+y*.3);
        }else{
          const b=(u-.5)*2, phase=7*b+v*4-t*2+x*2;
          X=b*218; Y=(v-.5)*172+(1-b*b)*(69*sin(phase)+37*cos(phase*1.6+t*3)+y*50);
          Z=150*v-72+28*cos(phase);
        }
        if(mode===0){X*=.94;Y*=.94;}
        X=pos[p]=from[p]*(1-k)+X*k;
        Y=pos[p+1]=from[p+1]*(1-k)+Y*k;
        Z=pos[p+2]=from[p+2]*(1-k)+Z*k;
        const light=Math.max(0,Math.min(31,Math.floor(16+Z*.12+6*sin(a*4+angle-t*3))));
        const intensity=mode===1?Math.max(19,light):light;
        const d=.8+intensity*.052;
        ctx.fillStyle=ink[intensity];ctx.fillRect(X-d/2,Y-d/2,d,d);
        if(mode!==1 && blend===1)ctx.lineTo(X,Y);
      }
      if(mode!==1 && blend===1){
        ctx.strokeStyle=j%8===0?'#43ffab88':j%3===0?'#a13dffa8':'#3276ff55';ctx.lineWidth=j%8===0?.95:.5;ctx.stroke();
      }
    }
    ctx.resetTransform();
  }
  function select(next){
    age=0;
    if(mode===next)return;
    from.set(pos);mode=next;blend=paused||reduce.matches?1:0;
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===mode)));
    if(paused)paint();
  }
  function tick(now){
    const dt=last?Math.min(.06,(now-last)/1000):0;last=now;
    time+=dt;age+=dt;blend=Math.min(1,blend+dt/1.25);
    x+=(tx-x)*dt*6;y+=(ty-y)*dt*6;
    if(age>6)select((mode+1)%3);
    paint();frame=requestAnimationFrame(tick);
  }
  function sync(){
    cancelAnimationFrame(frame);last=0;
    play.textContent=paused?'Play':'Pause';
    if(!paused&&visible&&!document.hidden)frame=requestAnimationFrame(tick);
  }
  function resize(){
    const scale=Math.min(devicePixelRatio,2);
    canvas.width=Math.round(scope.clientWidth*scale);canvas.height=Math.round(scope.clientHeight*scale);paint();
  }
  buttons.forEach((b,i)=>b.onclick=()=>select(i));
  play.onclick=()=>{paused=!paused;sync();};
  scope.onpointermove=e=>{
    const box=scope.getBoundingClientRect();tx=(e.clientX-box.left)/box.width*2-1;ty=(e.clientY-box.top)/box.height*2-1;
  };
  scope.onpointerleave=()=>{tx=ty=0;};
  document.addEventListener('visibilitychange',sync);
  reduce.onchange=()=>{paused=reduce.matches;blend=1;paint();sync();};
  new ResizeObserver(resize).observe(scope);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();}).observe(scope);
  resize();scope.querySelector('img').hidden=true;canvas.hidden=false;controls.hidden=false;sync();
})();