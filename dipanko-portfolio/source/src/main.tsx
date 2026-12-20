import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { gsap } from 'gsap'
import Lenis from 'lenis'
import { Arrow, Monogram, ScrollIcon } from './Art'
import { FlowField } from './FlowField'
import { owner, projects, featured, scenes, skillGroups } from './content'
import './style.css'

const sceneIndex = (id: string) => scenes.findIndex(s => s.id === id)
const number = (n: number) => String(n).padStart(2, '0')
const sceneCount = number(scenes.length)
const workIndex = sceneIndex('all-projects')
const aboutIndex = sceneIndex('about')
const skillsIndex = sceneIndex('skills')
const contactIndex = sceneIndex('contact')
const isReading = (i: number) => [workIndex, aboutIndex, skillsIndex].includes(i)

function useReducedMotion() {
  const [reduced,setReduced]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(()=>{
    const media=matchMedia('(prefers-reduced-motion: reduce)')
    const update=()=>setReduced(media.matches)
    media.addEventListener('change',update)
    return ()=>media.removeEventListener('change',update)
  },[])
  return reduced
}

function Header({ active, go }: { active: number; go: (index:number)=>void }) {
  const [menu,setMenu]=useState(false)
  useEffect(()=>{
    const close=(e:KeyboardEvent)=>{if(e.key==='Escape') setMenu(false)}
    window.addEventListener('keydown',close)
    return ()=>window.removeEventListener('keydown',close)
  },[])
  const links=[{label:'Projects',index:workIndex},{label:'About',index:aboutIndex},{label:'Skills',index:skillsIndex},{label:'Contact',index:contactIndex}]
  const visit=(i:number)=>{setMenu(false);go(i)}
  return <header className="site-header">
    <a className="identity" href="#home" onClick={e=>{e.preventDefault();visit(0)}} aria-label="Dipanko Misra, home">
      <Monogram/><span><b>Dipanko Misra</b><small>Creative developer</small></span>
    </a>
    <nav className={`main-nav ${menu?'is-open':''}`} aria-label="Main navigation">
      {links.map(l=><a key={l.index} href={`#${scenes[l.index].id}`}
        className={(l.index===workIndex?active>=1&&active<=workIndex:active===l.index)?'active':''}
        onClick={e=>{e.preventDefault();visit(l.index)}}>{l.label}</a>)}
    </nav>
    <a className="header-contact" href="#contact" onClick={e=>{e.preventDefault();visit(contactIndex)}}>Let’s talk <Arrow diagonal/></a>
    <button className="menu-button" aria-label={menu?'Close navigation':'Open navigation'} aria-expanded={menu}
      onClick={()=>setMenu(!menu)}><i/><i/></button>
  </header>
}

function Action({ children, href, onClick, external=false, secondary=false }: {
  children: React.ReactNode; href:string; onClick?:()=>void; external?:boolean; secondary?:boolean
}) {
  return <a className={`action ${secondary?'secondary':'primary'}`} href={href}
    target={external?'_blank':undefined} rel={external?'noreferrer':undefined}
    onClick={onClick?e=>{e.preventDefault();onClick()}:undefined}>
    {children}<Arrow diagonal={external || !onClick}/>
  </a>
}

function Intro({ go }: { go:(i:number)=>void }) {
  return <>
    <div className="eyebrow"><span className="status-dot"/> PORTFOLIO <i/> 01 / {sceneCount}</div>
    <h1 className="name-title">Dipanko<br/><em>Misra.</em></h1>
    <p className="lead">Creative developer &amp; ECE undergraduate building interactive digital experiences.</p>
    <div className="actions">
      <Action href="#all-projects" onClick={()=>go(workIndex)}>Explore my work</Action>
      <Action href="#about" onClick={()=>go(aboutIndex)} secondary>About me</Action>
    </div>
  </>
}

function Project({ index, go }: { index:number; go:(i:number)=>void }) {
  const p=featured[index]
  return <>
    <div className="eyebrow"><span className="status-dot"/> SELECTED WORK <i/> {number(index+1)} / {number(featured.length)}</div>
    <h2 className="scene-title">{p.title}<em>.</em></h2>
    <div className="project-type">{p.type}</div>
    <p className="lead">{p.description}</p>
    <div className="tags">{p.stack.map(s=><span key={s}>{s}</span>)}</div>
    <div className="actions">
      <Action href={p.demo} external>Live demo</Action>
      <Action href={p.source} external secondary>Source code</Action>
    </div>
    <button className="next-link" onClick={()=>go(index+2)}>{index===featured.length-1?'All projects':'Next project'} <Arrow/></button>
  </>
}

function AllProjects({ go }: { go:(i:number)=>void }) {
  return <>
    <div className="eyebrow"><span className="status-dot"/> PROJECT INDEX <i/> {number(workIndex+1)} / {sceneCount}</div>
    <h2 className="scene-title">All projects<em>.</em></h2>
    <p className="lead">Explore {projects.length} games, visual experiments and web tools. Each project includes a demo and its source.</p>
    <button className="next-link" onClick={()=>go(1)}>View featured work <Arrow/></button>
    <button className="next-link" onClick={()=>go(aboutIndex)}>About me <Arrow/></button>
  </>
}

function About({ go }: { go:(i:number)=>void }) {
  return <>
    <div className="eyebrow"><span className="status-dot"/> PROFILE <i/> {number(aboutIndex+1)} / {sceneCount}</div>
    <h2 className="scene-title">About me<em>.</em></h2>
    <p className="lead">I’m Dipanko Misra, an ECE undergraduate and developer interested in full-stack web development, Java and interactive graphics.</p>
    <div className="actions">
      <Action href={owner.github} external>GitHub</Action>
      <Action href={owner.linkedin} external secondary>LinkedIn</Action>
    </div>
    <button className="next-link" onClick={()=>go(skillsIndex)}>Explore my skills <Arrow/></button>
  </>
}

function Skills({ go }: { go:(i:number)=>void }) {
  return <>
    <div className="eyebrow"><span className="status-dot"/> TOOLKIT <i/> {number(skillsIndex+1)} / {sceneCount}</div>
    <h2 className="scene-title">My skills<em>.</em></h2>
    <p className="lead">My toolkit spans programming, responsive interfaces, APIs, databases and 3D graphics. Here’s how I group the technologies I’ve studied and used.</p>
    <button className="next-link" onClick={()=>go(contactIndex)}>Get in touch <Arrow/></button>
  </>
}

function ReadingPanel({ active }: { active:number }) {
  if (!isReading(active)) return null
  return <section className="reading-area" data-lenis-prevent tabIndex={0} aria-label={scenes[active].label}>
    {active===workIndex && <div className="project-list">
      {projects.map((p,i)=><article className="project-card" key={p.id}>
        <div className="card-kicker">{number(i+1)} / {p.type}</div>
        <h3>{p.title}</h3>
        <p>{p.description}</p>
        <div className="card-links">
          <a href={p.demo} target="_blank" rel="noreferrer">Live demo <Arrow diagonal/></a>
          <a href={p.source} target="_blank" rel="noreferrer">Source code <Arrow diagonal/></a>
        </div>
      </article>)}
    </div>}
    {active===aboutIndex && <div className="profile-list">
      <article className="profile-card">
        <div className="card-kicker">Education</div>
        <h3>Electronics &amp; Communication Engineering</h3>
        <p>B.Tech at Techno India University, 2023–present. My studies cover digital electronics, communication systems and basic electronics concepts.</p>
      </article>
      <article className="profile-card">
        <div className="card-kicker">Development interests</div>
        <h3>Interactive web experiences</h3>
        <p>I build browser projects ranging from games and 3D visualizations to API-based tools. I enjoy working on the interaction between a clear interface and the logic behind it.</p>
      </article>
      <article className="profile-card">
        <div className="card-kicker">Coursework</div>
        <h3>Full-stack development &amp; Java</h3>
        <p>I completed Apna College Delta full-stack web development and Alpha Java and data structures and algorithms coursework.</p>
      </article>
    </div>}
    {active===skillsIndex && <div className="skill-list">
      {skillGroups.map(group=><article className="skill-card" key={group.title}>
        <h3>{group.title}</h3>
        <div className="tags">{group.items.map(item=><span key={item}>{item}</span>)}</div>
      </article>)}
    </div>}
  </section>
}

function Contact() {
  return <>
    <div className="eyebrow"><span className="status-dot"/> CONTACT <i/> {number(contactIndex+1)} / {sceneCount}</div>
    <h2 className="scene-title">Let’s talk<em>.</em></h2>
    <p className="lead">For project collaborations, development opportunities or a conversation, send me an email.</p>
    <a className="email-address" href={`mailto:${owner.email}`}>{owner.email} <Arrow diagonal/></a>
    <div className="actions">
      <Action href={`mailto:${owner.email}`}>Email me</Action>
      <Action href={owner.linkedin} external secondary>LinkedIn</Action>
    </div>
  </>
}

function App() {
  const reduced=useReducedMotion()
  const progress=useRef(0)
  const panels=useRef<(HTMLDivElement|null)[]>([])
  const bar=useRef<HTMLDivElement>(null)
  const lenis=useRef<Lenis|null>(null)
  const [active,setActive]=useState(0)
  const activeRef=useRef(0)
  const max=()=>Math.max(1,document.documentElement.scrollHeight-window.innerHeight)
  const go=(i:number,history=true)=>{
    const index=Math.max(0,Math.min(scenes.length-1,i))
    const y=max()*index/(scenes.length-1)
    if(history && location.hash!==`#${scenes[index].id}`) window.history.pushState(null,'',`#${scenes[index].id}`)
    if(lenis.current) lenis.current.scrollTo(y,{duration:1.15,immediate:reduced})
    else window.scrollTo({top:y,behavior:'instant'})
  }
  const goRef=useRef(go)
  goRef.current=go
  useEffect(()=>{
    if(!reduced) lenis.current=new Lenis({lerp:.09,smoothWheel:true,syncTouch:false})
    let cur=0
    const initial=scenes.findIndex(s=>`#${s.id}`===location.hash)
    if(initial>0) {
      window.scrollTo(0,max()*initial/(scenes.length-1))
      lenis.current?.scrollTo(max()*initial/(scenes.length-1),{immediate:true})
    }
    cur=Math.max(0,Math.min(scenes.length-1,window.scrollY/max()*(scenes.length-1)))
    progress.current=cur
    const update=(time:number,delta:number)=>{
      lenis.current?.raf(time*1000)
      if(document.hidden) return
      const target=Math.max(0,Math.min(scenes.length-1,window.scrollY/max()*(scenes.length-1)))
      cur=reduced?target:cur+(target-cur)*(1-Math.pow(.001,Math.min(delta,50)/1000))
      if(Math.abs(cur-target)<.0005) cur=target
      progress.current=cur
      const index=Math.round(cur)
      if(index!==activeRef.current) {activeRef.current=index;setActive(index)}
      panels.current.forEach((el,i)=>{
        if(!el) return
        const d=Math.abs(cur-i), x=Math.max(0,Math.min(1,(d-.12)/.76))
        const opacity=1-x*x*(3-2*x)
        el.style.opacity=String(opacity)
        el.style.transform=reduced?'none':`translateY(${(i-cur)*36}px)`
        el.style.visibility=opacity<.005?'hidden':'visible'
      })
      if(bar.current) bar.current.style.transform=`scaleX(${cur/(scenes.length-1)})`
    }
    const hash=()=>{
      const i=scenes.findIndex(s=>`#${s.id}`===location.hash)
      goRef.current(i<0?0:i,false)
    }
    const keys=(e:KeyboardEvent)=>{
      if(e.altKey||e.ctrlKey||e.metaKey || (e.target as HTMLElement).closest('input,textarea,select,[data-lenis-prevent]')) return
      if(e.key==='ArrowRight'||e.key==='ArrowLeft') {
        e.preventDefault();goRef.current(activeRef.current+(e.key==='ArrowRight'?1:-1))
      }
    }
    window.addEventListener('popstate',hash)
    window.addEventListener('keydown',keys)
    gsap.ticker.add(update)
    update(0,16)
    return ()=>{
      gsap.ticker.remove(update);lenis.current?.destroy();lenis.current=null
      window.removeEventListener('popstate',hash);window.removeEventListener('keydown',keys)
    }
  },[reduced])

  return <>
    <div className="fixed-stage">
      <div className="atmosphere" aria-hidden="true"/>
      <Header active={active} go={go}/>
      <main className={`stage-body ${isReading(active)?'is-reading':''}`}>
        <div className="copy-area">
          {scenes.map((s,i)=><div key={s.id} ref={el=>{panels.current[i]=el}}
            className={`scene-copy ${i===0?'intro-copy':''}`} aria-hidden={active!==i} inert={active!==i}
            style={{opacity:i===0?1:0,visibility:i===0?'visible':'hidden'}}>
            {i===0?<Intro go={go}/>:i<workIndex?<Project index={i-1} go={go}/>:i===workIndex?<AllProjects go={go}/>:i===aboutIndex?<About go={go}/>:i===skillsIndex?<Skills go={go}/>:<Contact/>}
          </div>)}
        </div>
        <div className="visual-area" aria-hidden={isReading(active)}>
          <div className="visual-halo" aria-hidden="true"/>
          <div className="visual-orbits" aria-hidden="true"><i/><i/><i/></div>
          <div className="figure-frame" aria-hidden="true"><i/><i/><i/><i/></div>
          <FlowField position={progress} reduced={reduced} sceneId={scenes[active].id}/>
          <div className="figure-label top-label"><span>FIG. 0{active+1}</span><span>INTERACTIVE STUDY</span></div>
          <div className="figure-label bottom-label"><span>DIPANKO / MOTION STUDY</span><span>3D RENDER</span></div>
        </div>
        <ReadingPanel key={active} active={active}/>
      </main>
      <footer className="stage-footer">
        <div className="footer-top">
          <button className="scroll-hint" onClick={()=>go(active===scenes.length-1?0:active+1)}>
            <ScrollIcon/><span>{active===scenes.length-1?'Back to start':'Scroll to explore'}</span>
          </button>
          <span className="current-label" aria-live="polite"><b>{number(active+1)}</b> / {sceneCount} <i/> {scenes[active].label}</span>
        </div>
        <nav className="scene-nav" aria-label="Portfolio chapters">
          <div className="progress-track" aria-hidden="true"><div ref={bar}/></div>
          {scenes.map((s,i)=><button key={s.id} onClick={()=>go(i)} aria-label={`Go to ${s.label}`} aria-current={active===i?'step':undefined}>
            <span>{number(i+1)}</span><i/>
          </button>)}
        </nav>
        <div className="credit"><span>Designed &amp; developed by <b>Dipanko Misra</b></span><span>Creative portfolio</span></div>
      </footer>
    </div>
    <div className="scroll-space" aria-hidden="true"/>
  </>
}

createRoot(document.getElementById('root')!).render(<App/>)
