/* Original procedural miniature, made for the Dipanko Studio House portfolio. */
(function () {
  'use strict';
  let canvas = document.getElementById('house');
  const points = [], triangles = [];
  const add = (a,b) => a.map((v,i) => v+b[i]);
  const sub = (a,b) => a.map((v,i) => v-b[i]);
  const mul = (a,n) => a.map(v => v*n);
  const dot = (a,b) => a.reduce((s,v,i) => s+v*b[i],0);
  const cross = (a,b) => [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const unit = a => mul(a,1/(Math.hypot(...a)||1));
  const light = unit([-0.5,1,0.8]);
  const colorCache = {};
  function rgb(hex) {
    if (!colorCache[hex]) colorCache[hex] = hex.match(/[a-f0-9]{2}/gi).map(v => parseInt(v,16)/255);
    return colorCache[hex];
  }
  function face(a,b,c,hex,normal) {
    const n = normal || unit(cross(sub(b,a),sub(c,a)));
    const brightness = .58 + .31*Math.max(0,dot(n,light)) + .11*Math.max(0,n[1]);
    const col = rgb(hex).map(v => Math.min(1,v*brightness));
    const tri = [a,b,c];
    triangles.push({v:tri,c:col});
    for (const p of tri) points.push(...p,...col);
  }
  function quad(a,b,c,d,col,n) { face(a,b,c,col,n); face(a,c,d,col,n); }
  function box(x,y,z,w,h,d,col) {
    const X=x-w/2, R=x+w/2, Y=y, T=y+h, Z=z-d/2, F=z+d/2;
    quad([X,T,Z],[R,T,Z],[R,T,F],[X,T,F],col,[0,1,0]);
    quad([X,Y,Z],[X,Y,F],[R,Y,F],[R,Y,Z],col,[0,-1,0]);
    quad([X,Y,F],[X,T,F],[R,T,F],[R,Y,F],col,[0,0,1]);
    quad([X,Y,Z],[R,Y,Z],[R,T,Z],[X,T,Z],col,[0,0,-1]);
    quad([R,Y,Z],[R,Y,F],[R,T,F],[R,T,Z],col,[1,0,0]);
    quad([X,Y,Z],[X,T,Z],[X,T,F],[X,Y,F],col,[-1,0,0]);
  }
  function cylinder(x,y,z,rb,rt,h,col,n=12) {
    for (let i=0;i<n;i++) {
      const a=i*2*Math.PI/n, b=(i+1)*2*Math.PI/n;
      const p=[x+rb*Math.cos(a),y,z+rb*Math.sin(a)];
      const q=[x+rb*Math.cos(b),y,z+rb*Math.sin(b)];
      const r=[x+rt*Math.cos(b),y+h,z+rt*Math.sin(b)];
      const s=[x+rt*Math.cos(a),y+h,z+rt*Math.sin(a)];
      quad(p,q,r,s,col,unit([Math.cos((a+b)/2),(rb-rt)/h,Math.sin((a+b)/2)]));
      face([x,y+h,z],s,r,col,[0,1,0]);
    }
  }
  function orb(x,y,z,rx,ry,rz,col,n=9,m=5) {
    function at(i,j) {
      const t=Math.PI*i/m, a=2*Math.PI*j/n;
      return [x+rx*Math.sin(t)*Math.cos(a),y+ry*Math.cos(t),z+rz*Math.sin(t)*Math.sin(a)];
    }
    for(let i=0;i<m;i++) for(let j=0;j<n;j++) {
      const a=at(i,j), b=at(i+1,j), c=at(i+1,j+1), d=at(i,j+1);
      const mid=mul(add(add(a,b),add(c,d)),.25);
      const normal=unit([(mid[0]-x)/rx,(mid[1]-y)/ry,(mid[2]-z)/rz]);
      quad(a,b,c,d,col,normal);
    }
  }
  function slab(x,y,z,w,d,h,r,col) {
    const ring=[];
    const corners=[[x+w/2-r,z+d/2-r],[x-w/2+r,z+d/2-r],[x-w/2+r,z-d/2+r],[x+w/2-r,z-d/2+r]];
    for(let k=0;k<4;k++) for(let j=0;j<=5;j++) {
      const a=(k*90+j*18)*Math.PI/180;
      ring.push([corners[k][0]+r*Math.cos(a),corners[k][1]+r*Math.sin(a)]);
    }
    for(let i=0;i<ring.length;i++) {
      const a=ring[i], b=ring[(i+1)%ring.length];
      face([x,y+h,z],[a[0],y+h,a[1]],[b[0],y+h,b[1]],col,[0,1,0]);
      const n=unit([(a[0]+b[0])/2-x,0,(a[1]+b[1])/2-z]);
      quad([a[0],y,a[1]],[b[0],y,b[1]],[b[0],y+h,b[1]],[a[0],y+h,a[1]],col,n);
    }
  }
  const C={rock:'375769',rock2:'42687a',sand:'e1b585',grass:'6baf90',grass2:'88c39e',
    teal:'317c81',trim:'74c8ba',wood:'a6624a',wood2:'d48c63',cream:'f2d5af',
    wall:'e7bc94',dark:'273d50',glass:'71b7bc',gold:'f6bb75',coral:'e88267',
    violet:'8e83b4',leaf:'479b79',leaf2:'65b38c',white:'f8dfbb'};
  // A layered island, with faceted cliffs and a thin sea-glass rim.
  const N=28, rings=[];
  for(let j=0;j<4;j++) {
    const ring=[];
    for(let i=0;i<N;i++) {
      const a=i*2*Math.PI/N;
      const noise=1+.035*Math.sin(i*2.7)+.028*Math.cos(i*1.6);
      const scale=[1,.99,.84,.54][j];
      ring.push([6.25*Math.cos(a)*noise*scale,[-.28,-.55,-1.32,-1.72][j]+(j>1?.10*Math.sin(i*2):0),4.95*Math.sin(a)*noise*scale]);
    }
    rings.push(ring);
  }
  for(let i=0;i<N;i++) {
    const k=(i+1)%N;
    face([0,-.28,0],rings[0][i],rings[0][k],C.sand,[0,1,0]);
    for(let j=0;j<3;j++) {
      const a=rings[j][i], b=rings[j][k], c=rings[j+1][k], d=rings[j+1][i];
      const n=unit([a[0],.22,a[2]]);
      face(a,b,c,j===0?C.teal:(i%3?C.rock:C.rock2),n);
      face(a,c,d,j===0?C.teal:(i%2?C.rock2:C.rock),n);
    }
  }
  slab(0,-.26,0,10.2,7.35,.15,.42,C.grass);
  slab(0,-.10,0,9.45,6.65,.12,.23,C.dark);
  slab(0,.02,0,9.40,6.6,.09,.20,C.trim);
  slab(0,.11,0,9.15,6.36,.16,.15,C.wood);
  // Four floors and their inlaid boards.
  const floorColors=['d69572','bb907d','b5a0a1','d5a17e'];
  for(let ix=0;ix<2;ix++) for(let iz=0;iz<2;iz++) {
    const x=ix?2.25:-2.25, z=iz?1.55:-1.55;
    box(x,.27,z,4.47,.05,3.07,floorColors[ix*2+iz]);
    for(let p=0;p<9;p++) box(x-1.98+p*.49,.322,z,.012,.006,3.00,'b17f68');
  }
  // Back and side walls are cut away at the front to reveal the rooms.
  box(0,.32,-3.11,9.03,2.00,.15,C.wall);
  box(-4.48,.32,0,.15,2.00,6.20,C.wall);
  box(0,2.30,-3.11,9.24,.12,.25,C.teal);
  box(-4.48,2.30,0,.25,.12,6.30,C.teal);
  box(4.48,.32,-1.57,.14,.68,3.10,C.cream);
  box(0,.32,3.10,8.95,.18,.12,C.cream);
  box(0,.32,-1.56,.13,1.28,3.04,C.cream);
  box(0,1.60,-1.56,.19,.08,3.05,C.teal);
  box(-2.24,.32,0,4.36,.68,.13,C.cream);
  box(2.24,.32,0,4.36,.36,.13,C.cream);
  // Window frames and glass panes on the back wall.
  for(const x of [-2.35,2.20]) {
    box(x,.91,-3.005,2.30,1.14,.06,C.dark);
    box(x,.99,-2.96,2.12,.97,.05,C.glass);
    box(x,1.00,-2.92,.07,.95,.05,C.cream);
    box(x,1.46,-2.92,2.11,.06,.05,C.cream);
    box(x,.91,-2.91,2.42,.08,.18,C.wood2);
  }
  // About room, with a sofa, rug, side table and a shelf.
  cylinder(-2.20,.33,1.73,1.22,1.22,.025,'e3b591',32);
  box(-2.35,.37,.78,2.05,.30,.67,C.teal);
  box(-2.35,.65,.52,2.05,.55,.19,C.teal);
  box(-3.35,.62,.78,.16,.43,.69,C.teal);
  box(-1.35,.62,.78,.16,.43,.69,C.teal);
  for(const x of [-2.83,-1.87]) box(x,.67,.88,.88,.12,.48,C.trim);
  cylinder(-2.22,.36,1.88,.15,.15,.34,C.wood,10);
  cylinder(-2.22,.70,1.88,.53,.53,.09,C.cream,18);
  cylinder(-2.08,.80,1.82,.07,.09,.16,C.coral,10);
  box(-4.22,.34,1.7,.37,.15,1.52,C.wood);
  box(-4.22,1.10,1.7,.37,.10,1.52,C.wood2);
  for(let i=0;i<6;i++) box(-4.18,1.21,1.11+i*.21,.25,.35+(i%3)*.10,.15,[C.coral,C.gold,C.teal,C.violet][i%4]);
  // Skills room, with a workbench, monitor and stacked books.
  box(-2.26,.86,-1.63,2.45,.12,.94,C.wood2);
  for(const x of [-3.25,-1.27]) for(const z of [-1.97,-1.30]) box(x,.34,z,.12,.53,.12,C.wood);
  box(-2.26,.98,-1.88,.14,.28,.13,C.dark);
  box(-2.26,1.22,-1.88,1.18,.66,.13,C.dark);
  box(-2.26,1.29,-1.80,1.03,.49,.03,C.trim);
  for(let i=0;i<3;i++) box(-2.40,1.39+i*.12,-1.775,.55-i*.09,.026,.018,C.dark);
  box(-2.25,.99,-1.36,.86,.045,.22,C.cream);
  box(-3.21,.99,-1.65,.27,.10,.38,C.coral);
  cylinder(-2.25,.34,-.75,.21,.21,.16,C.dark);
  cylinder(-2.25,.50,-.75,.07,.07,.26,C.dark);
  cylinder(-2.25,.74,-.75,.34,.34,.12,C.violet);
  // Projects room, a display wall and three miniature project plinths.
  box(2.21,.34,-2.38,3.48,.15,.70,C.wood);
  for(let i=0;i<3;i++) {
    const x=.95+i*1.24;
    cylinder(x,.34,-1.22,.43,.43,.43,C.cream,16);
    cylinder(x,.77,-1.22,.46,.46,.07,C.teal,16);
    if(i===0) orb(x,1.13,-1.22,.29,.29,.29,C.gold);
    if(i===1) { box(x,.86,-1.22,.46,.49,.46,C.violet); box(x,1.35,-1.22,.28,.21,.28,C.trim); }
    if(i===2) cylinder(x,.85,-1.22,.34,.08,.65,C.coral,6);
  }
  // Contact room, with a small counter and a mailbox.
  slab(2.18,.33,1.66,2.65,2.12,.025,.36,'e4b48c');
  box(2.14,.36,.67,2.23,.59,.59,C.teal);
  box(2.14,.94,.67,2.42,.11,.72,C.wood2);
  box(2.12,1.05,.65,.13,.29,.13,C.dark);
  box(2.12,1.31,.65,.74,.49,.13,C.dark);
  box(2.12,1.36,.725,.61,.36,.025,C.glass);
  cylinder(3.45,.34,2.02,.29,.29,.12,C.dark);
  cylinder(3.45,.46,2.02,.09,.09,.72,C.wood);
  box(3.45,1.15,2.02,.63,.37,.46,C.coral);
  box(3.45,1.39,2.255,.40,.045,.018,C.dark);
  // Potted plants, small garden stones and palms around the house.
  function plant(x,y,z,s) {
    cylinder(x,y,z,.18*s,.25*s,.28*s,C.wood2,10);
    for(let i=0;i<5;i++) {
      const a=i*2*Math.PI/5;
      orb(x+.12*s*Math.cos(a),y+.43*s+(i%2)*.12*s,z+.12*s*Math.sin(a),.13*s,.26*s,.13*s,i%2?C.leaf:C.leaf2,7,4);
    }
  }
  plant(-3.84,.33,2.58,.85); plant(.57,.33,2.50,.85);
  plant(3.92,.33,-2.36,.85); plant(-3.82,.33,-2.55,.72);
  function palm(x,z,h) {
    cylinder(x,-.11,z,.27,.21,.16,C.sand,12);
    for(let j=0;j<5;j++) {
      const t=j/5, dx=.28*t;
      cylinder(x+dx,-.01+h*t,z,.105-.035*t,.09-.035*t,h/5,C.wood2,8);
    }
    const cx=x+.28, cy=h, cz=z;
    orb(cx,cy,cz,.19,.20,.19,C.gold,7,4);
    for(let i=0;i<8;i++) {
      const a=i*Math.PI/4, vx=Math.cos(a), vz=Math.sin(a);
      const root=[cx,cy,cz], mid=[cx+.55*vx,cy+.19,cz+.55*vz];
      const l=[mid[0]-.18*vz,mid[1]-.03,mid[2]+.18*vx];
      const r=[mid[0]+.18*vz,mid[1]-.03,mid[2]-.18*vx];
      const tip=[cx+1.04*vx,cy-.17,cz+1.04*vz];
      face(root,l,mid,C.leaf2,[0,1,0]); face(root,mid,r,C.leaf,[0,1,0]);
      face(l,tip,mid,C.leaf2,[0,1,0]); face(mid,tip,r,C.leaf,[0,1,0]);
    }
  }
  palm(-5.15,-1.75,2.12); palm(-4.99,-3.00,1.55); palm(5.00,-1.85,1.88);
  for(let i=0;i<18;i++) {
    const a=i*2*Math.PI/18, x=5.53*Math.cos(a), z=4.10*Math.sin(a);
    orb(x,-.10,z,.18+(i%3)*.04,.11+(i%2)*.05,.17,i%3?C.grass2:C.sand,7,4);
  }
  // Renderer uses an orthographic camera, with a 2D projection fallback.
  let gl=canvas.getContext('webgl',{alpha:true,antialias:true,preserveDrawingBuffer:true});
  let ctx=null, program, loc, buffer;
  if(gl) {
    const vs='attribute vec3 p; attribute vec3 c; uniform vec3 r; uniform vec3 u; uniform vec3 b; uniform vec3 t; uniform vec2 e; varying vec3 v; void main(){vec3 d=p-t; gl_Position=vec4(dot(d,r)/e.x,dot(d,u)/e.y,-dot(d,b)/40.0,1.0);v=c;}';
    const fs='precision mediump float; varying vec3 v; void main(){gl_FragColor=vec4(v,1.0);}';
    function shader(type,src) {
      const s=gl.createShader(type); gl.shaderSource(s,src); gl.compileShader(s);
      if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      return s;
    }
    try {
      program=gl.createProgram(); gl.attachShader(program,shader(gl.VERTEX_SHADER,vs)); gl.attachShader(program,shader(gl.FRAGMENT_SHADER,fs)); gl.linkProgram(program);
      if(!gl.getProgramParameter(program,gl.LINK_STATUS)) throw new Error('Renderer unavailable');
      gl.useProgram(program);
      loc={}; for(const name of ['r','u','b','t','e']) loc[name]=gl.getUniformLocation(program,name);
      const p=gl.getAttribLocation(program,'p'), c=gl.getAttribLocation(program,'c');
      buffer=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,buffer); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(points),gl.STATIC_DRAW);
      gl.enableVertexAttribArray(p); gl.vertexAttribPointer(p,3,gl.FLOAT,false,24,0);
      gl.enableVertexAttribArray(c); gl.vertexAttribPointer(c,3,gl.FLOAT,false,24,12);
      gl.enable(gl.DEPTH_TEST); gl.clearColor(0,0,0,0);
    } catch(err) { console.error(err); gl=null; }
  }
  if(!gl) {
    if (canvas.getContext('webgl')) {
      const replacement=canvas.cloneNode(false); canvas.replaceWith(replacement);
      canvas=replacement; ctx=canvas.getContext('2d');
    } else ctx=canvas.getContext('2d');
  }
  const anchors={about:[-2.35,1.20,1.85],skills:[-2.25,2.25,-1.55],projects:[2.20,2.00,-1.20],contact:[2.30,1.90,1.80]};
  const targets={overview:[0,.35,0],about:[-2.10,.65,1.15],skills:[-2.0,1.0,-1.35],projects:[2.0,.95,-1.35],contact:[2.1,.75,1.20]};
  let room='overview', angle=.66, desiredAngle=.66, scale=1, target=[0,.35,0], frame=0, lastW=0, lastH=0;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const markers=Array.from(document.querySelectorAll('.hotspot'));
  function draw() {
    frame=0;
    const rect=canvas.getBoundingClientRect(), w=rect.width, h=rect.height;
    if(!w||!h) return;
    const dpr=Math.min(devicePixelRatio||1,2);
    if(w!==lastW||h!==lastH) {
      const active=gl?canvas:document.getElementById('house');
      active.width=Math.round(w*dpr); active.height=Math.round(h*dpr); lastW=w; lastH=h;
    }
    const dest=targets[room], desiredScale=room==='overview'?1:.79;
    const ease=reduced?1:.12;
    angle+=(desiredAngle-angle)*ease; scale+=(desiredScale-scale)*ease;
    target=target.map((v,i)=>v+(dest[i]-v)*ease);
    const back=unit([Math.sin(angle),.92,Math.cos(angle)]);
    const right=unit(cross([0,1,0],back)), up=unit(cross(back,right));
    const aspect=w/h, halfY=Math.max(5.05,7.00/aspect)*scale, halfX=halfY*aspect;
    function project(p) {
      const d=sub(p,target);
      return [w*(.5+dot(d,right)/(2*halfX)),h*(.5-dot(d,up)/(2*halfY)),dot(d,back)];
    }
    if(gl) {
      gl.viewport(0,0,canvas.width,canvas.height); gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      gl.uniform3fv(loc.r,right); gl.uniform3fv(loc.u,up); gl.uniform3fv(loc.b,back); gl.uniform3fv(loc.t,target); gl.uniform2f(loc.e,halfX,halfY);
      gl.drawArrays(gl.TRIANGLES,0,points.length/6);
    } else if(ctx) {
      ctx.setTransform(dpr,0,0,dpr,0,0); ctx.clearRect(0,0,w,h);
      const projected=triangles.map(tr=>({v:tr.v.map(project),c:tr.c}));
      projected.sort((a,b)=>a.v.reduce((s,p)=>s+p[2],0)-b.v.reduce((s,p)=>s+p[2],0));
      for(const tr of projected) {
        ctx.fillStyle='rgb('+tr.c.map(v=>Math.round(v*255)).join(',')+')';
        ctx.beginPath(); ctx.moveTo(tr.v[0][0],tr.v[0][1]); ctx.lineTo(tr.v[1][0],tr.v[1][1]); ctx.lineTo(tr.v[2][0],tr.v[2][1]); ctx.closePath(); ctx.fill();
      }
    }
    for(const el of markers) {
      const p=project(anchors[el.dataset.room]); el.style.left=p[0]+'px'; el.style.top=p[1]+'px';
    }
    if(Math.abs(desiredAngle-angle)>.001||Math.abs(desiredScale-scale)>.001||target.some((v,i)=>Math.abs(v-dest[i])>.001)) frame=requestAnimationFrame(draw);
  }
  function render() { if(!frame) frame=requestAnimationFrame(draw); }
  window.StudioScene={
    select(name) { if(targets[name]) { room=name; render(); } },
    reset() { desiredAngle=.66; render(); }
  };
  let dragging=false, previous=0;
  const input=document.getElementById('house');
  input.addEventListener('pointerdown',e=>{
    if(e.pointerType==='mouse'&&e.button!==0) return;
    dragging=true; previous=e.clientX; input.setPointerCapture(e.pointerId); input.classList.add('dragging');
  });
  input.addEventListener('pointermove',e=>{
    if(!dragging) return;
    desiredAngle+=(e.clientX-previous)*.008; previous=e.clientX; render();
  });
  function stop() { dragging=false; input.classList.remove('dragging'); }
  input.addEventListener('pointerup',stop); input.addEventListener('pointercancel',stop); input.addEventListener('lostpointercapture',stop);
  new ResizeObserver(render).observe(document.getElementById('scene-wrap'));
  render();
})();
