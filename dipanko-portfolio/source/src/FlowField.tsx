import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { gsap } from 'gsap'
import { BusFallback, SculptureFallback } from './Art'
import { featured } from './content'

const ink = 0x283666
const violet = 0x9b9cff
const ice = 0x73e4f4
const soft = 0xc7c7ff

function random(seed: number) {
  let n = seed
  return () => { n = (n * 16807) % 2147483647; return (n - 1) / 2147483646 }
}

function glass(color: number, opacity = .82) {
  return new THREE.MeshPhysicalMaterial({
    color, metalness: .48, roughness: .22, clearcoat: 1, clearcoatRoughness: .17,
    transparent: true, opacity, side: THREE.DoubleSide,
  })
}

function edges(geometry: THREE.BufferGeometry, color: number, opacity = .8) {
  return new THREE.LineSegments(new THREE.EdgesGeometry(geometry, 22),
    new THREE.LineBasicMaterial({ color, transparent: true, opacity }))
}

function tube(points: THREE.Vector3[], radius: number, color: number, closed = false) {
  return new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points, closed), 100, radius, 8, closed),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity: .9 }),
  )
}

function sculpture() {
  const g = new THREE.Group()
  const points: THREE.Vector3[]=[]
  for(let i=0;i<240;i++) {
    const t=i/240*Math.PI*2, r=1.02+.42*Math.cos(3*t)
    points.push(new THREE.Vector3(r*Math.cos(2*t),.62*Math.sin(3*t),r*Math.sin(2*t)))
  }
  const curve=new THREE.CatmullRomCurve3(points,true)
  const frames=curve.computeFrenetFrames(300,true)
  const vertices:number[]=[], colors:number[]=[], indices:number[]=[]
  const left:THREE.Vector3[]=[], right:THREE.Vector3[]=[]
  const ca=new THREE.Color(0xa59dff), cb=new THREE.Color(0x71e2ef), color=new THREE.Color()
  for(let i=0;i<=300;i++) {
    const t=i/300, p=curve.getPointAt(t), a=t*Math.PI*6
    const side=frames.normals[i].clone().multiplyScalar(Math.cos(a))
      .addScaledVector(frames.binormals[i],Math.sin(a)).multiplyScalar(.19)
    const l=p.clone().sub(side), r=p.clone().add(side)
    if(i<300) {left.push(l);right.push(r)}
    vertices.push(l.x,l.y,l.z,r.x,r.y,r.z)
    color.lerpColors(ca,cb,(Math.sin(t*Math.PI*4)+1)/2)
    colors.push(color.r,color.g,color.b,color.r,color.g,color.b)
    if(i<300) {const k=i*2;indices.push(k,k+1,k+2,k+1,k+3,k+2)}
  }
  const geo=new THREE.BufferGeometry()
  geo.setIndex(indices);geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3))
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));geo.computeVertexNormals()
  const mat=new THREE.MeshPhysicalMaterial({
    color:0xffffff,vertexColors:true,metalness:.35,roughness:.22,clearcoat:1,
    emissive:0x28245e,emissiveIntensity:.24,side:THREE.DoubleSide,transparent:true,opacity:.94,
  })
  g.add(new THREE.Mesh(geo,mat),tube(left,.012,soft,true),tube(right,.012,ice,true))
  const orbitPoints:THREE.Vector3[]=[]
  for(let i=0;i<100;i++) {
    const t=i/100*Math.PI*2
    orbitPoints.push(new THREE.Vector3(1.75*Math.cos(t),.35*Math.sin(t),1.75*Math.sin(t)))
  }
  g.add(tube(orbitPoints,.006,violet,true))
  const spark=new THREE.Mesh(new THREE.OctahedronGeometry(.09),new THREE.MeshBasicMaterial({color:soft,transparent:true}))
  spark.position.set(1.75,0,0);g.add(spark)
  g.rotation.z=-.25
  return g
}

function circuit() {
  const g = new THREE.Group()
  const curve = new THREE.CatmullRomCurve3([
    [-1.7,0,-.3],[-1.1,.12,-1.1],[.15,.1,-1.05],[1.65,.15,-.65],
    [1.5,0,.5],[.55,-.12,1.1],[-.4,-.1,.5],[-1.5,0,.9],
  ].map(([x,y,z])=>new THREE.Vector3(x,y,z)),true)
  const verts: number[] = [], indices: number[] = [], left: THREE.Vector3[] = [], right: THREE.Vector3[] = []
  for(let i=0;i<=160;i++) {
    const t=i/160, p=curve.getPointAt(t), tangent=curve.getTangentAt(t)
    const side=new THREE.Vector3(-tangent.z,0,tangent.x).normalize().multiplyScalar(.2)
    const a=p.clone().add(side), b=p.clone().sub(side)
    left.push(a); right.push(b); verts.push(a.x,a.y,a.z,b.x,b.y,b.z)
    if(i<160) { const k=i*2; indices.push(k,k+1,k+2,k+1,k+3,k+2) }
  }
  const geo=new THREE.BufferGeometry()
  geo.setIndex(indices); geo.setAttribute('position',new THREE.Float32BufferAttribute(verts,3)); geo.computeVertexNormals()
  g.add(new THREE.Mesh(geo,glass(ink,.95)),tube(left,.025,ice,true),tube(right,.025,violet,true))
  const car=new THREE.Mesh(new RoundedBoxGeometry(.24,.14,.42,4,.05),glass(ice))
  car.name='car'; g.add(car)
  const dash: THREE.Vector3[]=[]
  for(let i=0;i<100;i++) { const p=curve.getPointAt(i/100); p.y+=.015; dash.push(p) }
  const line=new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(dash),new THREE.LineDashedMaterial({color:soft,dashSize:.08,gapSize:.09,transparent:true,opacity:.8}))
  line.computeLineDistances(); g.add(line)
  g.userData.update=(t:number)=>{
    const f=(t*.08)%1, p=curve.getPointAt(f), v=curve.getTangentAt(f)
    car.position.copy(p); car.position.y+=.09; car.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),v)
  }
  return g
}

function particles() {
  const g=new THREE.Group(), rand=random(24), n=9000
  const positions=new Float32Array(n*3), sphere=new Float32Array(n*3), letters=new Float32Array(n*3)
  const canvas=document.createElement('canvas'); canvas.width=260; canvas.height=160
  const ctx=canvas.getContext('2d')!
  ctx.fillStyle='#fff'; ctx.font='bold 112px Arial'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText('Aa',130,82)
  const pixels=ctx.getImageData(0,0,260,160).data, coords: number[][]=[]
  for(let y=0;y<160;y+=2) for(let x=0;x<260;x+=2) if(pixels[(y*260+x)*4+3]>100) coords.push([x,y])
  for(let i=0;i<n;i++) {
    const a=rand()*Math.PI*2, y=rand()*2-1, r=Math.sqrt(1-y*y)*1.3
    sphere.set([Math.cos(a)*r,y*1.3,Math.sin(a)*r],i*3)
    const c=coords[Math.floor(rand()*coords.length)] || [130,80]
    letters.set([(c[0]-130)/70,(80-c[1])/70,(rand()-.5)*.18],i*3)
  }
  positions.set(sphere)
  const geo=new THREE.BufferGeometry(); geo.setAttribute('position',new THREE.BufferAttribute(positions,3))
  const points=new THREE.Points(geo,new THREE.PointsMaterial({color:ice,size:.027,transparent:true,opacity:.9,depthWrite:false,blending:THREE.AdditiveBlending}))
  g.add(points)
  g.userData.update=(t:number)=>{
    const f=(Math.sin(t*.7-1.2)+1)/2
    for(let i=0;i<n*3;i++) positions[i]=sphere[i]*(1-f)+letters[i]*f
    geo.attributes.position.needsUpdate=true
    points.rotation.y=Math.sin(t*.4)*.3
  }
  return g
}

function stack() {
  const g=new THREE.Group()
  const geo=new RoundedBoxGeometry(1.45,.35,1.45,4,.06)
  for(let i=0;i<8;i++) {
    const block=new THREE.Group()
    const mat=glass(new THREE.Color().lerpColors(new THREE.Color(ink),new THREE.Color(ice),i/9).getHex(),.9)
    block.add(new THREE.Mesh(geo,mat),edges(geo,soft,.65))
    block.position.set(Math.sin(i*1.8)*.18,-1.4+i*.39,Math.cos(i*1.5)*.12)
    block.rotation.y=i*.035
    g.add(block)
  }
  return g
}

function pads() {
  const g=new THREE.Group(), colors=[0x7cd8ed,0x9892ff,0xe3a5cb,0xf0bf92]
  const geo=new RoundedBoxGeometry(1.18,.25,1.18,6,.16)
  colors.forEach((c,i)=>{
    const p=new THREE.Group()
    p.add(new THREE.Mesh(geo,glass(c,.9)),edges(geo,c,.95))
    p.position.set((i%2-.5)*1.38,(i===1?.12:0),(Math.floor(i/2)-.5)*1.38)
    g.add(p)
  })
  return g
}

function galaxy() {
  const g=new THREE.Group(), rand=random(91), n=12000
  const pos=new Float32Array(n*3), colors=new Float32Array(n*3)
  const a=new THREE.Color(ice), b=new THREE.Color(violet), col=new THREE.Color()
  for(let i=0;i<n;i++) {
    const r=Math.pow(rand(),.65)*1.85, angle=(i%4)*Math.PI/2+r*2.5+(rand()-.5)*.55
    pos.set([Math.cos(angle)*r,(rand()-.5)*.25*(1-r/2),Math.sin(angle)*r],i*3)
    col.lerpColors(a,b,r/1.85); colors.set([col.r,col.g,col.b],i*3)
  }
  const geo=new THREE.BufferGeometry()
  geo.setAttribute('position',new THREE.BufferAttribute(pos,3)); geo.setAttribute('color',new THREE.BufferAttribute(colors,3))
  g.add(new THREE.Points(geo,new THREE.PointsMaterial({size:.028,vertexColors:true,transparent:true,opacity:.95,blending:THREE.AdditiveBlending,depthWrite:false})))
  const core=new THREE.Mesh(new THREE.SphereGeometry(.14,20,20),new THREE.MeshBasicMaterial({color:soft}))
  g.add(core); g.rotation.z=.22
  return g
}

function showcase() {
  const g=new THREE.Group()
  const shell=glass(0x344b73,.97)
  const roof=glass(0x7192bf,.95)
  const warm=new THREE.MeshBasicMaterial({color:0xffbc72,transparent:true,opacity:.95})
  const cool=new THREE.MeshBasicMaterial({color:0x70ddf1,transparent:true,opacity:.9})
  const block=(size:[number,number,number], at:[number,number,number], mat:THREE.Material, radius=.035)=>{
    const mesh=new THREE.Mesh(new RoundedBoxGeometry(...size,3,radius),mat)
    mesh.position.set(...at);g.add(mesh);return mesh
  }
  block([2.9,.18,2.55],[0,-1.35,0],shell,.08)
  block([2.7,.04,2.35],[0,-1.24,0],roof)
  block([1.36,.2,1.16],[0,-1.1,0],roof)
  block([1.22,2.18,1.04],[0,0,0],shell)
  block([1,.36,.86],[0,1.25,0],shell)
  block([1.1,.07,.96],[0,1.46,0],roof)
  block([.55,.12,.5],[0,1.55,0],shell)
  block([.035,.42,.035],[0,1.77,0],roof,.01)
  const beacon=new THREE.Mesh(new THREE.SphereGeometry(.07,16,12),warm)
  beacon.position.y=2;g.add(beacon)
  const pane=new THREE.BoxGeometry(.12,.10,.018)
  for(let floor=0;floor<13;floor++) {
    for(let col=0;col<7;col++) {
      if((floor*7+col*11)%9===0) continue
      const window=new THREE.Mesh(pane,(floor+col)%5===0?cool:warm)
      window.position.set(-.51+col*.17,-.98+floor*.16,.53);g.add(window)
    }
    for(let col=0;col<5;col++) {
      if((floor*3+col*7)%8===0) continue
      const window=new THREE.Mesh(pane,(floor+col)%4===0?cool:warm)
      window.rotation.y=Math.PI/2
      window.position.set(.62,-.98+floor*.16,-.4+col*.2);g.add(window)
    }
  }
  for(let i=0;i<2;i++) {
    const ring=new THREE.Mesh(new THREE.TorusGeometry(1.62+i*.13,.012,8,100),
      new THREE.MeshBasicMaterial({color:i?violet:ice,transparent:true,opacity:.75}))
    ring.rotation.x=Math.PI/2;ring.position.y=-1.45-i*.08;g.add(ring)
  }
  return g
}

function orbit() {
  const g=new THREE.Group()
  const core=new THREE.Mesh(new THREE.IcosahedronGeometry(.65,2),glass(ink))
  g.add(core, new THREE.LineSegments(new THREE.WireframeGeometry(core.geometry),new THREE.LineBasicMaterial({color:violet,transparent:true,opacity:.35})))
  for(let i=0;i<3;i++) {
    const ring=new THREE.Mesh(new THREE.TorusGeometry(1.22+i*.13,.018,8,100),new THREE.MeshBasicMaterial({color:i===1?ice:violet}))
    ring.rotation.set(Math.PI/2+i*.55,i*.65,i*.7); g.add(ring)
  }
  return g
}

function envelope() {
  const g=new THREE.Group(), geo=new RoundedBoxGeometry(2.2,.1,1.45,4,.08)
  g.add(new THREE.Mesh(geo,glass(ink)),edges(geo,violet))
  const v=(x:number,z:number)=>new THREE.Vector3(x,.075,z)
  g.add(tube([v(-1,-.62),v(0,.12),v(1,-.62)],.022,ice))
  g.add(tube([v(-1,.62),v(-.28,-.03)],.014,violet),tube([v(1,.62),v(.28,-.03)],.014,violet))
  for(let i=0;i<2;i++) {
    const arc=new THREE.Mesh(new THREE.TorusGeometry(.28+i*.2,.012,8,50,Math.PI),new THREE.MeshBasicMaterial({color:ice,transparent:true,opacity:.75}))
    arc.rotation.x=Math.PI/2; arc.position.set(0,.1,-.8); g.add(arc)
  }
  return g
}

function stormRun() {
  const g=new THREE.Group()
  const hullMat=glass(0x536da8,.98), trimMat=glass(ice,.95)
  const hull=new THREE.Mesh(new THREE.SphereGeometry(1,32,16),hullMat)
  hull.scale.set(1.18,.31,.44); hull.position.set(-.45,.04,.15); g.add(hull)
  const cabin=new THREE.Mesh(new RoundedBoxGeometry(.58,.48,.56,4,.07),glass(0x95a8e9,.98))
  cabin.position.set(-.5,.35,.15); g.add(cabin)
  const roof=new THREE.Mesh(new RoundedBoxGeometry(.67,.07,.64,4,.03),trimMat)
  roof.position.set(-.5,.61,.15); g.add(roof)
  const tower=new THREE.Mesh(new THREE.CylinderGeometry(.15,.3,1.65,32),glass(soft,.95))
  tower.position.set(1.06,.55,-.48); g.add(tower)
  for(const y of [.25,.78]) {
    const band=new THREE.Mesh(new THREE.CylinderGeometry(y>.5?.2:.25,y>.5?.22:.27,.16,32),glass(0xd38eae,.95))
    band.position.set(1.06,y,-.48); g.add(band)
  }
  const lamp=new THREE.Mesh(new THREE.SphereGeometry(.2,20,16),new THREE.MeshBasicMaterial({color:0xffdd9a}))
  lamp.position.set(1.06,1.45,-.48); g.add(lamp)
  const cap=new THREE.Mesh(new THREE.ConeGeometry(.26,.21,24),trimMat)
  cap.position.set(1.06,1.68,-.48); g.add(cap)
  for(let j=0;j<3;j++) {
    const pts:THREE.Vector3[]=[]
    for(let i=0;i<=70;i++) {
      const x=-1.85+i/70*3.7
      pts.push(new THREE.Vector3(x,-.35-j*.08+Math.sin(x*4+j)*.055,-.7+j*.68))
    }
    g.add(tube(pts,.012,j===1?ice:violet))
  }
  return g
}

function raceBike() {
  const g=new THREE.Group()
  const metal=glass(0x6275b2,.98), trim=glass(ice,.95)
  const rubber=new THREE.MeshStandardMaterial({color:0x17213c,roughness:.72,metalness:.2})
  const light=new THREE.MeshBasicMaterial({color:0x9cefff})
  const accent=new THREE.MeshBasicMaterial({color:0xf09bbd})
  const point=(x:number,y:number,z=0)=>new THREE.Vector3(x,y,z)
  const rod=(a:THREE.Vector3,b:THREE.Vector3,r:number,mat:THREE.Material)=>{
    const mesh=new THREE.Mesh(new THREE.CylinderGeometry(r,r,a.distanceTo(b),16),mat)
    mesh.position.copy(a).add(b).multiplyScalar(.5)
    mesh.quaternion.setFromUnitVectors(point(0,1),b.clone().sub(a).normalize())
    g.add(mesh)
  }
  for(const x of [-1.12,1.12]) {
    const wheel=new THREE.Mesh(new THREE.TorusGeometry(.45,.115,16,48),rubber)
    wheel.position.set(x,-.43,0);g.add(wheel)
    const rim=new THREE.Mesh(new THREE.TorusGeometry(.34,.032,12,48),trim)
    rim.position.set(x,-.43,.03);g.add(rim)
    for(let i=0;i<6;i++) {
      const a=i*Math.PI/3
      rod(point(x,-.43),point(x+.31*Math.cos(a),-.43+.31*Math.sin(a)),.018,metal)
    }
    rod(point(x,-.43,-.17),point(x,-.43,.17),.10,metal)
  }
  for(const z of [-.12,.12]) {
    rod(point(-1.12,-.43,z),point(-.22,.03,z),.055,metal)
    rod(point(1.12,-.43,z),point(.77,.43,z),.05,trim)
    rod(point(-.22,.03,z),point(.77,.43,z),.06,metal)
  }
  const body=new THREE.Mesh(new RoundedBoxGeometry(1.05,.42,.51,4,.13),metal)
  body.position.set(.02,.14,0);body.rotation.z=.17;g.add(body)
  const seat=new THREE.Mesh(new RoundedBoxGeometry(.72,.13,.44,4,.06),rubber)
  seat.position.set(-.61,.36,0);seat.rotation.z=-.12;g.add(seat)
  const nose=new THREE.Mesh(new RoundedBoxGeometry(.36,.34,.45,4,.09),trim)
  nose.position.set(.69,.43,0);nose.rotation.z=.3;g.add(nose)
  rod(point(.76,.51,-.42),point(.76,.51,.42),.038,metal)
  const lamp=new THREE.Mesh(new THREE.SphereGeometry(.12,20,12),light)
  lamp.position.set(.88,.44,0);g.add(lamp)
  const tail=new THREE.Mesh(new RoundedBoxGeometry(.12,.10,.32,3,.035),accent)
  tail.position.set(-.98,.3,0);g.add(tail)
  for(let j=0;j<3;j++) {
    const pts:THREE.Vector3[]=[]
    for(let i=0;i<=40;i++) {
      const t=i/40
      pts.push(point(-1.28-t*.72,-.38+j*.13+Math.sin(t*3)*.04,(j-1)*.12))
    }
    g.add(tube(pts,.009,j===1?ice:violet))
  }
  return g
}

function coach() {
  const g=new THREE.Group()
  const body=glass(0x777fe8,.98), windows=glass(0x20386a,.97)
  const trim=new THREE.MeshStandardMaterial({color:0xb7dce9,metalness:.7,roughness:.24})
  const dark=new THREE.MeshStandardMaterial({color:0x19233d,metalness:.25,roughness:.65})
  const light=new THREE.MeshBasicMaterial({color:0xa0ecfa})
  const red=new THREE.MeshBasicMaterial({color:0xf28d9d})
  const box=(size:[number,number,number], at:[number,number,number], mat:THREE.Material, radius=.04)=>{
    const mesh=new THREE.Mesh(new RoundedBoxGeometry(...size,4,radius),mat)
    mesh.position.set(...at);g.add(mesh);return mesh
  }
  box([3.65,1.2,.98],[0,0,0],body,.15)
  box([3.46,.15,.87],[-.04,.62,0],trim,.07)
  box([3.4,.18,.87],[0,-.61,0],dark,.06)
  box([1.05,.1,.56],[-.45,.73,0],body,.05)
  for(const side of [-1,1]) {
    const z=side*.495
    box([3.18,.48,.035],[-.08,.25,z],windows,.045)
    for(let i=0;i<7;i++) {
      box([.027,.46,.044],[-1.48+i*.46,.25,z+side*.014],trim,.01)
    }
    box([3.32,.035,.04],[-.04,-.06,z],light,.015)
    const stripe=box([2.8,.065,.035],[-.12,-.28,z],trim,.02)
    stripe.rotation.z=.035
    for(let i=0;i<4;i++) box([.015,.19,.026],[-.72+i*.55,-.43,z],dark,.007)
    for(const x of [-1.2,1.18]) {
      const wheel=new THREE.Mesh(new THREE.CylinderGeometry(.255,.255,.15,32),dark)
      wheel.rotation.x=Math.PI/2;wheel.position.set(x,-.55,side*.49);g.add(wheel)
      const hub=new THREE.Mesh(new THREE.CylinderGeometry(.145,.145,.16,24),trim)
      hub.rotation.x=Math.PI/2;hub.position.copy(wheel.position);g.add(hub)
      const cap=new THREE.Mesh(new THREE.CylinderGeometry(.055,.055,.17,16),dark)
      cap.rotation.x=Math.PI/2;cap.position.copy(wheel.position);g.add(cap)
    }
    box([.15,.035,.19],[1.57,.34,side*.55],trim,.015)
    box([.13,.22,.07],[1.62,.23,side*.64],dark,.035)
    box([.17,.09,.035],[-1.72,-.2,z],red,.02)
    box([.06,.12,.27],[1.82,-.23,side*.3],light,.025)
  }
  const windshield=box([.045,.54,.79],[1.805,.23,0],windows,.035)
  windshield.rotation.z=.15
  box([.05,.035,.83],[1.84,-.06,0],trim,.015)
  box([.06,.12,.7],[1.83,-.44,0],dark,.025)
  box([.035,.41,.77],[-1.82,.24,0],windows,.025)
  const route=new THREE.EllipseCurve(0,0,2.25,.92,0,Math.PI*2,false,0)
  const points=route.getPoints(120).map(p=>new THREE.Vector3(p.x,-.87,p.y))
  g.add(tube(points,.009,ice,true))
  return g
}

function dumbbell() {
  const g=new THREE.Group()
  const bar=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,2.35,24),glass(ice,.95))
  bar.rotation.z=Math.PI/2;g.add(bar)
  for(const side of [-1,1]) for(let i=0;i<3;i++) {
    const geo=new RoundedBoxGeometry(.24,1.12-i*.15,1.12-i*.15,4,.12)
    const plate=new THREE.Mesh(geo,glass(i===0?violet:ink,.95))
    plate.position.x=side*(.7+i*.24)
    g.add(plate,edges(geo,soft,.55))
  }
  g.rotation.z=.22
  return g
}

export function FlowField({ position, reduced, sceneId }: { position: React.RefObject<number>; reduced: boolean; sceneId: string }) {
  const host=useRef<HTMLDivElement>(null)
  const [ready,setReady]=useState(false)
  useEffect(()=>{
    const el=host.current
    if(!el) return
    let renderer: THREE.WebGLRenderer
    try { renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'high-performance'}) }
    catch { setReady(false); return }
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.5))
    renderer.setClearColor(0x000000,0)
    renderer.toneMapping=THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure=1.25
    el.appendChild(renderer.domElement); setReady(true)
    const scene=new THREE.Scene(), camera=new THREE.PerspectiveCamera(38,1,.1,50)
    camera.position.set(4.3,3.1,6.9); camera.lookAt(0,0,0)
    scene.add(new THREE.AmbientLight(0x9faeff,1.5))
    const lights: [number,number,number,number,number][]=[
      [0xc1caff,4,3,5,4],[ice,4,-4,2,-2],[0x7453ff,3,2,-3,1],
    ]
    lights.forEach(([color,power,x,y,z])=>{
      const l=new THREE.PointLight(color,power,20); l.position.set(x,y,z); scene.add(l)
    })
    const artwork: Record<string,()=>THREE.Group> = {
      'misra-showcase':showcase, 'panko-race':raceBike,
      'dipanko-storm-run':stormRun, 'panko-roadways':coach, 'misra-performance-gym':dumbbell, 'dune-circuit':circuit,
      'text-creator':particles, 'stack-game':stack, 'simon-memory':pads, '3d-galaxy':galaxy,
    }
    const objects=[sculpture(),...featured.map(p=>(artwork[p.id]??orbit)()),new THREE.Group(),new THREE.Group(),new THREE.Group(),envelope()]
    const sceneIds=['home',...featured.map(p=>p.id),'all-projects','about','skills','contact']
    objects.forEach(g=>scene.add(g))
    const grid=new THREE.GridHelper(7,28,0x5265aa,0x394b85)
    const gridMat=grid.material as THREE.Material
    gridMat.transparent=true; gridMat.opacity=.13; grid.position.y=-2.35
    scene.add(grid)
    const resize=()=>{
      const w=el.clientWidth,h=el.clientHeight
      if(!w||!h) return
      renderer.setSize(w,h); camera.aspect=w/h; camera.updateProjectionMatrix()
      camera.position.z= camera.aspect<.9 ? 8.2 : 6.9
      camera.lookAt(0,0,0)
      renderer.render(scene,camera)
    }
    const observer=new ResizeObserver(resize); observer.observe(el); resize()
    const bases=objects.map(g=>{
      const map=new Map<THREE.Material,number>()
      g.traverse(o=>{
        const m=(o as THREE.Mesh).material
        if(!m) return
        for(const mat of Array.isArray(m)?m:[m]) { map.set(mat,mat.opacity); mat.transparent=true }
      })
      return map
    })
    let t=0,elapsed=0,lastStill=-1
    const tick=(_time:number,delta:number)=>{
      if(document.hidden) return
      const dt=Math.min(delta,50)/1000
      elapsed+=reduced?0:dt
      t=reduced?position.current:t+(position.current-t)*(1-Math.pow(.001,dt))
      if(reduced && t===lastStill) return
      lastStill=t
      objects.forEach((g,i)=>{
        const distance=Math.abs(t-i)
        const a=Math.max(0,Math.min(1,(distance-.16)/.84))
        const weight=1-a*a*(3-2*a)
        g.visible=weight>.008
        if(!g.visible) return
        g.scale.setScalar(1.25+.3*weight)
        g.position.y=(1-weight)*.22+(reduced?0:Math.sin(elapsed*.8+i)*.055)
        g.rotation.y=(reduced?0:Math.sin(elapsed*.35+i)*.13)+(1-weight)*.18
        g.rotation.x=['dune-circuit','simon-memory','3d-galaxy'].includes(sceneIds[i]) ? .25 : 0
        bases[i].forEach((opacity,mat)=>{mat.opacity=opacity*weight; mat.depthWrite=weight>.95})
        g.userData.update?.(elapsed)
      })
      renderer.render(scene,camera)
    }
    gsap.ticker.add(tick)
    return ()=>{
      gsap.ticker.remove(tick); observer.disconnect()
      const geometries=new Set<THREE.BufferGeometry>(), materials=new Set<THREE.Material>()
      scene.traverse(o=>{
        const mesh=o as THREE.Mesh
        if(mesh.geometry) geometries.add(mesh.geometry)
        if(mesh.material) for(const m of Array.isArray(mesh.material)?mesh.material:[mesh.material]) materials.add(m)
      })
      geometries.forEach(g=>g.dispose()); materials.forEach(m=>m.dispose())
      renderer.dispose(); renderer.domElement.remove()
    }
  },[reduced,position])
  return <div className="three-host" ref={host} aria-hidden="true">{!ready && (sceneId==='panko-roadways'?<BusFallback/>:<SculptureFallback/>)}</div>
}
