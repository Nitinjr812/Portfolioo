import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { ArrowUpRight, Menu, X, Github, Linkedin, Mail, MessageCircle, Download, ArrowUp, Plus } from 'lucide-react'
import Thumb, { Avatar } from './thumbs.jsx'
import { site, projects, services, skills } from './config.js'

gsap.registerPlugin(ScrollTrigger)
const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
const fine = typeof window !== 'undefined' && window.matchMedia('(hover:hover) and (pointer:fine)').matches
let lenis
const goTo = (id) => { const el = document.querySelector(id); if (!el) return; lenis ? lenis.scrollTo(el, { offset: -60 }) : el.scrollIntoView({ behavior: 'smooth' }) }

/* ---------- primitives ---------- */
const Split = ({ text, as: T = 'h2', className = '' }) => (
  <T data-split className={`display ${className}`} aria-label={text.replace(/\*/g, '')}>
    {text.split(' ').map((w, i) => (
      <span key={i} aria-hidden className="inline-block overflow-hidden align-bottom pb-[.06em] mr-[.22em]">
        <span data-w className={`inline-block ${w.startsWith('*') ? 'text-lime italic' : ''}`}>{w.replace(/\*/g, '')}</span>
      </span>
    ))}
  </T>
)

function Mag({ children, className = '', href, onClick, type, disabled }) {
  const r = useRef()
  const move = (e) => { if (!fine || reduce) return; const b = r.current.getBoundingClientRect()
    gsap.to(r.current, { x: (e.clientX - b.left - b.width / 2) * .25, y: (e.clientY - b.top - b.height / 2) * .35, duration: .4 }) }
  const leave = () => gsap.to(r.current, { x: 0, y: 0, duration: .6, ease: 'elastic.out(1,.5)' })
  const P = { ref: r, onMouseMove: move, onMouseLeave: leave, className: `inline-flex items-center gap-2 ${className}` }
  if (href) return <a {...P} href={href} onClick={onClick} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{children}</a>
  return <button {...P} type={type || 'button'} onClick={onClick} disabled={disabled}>{children}</button>
}
const solid = 'bg-lime text-ink px-6 py-3.5 rounded-full text-sm font-medium disabled:opacity-50'
const ghost = 'border border-line px-6 py-3.5 rounded-full text-sm hover:border-lime hover:text-lime transition-colors'

/* ---------- loader ---------- */
function Loader({ done }) {
  const root = useRef(), num = useRef(), bar = useRef(), [gone, setGone] = useState(false)
  useEffect(() => {
    let fin = false
    const end = () => { if (fin) return; fin = true; done(); setGone(true) }
    const fail = setTimeout(end, 5500) // never get stuck
    const o = { v: 0 }
    const tl = gsap.timeline({ onComplete: () => { clearTimeout(fail); end() } })
    tl.from('[data-ll]', { yPercent: 118, duration: reduce ? .1 : 1.1, stagger: .045, ease: 'power4.out' }, .1)
      .from('[data-lf]', { opacity: 0, y: 14, duration: .8, stagger: .12 }, .6)
      .to(o, { v: 100, duration: reduce ? .3 : 2.3, ease: 'power2.inOut', onUpdate: () => { const v = Math.round(o.v); num.current.textContent = String(v).padStart(3, '0'); bar.current.style.transform = `scaleX(${v / 100})` } }, 0)
      .to('[data-ll]', { yPercent: -118, duration: .7, stagger: .03, ease: 'power3.in' }, '+=.25')
      .to('[data-lf]', { opacity: 0, duration: .3 }, '<')
      .addLabel('x')
      .to(root.current, { clipPath: 'inset(0 0 100% 0)', duration: reduce ? .1 : 1.1, ease: 'power4.inOut' }, 'x')
      .call(() => { if (!fin) done() }, null, 'x+=.4') // hero text starts as the curtain lifts
    return () => { clearTimeout(fail); tl.kill() }
  }, [])
  if (gone) return null
  const W = ({ t, c }) => <span className={`inline-flex ${c}`} aria-hidden>{t.split('').map((l, i) => <span key={i} className="overflow-hidden inline-block pb-[.08em]"><span data-ll className="inline-block">{l}</span></span>)}</span>
  return (
    <div ref={root} className="fixed inset-0 z-[100] bg-ink grid-bg" style={{ clipPath: 'inset(0 0 0% 0)' }} role="status" aria-label="Loading Nitin Kumar portfolio">
      <div className="h-full flex flex-col justify-between p-5 md:p-10">
        <div data-lf className="flex justify-between eyebrow"><span>NK®</span><span>Portfolio — 2026</span></div>
        <div>
          <h1 className="display text-[clamp(3.4rem,14.5vw,15rem)] flex flex-wrap gap-x-[.25em]"><W t="NITIN" /><W t="KUMAR" c="text-lime" /></h1>
          <div data-lf className="mt-5 flex justify-between text-sm text-mute"><span>Full Stack MERN Developer</span><span>Jaipur, India</span></div>
        </div>
        <div data-lf>
          <div className="flex justify-between text-sm tabular-nums mb-3"><span className="text-mute">Loading experience</span><span ref={num} className="text-lime">000</span></div>
          <div className="h-px bg-line"><div ref={bar} className="h-px bg-lime origin-left" style={{ transform: 'scaleX(0)' }} /></div>
        </div>
      </div>
    </div>
  )
}

/* ---------- cursor ---------- */
function Cursor() {
  const r = useRef()
  useEffect(() => {
    if (!fine || reduce) return
    const x = gsap.quickTo(r.current, 'x', { duration: .25 }), y = gsap.quickTo(r.current, 'y', { duration: .25 })
    const m = (e) => { x(e.clientX); y(e.clientY) }
    const over = (e) => gsap.to(r.current, { scale: e.target.closest('a,button,[data-hover]') ? 3.2 : 1, duration: .3 })
    window.addEventListener('mousemove', m); window.addEventListener('mouseover', over)
    return () => { window.removeEventListener('mousemove', m); window.removeEventListener('mouseover', over) }
  }, [])
  if (!fine) return null
  return <div ref={r} className="fixed top-0 left-0 z-[95] pointer-events-none -ml-1.5 -mt-1.5 w-3 h-3 rounded-full bg-lime mix-blend-difference" />
}

/* ---------- nav ---------- */
const links = [['Home', '#home'], ['Selected Work', '#work'], ['About', '#about'], ['Services', '#services'], ['Contact', '#contact']]
function Nav() {
  const [solid_, setSolid] = useState(false), [open, setOpen] = useState(false), menu = useRef()
  useEffect(() => { const f = () => setSolid(window.scrollY > 60); f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f) }, [])
  useEffect(() => {
    document.body.classList.toggle('lock', open)
    gsap.to(menu.current, { clipPath: open ? 'inset(0 0 0% 0)' : 'inset(0 0 100% 0)', duration: reduce ? 0 : .7, ease: 'power4.inOut' })
    if (open && !reduce) gsap.fromTo('[data-mi]', { y: 60, opacity: 0 }, { y: 0, opacity: 1, stagger: .06, delay: .3, duration: .6, ease: 'power3.out' })
  }, [open])
  const nav = (h) => (e) => { e.preventDefault(); setOpen(false); setTimeout(() => goTo(h), open ? 500 : 0) }
  return (
    <>
      <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${solid_ ? 'bg-ink/85 backdrop-blur-md border-b border-line' : 'border-b border-transparent'}`}>
        <div className="flex items-center justify-between px-5 md:px-10 h-16">
          <a href="#home" onClick={nav('#home')} className="text-sm tracking-wide">NITIN<sup>®</sup> <span className="text-mute">/ Developer</span></a>
          <nav aria-label="Primary" className="hidden lg:flex gap-8 text-sm">
            {links.map(([l, h]) => <a key={h} href={h} onClick={nav(h)} className="ul">{l}</a>)}
          </nav>
          <div className="flex items-center gap-5">
            <span className="hidden xl:flex items-center gap-2 text-xs text-mute"><i className="w-2 h-2 rounded-full bg-lime" style={{ animation: 'pulse 2s infinite' }} />Available for Projects</span>
            <Mag href="#contact" onClick={nav('#contact')} className="hidden sm:inline-flex text-sm border border-line rounded-full px-4 py-2 hover:border-lime">Let's Talk <ArrowUpRight size={14} /></Mag>
            <button className="lg:hidden p-2 -mr-2" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>{open ? <X /> : <Menu />}</button>
          </div>
        </div>
      </header>
      <div ref={menu} className="fixed inset-0 z-40 bg-ink2 pt-24 px-6 flex flex-col justify-between pb-10" style={{ clipPath: 'inset(0 0 100% 0)' }} aria-hidden={!open}>
        <nav className="flex flex-col gap-2">{links.map(([l, h]) => <a key={h} data-mi href={h} onClick={nav(h)} tabIndex={open ? 0 : -1} className="display text-5xl py-1">{l}</a>)}</nav>
        <p data-mi className="eyebrow">Jaipur, India — Available for projects</p>
      </div>
    </>
  )
}

/* ---------- hero ---------- */
function Hero() {
  return (
    <section id="home" className="grid-bg relative min-h-[100svh] px-5 md:px-10 pt-28 pb-10 flex flex-col justify-between overflow-hidden">
      <svg aria-hidden viewBox="0 0 120 120" className="hidden md:block absolute right-10 bottom-24 w-28 animate-spin" style={{ animationDuration: '16s' }}><defs><path id="c" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0"/></defs><text fontSize="11" letterSpacing="3.2" fill="#C7F36B" style={{ textTransform: 'uppercase' }}><textPath href="#c">Available · For projects · Jaipur ·</textPath></text><circle cx="60" cy="60" r="5" fill="#C7F36B"/></svg>
      <div className="grid lg:grid-cols-12 gap-10 items-end flex-1">
        <div className="lg:col-span-8 self-center">
          <p data-reveal className="eyebrow mb-6">Independent Full Stack Developer / India</p>
          <Split as="h1" text="I build *digital *experiences that move *businesses forward." className="text-[clamp(2.6rem,8.2vw,8.5rem)]" />
          <p data-reveal className="mt-8 max-w-xl text-mute text-base md:text-lg leading-relaxed">I'm Nitin, a Full Stack MERN Developer focused on building modern websites, scalable web applications and digital products that combine thoughtful design with powerful functionality.</p>
          <div data-reveal className="mt-8 flex flex-wrap gap-3">
            <Mag href="#work" onClick={(e) => { e.preventDefault(); goTo('#work') }} className={solid}>Explore My Work <ArrowUpRight size={16} /></Mag>
            <Mag href="#contact" onClick={(e) => { e.preventDefault(); goTo('#contact') }} className={ghost}>Let's Discuss Your Project</Mag>
          </div>
        </div>
        <div data-reveal data-parallax className="lg:col-span-4 hidden md:block" aria-hidden>
          <div className="border border-line bg-ink2 p-4 font-mono text-[11px] leading-6 text-mute">
            <div className="flex gap-1.5 mb-3 border-b border-line pb-3">{[0, 1, 2].map(i => <i key={i} className="w-2 h-2 rounded-full border border-line" />)}<span className="ml-auto">server.js</span></div>
            <p><span className="text-lime">app</span>.post(<span className="text-bone">'/api/invoices'</span>, auth,</p>
            <p className="pl-4">async (req, res) =&gt; {'{'}</p>
            <p className="pl-8">const bill = await Bill.create(req.body)</p>
            <p className="pl-8">res.status(<span className="text-lime">201</span>).json(bill)<span className="text-lime" style={{ animation: 'blink 1s infinite' }}>▍</span></p>
            <p className="pl-4">{'}'})</p>
          </div>
          <div className="border border-line border-t-0 bg-ink p-4 grid grid-cols-3 gap-2 ml-10">
            {[0, 1, 2, 3, 4, 5].map(i => <div key={i} className={`h-8 border border-line ${i === 1 ? 'bg-lime/90' : ''}`} />)}
          </div>
        </div>
      </div>
      <div className="flex items-end justify-between text-xs text-mute mt-10">
        <span className="flex items-center gap-2"><i className="w-2 h-2 rounded-full bg-lime" style={{ animation: 'pulse 2s infinite' }} />Available — Jaipur, India</span>
        <span className="flex items-center gap-3">Scroll <i className="block w-px h-10 bg-lime/70" /></span>
      </div>
    </section>
  )
}

/* ---------- marquee ---------- */
function Marquee() {
  const r = useRef()
  useEffect(() => {
    if (reduce) return
    const t = gsap.to(r.current, { xPercent: -50, duration: 30, ease: 'none', repeat: -1 })
    const st = ScrollTrigger.create({ onUpdate: (s) => { const v = Math.abs(s.getVelocity()); gsap.to(t, { timeScale: 1 + v / 350, duration: .2, overwrite: true }); gsap.to(t, { timeScale: 1, duration: 1.2, delay: .2 }) } })
    return () => { t.kill(); st.kill() }
  }, [])
  const w = ['React', 'Node.js', 'MongoDB', 'Express', 'Tailwind', 'GSAP']
  return (
    <div className="border-y border-line py-5 overflow-hidden bg-ink2" aria-hidden>
      <div ref={r} className="flex w-max whitespace-nowrap">
        {[0, 1].map(k => <div key={k} className="flex">{w.map((x, i) => <span key={i} className={`display text-[clamp(3rem,8vw,7rem)] px-6 ${i % 2 ? 'text-lime' : 'outline'}`}>{x} <span className="text-lime text-[.5em] align-middle">✦</span></span>)}</div>)}
      </div>
    </div>
  )
}

/* ---------- work: auto-gliding, swipeable, scroll-driven loop ---------- */
function Card({ p, dup }) {
  const [open, setOpen] = useState(false), [img, setImg] = useState(true)
  return (
    <article data-card aria-hidden={dup || undefined} className="w-[84vw] sm:w-[56vw] lg:w-[40vw] shrink-0 select-none mr-6 md:mr-10">
      <div className="relative aspect-[16/11] border border-line overflow-hidden bg-ink2">
        <div data-thumb className="absolute inset-[-8%]"><Thumb n={p.n} /></div>
        {img && <img src={p.image} draggable={false} alt={`${p.title} website preview`} loading="lazy" onError={() => setImg(false)} className="absolute inset-0 w-full h-full object-cover object-top" />}
        <span className="absolute top-3 left-3 eyebrow bg-ink/80 px-2 py-1">{p.n} / 0{projects.length}</span>
      </div>
      <p className="eyebrow mt-5">{p.cat}</p>
      <h3 className="display text-5xl md:text-6xl mt-2">{p.title}</h3>
      <p className="mt-3 text-mute leading-relaxed max-w-md">{p.desc}</p>
      <ul className="mt-4 flex flex-wrap gap-2">{p.stack.map(s => <li key={s} className="text-xs border border-line px-3 py-1 rounded-full">{s}</li>)}</ul>
      <div className="mt-5 flex flex-wrap gap-5 text-sm">
        {p.url ? <a className="ul inline-flex items-center gap-1 text-lime" href={p.url} target="_blank" rel="noopener noreferrer" tabIndex={dup ? -1 : 0}>View Live Project <ArrowUpRight size={14} /></a> : <span className="text-mute">Live link coming soon</span>}
        <button className="ul inline-flex items-center gap-1" onClick={() => setOpen(!open)} aria-expanded={open} tabIndex={dup ? -1 : 0}>View Case Study <Plus size={14} className={`transition-transform ${open ? 'rotate-45' : ''}`} /></button>
      </div>
      <div className={`grid transition-all duration-500 ${open ? 'grid-rows-[1fr] mt-4' : 'grid-rows-[0fr]'}`}>
        <ul className="overflow-hidden text-sm text-mute space-y-2 border-l border-lime pl-4">{p.points.map(x => <li key={x}>{x}</li>)}</ul>
      </div>
    </article>
  )
}
function Work() {
  const wrap = useRef(), track = useRef(), bar = useRef()
  useEffect(() => {
    const t = track.current, w = wrap.current, cards = [...t.querySelectorAll('[data-card]')]
    let x = 0, v = 0, boost = 0, tgt = 0, drag = false, hover = false, moved = 0, last = 0, vis = true, half = t.scrollWidth / 2
    const st = ScrollTrigger.create({ onUpdate: (s) => { tgt = s.getVelocity() * .004 } }) // page scroll pushes the strip
    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting }); io.observe(w)
    const tick = () => {
      if (!vis) return
      if (!drag) { tgt *= .9; boost += (tgt - boost) * .1; x -= (reduce ? 0 : hover ? .25 : .7) + boost; x += v; v *= .94; if (Math.abs(v) < .01) v = 0 }
      x = gsap.utils.wrap(-half, 0, x); gsap.set(t, { x })
      bar.current.style.transform = `scaleX(${.08 + .92 * (-x / half)})`
      const mid = window.innerWidth / 2
      cards.forEach(c => { const b = c.getBoundingClientRect(); c.firstChild.firstChild.style.transform = `translateX(${(b.left + b.width / 2 - mid) * -.08}px)` })
    }
    const down = (e) => { drag = true; moved = 0; v = 0; last = e.clientX }
    const move = (e) => { if (!drag) return; const dx = e.clientX - last; last = e.clientX; x += dx; v = dx; moved += Math.abs(dx) }
    const up = () => { drag = false }
    const click = (e) => { if (moved > 6) { e.preventDefault(); e.stopPropagation() } }
    const rs = () => { half = t.scrollWidth / 2 }
    const eh = () => { hover = true }, lh = () => { hover = false }
    w.addEventListener('pointerdown', down); window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up)
    w.addEventListener('click', click, true); w.addEventListener('mouseenter', eh); w.addEventListener('mouseleave', lh); window.addEventListener('resize', rs)
    gsap.ticker.add(tick)
    return () => { gsap.ticker.remove(tick); st.kill(); io.disconnect(); window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); window.removeEventListener('resize', rs) }
  }, [])
  return (
    <section id="work" className="py-24 md:py-36 overflow-hidden">
      <div className="px-5 md:px-10">
        <p className="eyebrow mb-4">(01) Selected Work</p>
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <Split text="Projects *built with intent." className="text-[clamp(2.4rem,7vw,6.5rem)]" />
          <p className="flex items-center gap-3 text-sm text-mute">Glides on its own · drag, swipe or scroll <ArrowUpRight size={16} className="text-lime nudge rotate-45" /></p>
        </div>
      </div>
      <div ref={wrap} className="touch-pan-y cursor-grab active:cursor-grabbing" data-hover>
        <div ref={track} className="flex w-max pl-5 md:pl-10">{[...projects, ...projects].map((p, i) => <Card key={i} p={p} dup={i >= projects.length} />)}</div>
      </div>
      <div className="mx-5 md:mx-10 mt-10 h-px bg-line"><div ref={bar} className="h-px bg-lime origin-left" style={{ transform: 'scaleX(.08)' }} /></div>
    </section>
  )
}

/* ---------- about ---------- */
const caps = ['Frontend Engineering', 'Backend Development', 'Database Architecture', 'UI/UX Implementation', 'API Integration', 'Performance Optimization']
const facts = [['Based in', 'Jaipur, India'], ['Experience', '2 years, professional'], ['Stack', 'MongoDB · Express · React · Node'], ['Open to', 'Remote, freelance, full-time']]
function About() {
  const [f, setF] = useState(0)
  return (
    <section id="about" className="bg-ink2 px-5 md:px-10 py-24 md:py-36 border-y border-line">
      <div className="grid md:grid-cols-12 gap-12">
        <div className="md:col-span-5">
          <div data-clip className="aspect-[4/5] border border-line relative overflow-hidden bg-ink max-w-md">
            <div className="absolute inset-0"><Avatar /></div><img src="/portrait.webp" alt="Portrait of Nitin Kumar" loading="lazy" onError={(e) => { e.currentTarget.style.display = 'none' }} className="absolute inset-0 w-full h-full object-cover grayscale contrast-110" />
            
            <div className="absolute inset-3 border border-line pointer-events-none" />
          </div>
        </div>
        <div className="md:col-span-7">
          <p className="eyebrow mb-4">(02) About</p>
          <Split text="More than *just code." className="text-[clamp(2.4rem,7vw,6.5rem)]" />
          <p data-reveal className="mt-8 text-lg md:text-xl leading-relaxed max-w-2xl">I'm a Full Stack MERN Developer with 2 years of professional experience building websites and web applications. I enjoy turning complex ideas into simple, functional and visually engaging digital experiences.</p>
          <ul data-reveal className="mt-10 grid sm:grid-cols-2 border-t border-line">
            {caps.map((c, i) => <li key={c} className="flex gap-3 py-3 border-b border-line text-sm"><span className="text-lime tabular-nums">0{i + 1}</span>{c}</li>)}
          </ul>
          <div data-reveal className="mt-10">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Quick facts">
              {facts.map(([k], i) => <button key={k} role="tab" aria-selected={f === i} onClick={() => setF(i)} className={`text-xs px-4 py-2 rounded-full border transition-colors ${f === i ? 'bg-lime text-ink border-lime' : 'border-line hover:border-lime'}`}>{k}</button>)}
            </div>
            <p role="tabpanel" className="display text-4xl md:text-5xl mt-5 min-h-[2.2em]">{facts[f][1]}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- skills ---------- */
const Skills = () => (
  <section id="skills" className="px-5 md:px-10 py-24 md:py-36">
    <p className="eyebrow mb-4">(03) Technology</p>
    <Split text="The *toolkit." className="text-[clamp(2.4rem,7vw,6.5rem)] mb-12" />
    <div className="grid md:grid-cols-4 border-t border-l border-line">
      {Object.entries(skills).map(([g, list]) => (
        <div key={g} data-reveal className="border-r border-b border-line p-6 min-h-56">
          <h3 className="eyebrow text-lime mb-6">{g}</h3>
          <ul className="space-y-2">{list.map(s => <li key={s} className="text-2xl hover:text-lime hover:translate-x-2 transition-all duration-300">{s}</li>)}</ul>
        </div>
      ))}
    </div>
  </section>
)

/* ---------- services ---------- */
const Services = () => (
  <section id="services" className="px-5 md:px-10 py-24 md:py-36 bg-ink2 border-y border-line">
    <p className="eyebrow mb-4">(04) Services</p>
    <Split text="What I can *build for you." className="text-[clamp(2.4rem,7vw,6.5rem)] mb-12" />
    <ul>
      {services.map(([t, d], i) => (
        <li key={t} data-reveal data-hover className="group grid md:grid-cols-12 gap-3 md:gap-8 py-8 border-t border-line last:border-b transition-colors duration-500 md:px-4 relative overflow-hidden hover:text-ink"><i className="absolute inset-0 bg-lime origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-500 ease-out" aria-hidden />
          <span className="relative md:col-span-1 text-lime group-hover:text-ink tabular-nums">0{i + 1}</span>
          <h3 className="relative md:col-span-5 display text-3xl md:text-5xl group-hover:translate-x-3 transition-transform duration-500">{t}</h3>
          <p className="relative md:col-span-6 text-mute group-hover:text-ink/70 leading-relaxed self-center">{d}</p>
        </li>
      ))}
    </ul>
  </section>
)

/* ---------- experience + process ---------- */
const steps = [['Understand', 'Goals, audience and constraints before a single line of code.'], ['Strategize', 'Scope, structure and stack, planned to fit the business.'], ['Design', 'Layout, type and interaction decisions that feel intentional.'], ['Develop', 'Clean, tested, maintainable full stack code.'], ['Launch', 'Deployment, handover and room to grow.']]
const Experience = () => (
  <section className="px-5 md:px-10 py-24 md:py-36">
    <div className="grid md:grid-cols-12 gap-12">
      <div className="md:col-span-5">
        <p className="eyebrow mb-4">(05) Experience</p>
        <Split text="Two years, *full stack." className="text-[clamp(2.4rem,6vw,5.5rem)]" />
        <div data-reveal className="mt-8 border-l border-lime pl-5">
          <p className="text-xl">Full Stack MERN Developer</p>
          <p className="text-mute text-sm mt-1">2 years of experience</p>
          <ul className="mt-4 text-sm text-mute space-y-1.5">
            <li>Building responsive React frontends with Tailwind CSS and GSAP</li>
            <li>Designing REST APIs with Node.js and Express</li>
            <li>Modelling and managing data in MongoDB</li>
          </ul>
        </div>
      </div>
      <div className="md:col-span-7">
        <p className="eyebrow mb-4">How I Work</p>
        <ol>{steps.map(([t, d], i) => (
          <li key={t} data-reveal className="flex gap-6 py-5 border-t border-line last:border-b">
            <span className="display text-4xl text-lime w-12">0{i + 1}</span>
            <div><h3 className="text-xl">{t}</h3><p className="text-mute text-sm mt-1">{d}</p></div>
          </li>))}
        </ol>
      </div>
    </div>
  </section>
)

/* ---------- hire ---------- */
function Hire() {
  const mail = site.email ? `mailto:${site.email}?subject=Resume%20request` : '#contact'
  return (
    <section id="hire" className="bg-lime text-ink px-5 md:px-10 py-20 md:py-32">
      <p className="eyebrow !text-ink/60 mb-4">(06) For Recruiters</p>
      <Split text="Looking for a developer who can build and think?" className="text-[clamp(2.4rem,7.5vw,7rem)] max-w-5xl" />
      <p data-reveal className="mt-8 max-w-xl text-lg">I'm open to exciting opportunities, remote positions, freelance collaborations and long-term projects.</p>
      <ul data-reveal className="mt-8 flex flex-wrap gap-2 text-sm">{['Full Stack MERN Developer', '2 Years Experience', 'Jaipur, India', 'Open to Remote'].map(t => <li key={t} className="border border-ink/30 rounded-full px-4 py-1.5">{t}</li>)}</ul>
      <div data-reveal className="mt-10 flex flex-wrap gap-3">
        {site.resume
          ? <Mag href={site.resume} className="bg-ink text-bone px-6 py-3.5 rounded-full text-sm"><Download size={16} />Download Resume</Mag>
          : <Mag href={mail} onClick={!site.email ? (e) => { e.preventDefault(); goTo('#contact') } : undefined} className="bg-ink text-bone px-6 py-3.5 rounded-full text-sm"><Mail size={16} />Request Resume</Mag>}
        <Mag href="#contact" onClick={(e) => { e.preventDefault(); goTo('#contact') }} className="border border-ink/40 px-6 py-3.5 rounded-full text-sm">Contact Me</Mag>
      </div>
    </section>
  )
}

/* ---------- contact ---------- */
const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)
function Contact() {
  const [st, setSt] = useState('idle'), [err, setErr] = useState({}), [msg, setMsg] = useState('')
  const submit = async (e) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget), d = Object.fromEntries(fd)
    if (d.website) return // honeypot
    const er = {}
    if (!d.name?.trim()) er.name = 'Please enter your name'
    if (!emailOk(d.email || '')) er.email = 'Please enter a valid email'
    if ((d.details || '').trim().length < 10) er.details = 'Tell me a little more (10+ characters)'
    setErr(er); if (Object.keys(er).length) return
    if (!site.formEndpoint) { setSt('error'); setMsg(`The form isn't connected yet.${site.email ? ` Please email ${site.email}.` : ''}`); return }
    setSt('loading')
    try {
      const res = await fetch(site.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: site.formKey, subject: `Project inquiry from ${d.name}`, name: d.name, email: d.email, company: d.company, budget: d.budget, message: d.details }) })
      const j = await res.json().catch(() => ({}))
      if (!res.ok || j.success === false) throw new Error()
      setSt('success'); e.currentTarget.reset()
    } catch { setSt('error'); setMsg('Something went wrong. Please try again or contact me directly.') }
  }
  const field = 'w-full bg-transparent border-b border-line py-3 outline-none focus:border-lime transition-colors placeholder:text-mute/60'
  const Err = ({ k }) => err[k] ? <p role="alert" className="text-xs text-[#ff8a7a] mt-1">{err[k]}</p> : null
  const soc = [[site.email && `mailto:${site.email}`, Mail, 'Email'], [site.linkedin, Linkedin, 'LinkedIn'], [site.github, Github, 'GitHub'], [site.whatsapp && `https://wa.me/${site.whatsapp.replace(/\D/g, '')}`, MessageCircle, 'WhatsApp']].filter(s => s[0])
  return (
    <section id="contact" className="px-5 md:px-10 py-24 md:py-36">
      <p className="eyebrow mb-4">(07) Contact</p>
      <Split text="Have an idea? *Let's make it real." className="text-[clamp(2.6rem,8vw,8rem)] max-w-6xl" />
      <div className="grid md:grid-cols-12 gap-12 mt-14">
        <form onSubmit={submit} noValidate className="md:col-span-8 space-y-6" aria-label="Project inquiry">
          <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
          <div className="grid sm:grid-cols-2 gap-6">
            <label className="block eyebrow">Full Name<input name="name" autoComplete="name" className={field} /><Err k="name" /></label>
            <label className="block eyebrow">Email Address<input name="email" type="email" autoComplete="email" className={field} /><Err k="email" /></label>
            <label className="block eyebrow">Company / Project<input name="company" className={field} /></label>
            <label className="block eyebrow">Project Budget (Optional)<input name="budget" className={field} /></label>
          </div>
          <label className="block eyebrow">Project Details<textarea name="details" rows={4} className={`${field} resize-none`} /><Err k="details" /></label>
          <div className="flex flex-wrap gap-3 items-center">
            <Mag type="submit" disabled={st === 'loading'} className={solid}>{st === 'loading' ? 'Sending…' : 'Send Project Inquiry'} <ArrowUpRight size={16} /></Mag>
            <Mag href={site.linkedin || (site.email ? `mailto:${site.email}` : '#contact')} className={ghost}>Let's Connect</Mag>
          </div>
          <div aria-live="polite" className="text-sm min-h-6">
            {st === 'success' && <p className="text-lime">Thank you, your inquiry is in. I'll reply soon.</p>}
            {st === 'error' && <p className="text-[#ff8a7a]">{msg}</p>}
          </div>
        </form>
        <div className="md:col-span-4 md:pl-8 md:border-l border-line">
          <p className="eyebrow mb-4">Direct</p>
          <ul className="space-y-3">{soc.map(([h, I, l]) => <li key={l}><a className="ul inline-flex items-center gap-3" href={h} target={h.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"><I size={16} className="text-lime" />{l}</a></li>)}</ul>
          {!soc.length && <p className="text-mute text-sm">Use the form and I'll get back to you.</p>}
        </div>
      </div>
    </section>
  )
}

const Footer = () => (
  <footer className="px-5 md:px-10 py-10 border-t border-line">
    <div className="flex flex-wrap items-center justify-between gap-6 text-sm">
      <div><p className="display text-4xl">Nitin Kumar<span className="text-lime">.</span></p><p className="text-mute mt-2">© 2026 — Available for meaningful collaborations.</p></div>
      <nav className="flex flex-wrap gap-6 text-mute" aria-label="Footer">{links.map(([l, h]) => <a key={h} href={h} onClick={(e) => { e.preventDefault(); goTo(h) }} className="ul hover:text-bone">{l}</a>)}</nav>
      <button onClick={() => goTo('#home')} className="inline-flex items-center gap-2 border border-line rounded-full px-4 py-2 hover:border-lime hover:text-lime transition-colors" aria-label="Back to top">Top <ArrowUp size={14} /></button>
    </div>
  </footer>
)

/* ---------- app ---------- */
export default function App() {
  const [ready, setReady] = useState(false), root = useRef()
  useEffect(() => { document.body.classList.toggle('lock', !ready) }, [ready])
  useEffect(() => {
    if (reduce) return
    lenis = new Lenis({ lerp: .1 })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (t) => lenis.raf(t * 1000)
    gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0)
    return () => { gsap.ticker.remove(tick); lenis.destroy(); lenis = null }
  }, [])
  useLayoutEffect(() => {
    if (!ready || reduce) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-split]').forEach(el => gsap.from(el.querySelectorAll('[data-w]'), { yPercent: 115, duration: 1.1, ease: 'power4.out', stagger: .07, scrollTrigger: { trigger: el, start: 'top 90%' } }))
      gsap.utils.toArray('[data-reveal]').forEach(el => gsap.from(el, { y: 36, opacity: 0, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 92%' } }))
      gsap.utils.toArray('[data-clip]').forEach(el => gsap.fromTo(el, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1.3, ease: 'power4.inOut', scrollTrigger: { trigger: el, start: 'top 88%' } }))
      gsap.to('#sp', { scaleX: 1, ease: 'none', scrollTrigger: { scrub: .2, start: 0, end: 'max' } })
      if (fine) gsap.utils.toArray('[data-parallax]').forEach(el => gsap.to(el, { yPercent: -10, ease: 'none', scrollTrigger: { trigger: el, scrub: true } }))
    }, root)
    return () => ctx.revert()
  }, [ready])
  const desc = 'Nitin Kumar Lakhwani is a Full Stack MERN Developer in Jaipur, India, building modern websites, web applications and SaaS products.'
  return (
    <div ref={root}>
      <Helmet>
        <title>Nitin Kumar — Full Stack MERN Developer, Jaipur</title>
        <meta name="description" content={desc} />
        <meta property="og:type" content="website" /><meta property="og:title" content="Nitin Kumar — Full Stack MERN Developer" />
        <meta property="og:description" content={desc} /><meta property="og:url" content={site.url} />
        <meta name="twitter:card" content="summary_large_image" /><link rel="canonical" href={site.url} />
      </Helmet>
      <Loader done={() => setReady(true)} />
      <Cursor /><div id="sp" className="fixed top-0 inset-x-0 h-[2px] bg-lime origin-left z-[60]" style={{ transform: 'scaleX(0)' }} /><Nav />
      <main><Hero /><Marquee /><Work /><About /><Skills /><Services /><Experience /><Hire /><Contact /></main>
      <Footer />
    </div>
  )
}
