import { useEffect, useRef, useState } from 'react'

const ROLES = [
  'Full Stack Developer',
  'ML Engineer',
  'React Developer',
  'Problem Solver',
]

function TypeWriter({ words }) {
  const [text, setText] = useState('')
  const [wordIdx, setWordIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[wordIdx]
    const speed = deleting ? 55 : 95
    const timeout = setTimeout(() => {
      if (!deleting) {
        setText(current.slice(0, charIdx + 1))
        if (charIdx + 1 === current.length) {
          setTimeout(() => setDeleting(true), 1600)
        } else {
          setCharIdx((c) => c + 1)
        }
      } else {
        setText(current.slice(0, charIdx - 1))
        if (charIdx - 1 === 0) {
          setDeleting(false)
          setWordIdx((w) => (w + 1) % words.length)
          setCharIdx(0)
        } else {
          setCharIdx((c) => c - 1)
        }
      }
    }, speed)
    return () => clearTimeout(timeout)
  }, [charIdx, deleting, wordIdx, words])

  return (
    <span className="text-indigo-300 font-semibold">
      {text}
      <span className="cursor-blink ml-0.5 inline-block w-[2px] h-[1em] bg-indigo-400 align-middle" />
    </span>
  )
}

export default function Hero() {
  const canvasRef = useRef(null)

  // Particle / star field effect
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId
    let particles = []

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Create particles
    for (let i = 0; i < 180; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.4 + 0.3,
        alpha: Math.random() * 0.7 + 0.2,
        speed: Math.random() * 0.25 + 0.05,
        drift: (Math.random() - 0.5) * 0.15,
      })
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach((p) => {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(180,185,255,${p.alpha})`
        ctx.fill()

        p.y -= p.speed
        p.x += p.drift
        if (p.y < -5) { p.y = canvas.height + 5; p.x = Math.random() * canvas.width }
        if (p.x < -5) p.x = canvas.width + 5
        if (p.x > canvas.width + 5) p.x = -5
      })
      animId = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  const stats = [
    { value: '51+', label: 'LeetCode Solved' },
    { value: '277+', label: 'CodeChef Solved' },
    { value: '7.12', label: 'CGPA' },
    { value: '10+', label: 'Certifications' },
  ]

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Particle canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ zIndex: 0 }}
      />

      {/* Deep radial glow background */}
      <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 0 }}>
        <div className="absolute top-[-10%] left-[-5%] w-[700px] h-[700px] rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #6366f1 0%, transparent 70%)' }} />
        <div className="absolute bottom-[-5%] right-[-10%] w-[500px] h-[500px] rounded-full opacity-15"
          style={{ background: 'radial-gradient(circle, #38bdf8 0%, transparent 70%)' }} />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 pt-28 pb-16">
        <div className="grid lg:grid-cols-[1fr_auto] gap-12 items-center">
          {/* Left — main content */}
          <div>
            {/* Tag line */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-medium tracking-widest uppercase mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 float-anim inline-block" />
              Open to internship & full-time
            </div>

            {/* Name */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05] font-['Space_Grotesk',sans-serif]">
              <span className="grad-text block">Alfred</span>
              <span className="text-white block">Antony M</span>
            </h1>

            {/* Typewriter role */}
            <p className="mt-5 text-xl sm:text-2xl text-slate-400 font-light">
              I build as a{' '}
              <TypeWriter words={ROLES} />
            </p>

            {/* Bio */}
            <p className="mt-4 text-slate-400 leading-relaxed max-w-xl text-base">
              B.Tech CSBS student at KIT, Coimbatore · Pre-final year · Full-stack Java intern at Ether Services ·
              Passionate about ML, competitive programming, and shipping real products.
            </p>

            {/* CTA row */}
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-all shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/50"
              >
                View Work
              </a>
              <a
                href="mailto:alfredantony077@gmail.com"
                className="px-5 py-2.5 rounded-lg border border-white/15 bg-white/[0.06] hover:bg-white/[0.10] text-white text-sm font-medium transition-all"
              >
                alfredantony077@gmail.com
              </a>
              <a
                href="tel:+916384353884"
                className="px-5 py-2.5 rounded-lg border border-white/15 bg-white/[0.06] hover:bg-white/[0.10] text-white text-sm font-medium transition-all"
              >
                +91 63843 53884
              </a>
            </div>

            {/* Social links */}
            <div className="mt-6 flex items-center gap-4">
              <a
                href="https://www.linkedin.com/in/AlfredAntonyM07"
                target="_blank" rel="noreferrer"
                className="flex items-center gap-2 text-slate-400 hover:text-indigo-300 transition text-sm"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
                Alfred Antony M
              </a>
              <span className="text-white/20">·</span>
              <a
                href="https://github.com/AlfredAntonyM07"
                target="_blank" rel="noreferrer"
                className="flex items-center gap-2 text-slate-400 hover:text-indigo-300 transition text-sm"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                </svg>
                AlfredAntonyM07
              </a>
            </div>
          </div>

          {/* Right — stats card */}
          <div className="lg:block hidden">
            <div className="w-64 rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-sm p-6 space-y-5">
              <p className="text-xs uppercase tracking-widest text-slate-500 font-medium">Quick stats</p>
              {stats.map((s) => (
                <div key={s.label} className="flex items-end justify-between gap-4">
                  <span className="text-3xl font-black grad-text font-['Space_Grotesk',sans-serif]">{s.value}</span>
                  <span className="text-xs text-slate-500 text-right leading-tight pb-1">{s.label}</span>
                </div>
              ))}
              <div className="pt-2 border-t border-white/[0.06]">
                <p className="text-xs text-slate-500">KIT Coimbatore · 2023–2027</p>
                <p className="text-xs text-slate-500 mt-0.5">CSBS · Pre-final year</p>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile stats row */}
        <div className="lg:hidden mt-10 grid grid-cols-4 gap-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-2xl font-black grad-text font-['Space_Grotesk',sans-serif]">{s.value}</p>
              <p className="text-[10px] text-slate-500 mt-1 leading-tight">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 opacity-40">
        <span className="text-[10px] uppercase tracking-widest text-slate-500">Scroll</span>
        <span className="w-[1px] h-8 bg-gradient-to-b from-slate-500 to-transparent" />
      </div>
    </section>
  )
}
