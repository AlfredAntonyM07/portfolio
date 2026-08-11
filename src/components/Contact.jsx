import { useState, useRef, useEffect } from 'react'

const contactLinks = [
  {
    label: 'Email',
    value: 'alfredantony077@gmail.com',
    href: 'mailto:alfredantony077@gmail.com',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    label: 'Phone',
    value: '+91 63843 53884',
    href: 'tel:+916384353884',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    value: 'Alfred Antony M',
    href: 'https://www.linkedin.com/in/AlfredAntonyM07',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
      </svg>
    ),
  },
  {
    label: 'GitHub',
    value: 'AlfredAntonyM07',
    href: 'https://github.com/AlfredAntonyM07',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    ),
  },
]

function useReveal(ref, delay = 0) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.transitionDelay = `${delay}ms`
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add('visible') },
      { threshold: 0.08 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [ref, delay])
}

export default function Contact() {
  const [status, setStatus] = useState({ loading: false, success: null, error: null })
  const headRef = useRef(null)
  const linksRef = useRef(null)
  const formRef = useRef(null)

  useReveal(headRef, 0)
  useReveal(linksRef, 80)
  useReveal(formRef, 160)

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus({ loading: true, success: null, error: null })
    const form = new FormData(e.currentTarget)
    const payload = {
      name: form.get('name'),
      email: form.get('email'),
      subject: form.get('subject'),
      message: form.get('message'),
    }
    try {
      const res = await fetch(`${import.meta.env.VITE_BACKEND_URL || ''}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) throw new Error(await res.text())
      setStatus({ loading: false, success: "Message sent! I'll get back to you soon.", error: null })
      e.currentTarget.reset()
    } catch {
      setStatus({ loading: false, success: null, error: 'Something went wrong. Email me directly.' })
    }
  }

  const inputCls =
    'w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white text-sm placeholder:text-slate-600 focus:outline-none focus:border-indigo-500/60 focus:bg-white/[0.06] transition-all'

  return (
    <section id="contact" className="relative py-24 bg-[#0a0a12]">
      {/* Top divider */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header */}
        <div ref={headRef} className="reveal mb-14">
          <p className="text-xs uppercase tracking-widest text-indigo-400 font-medium mb-2">Get in touch</p>
          <h2
            className="text-4xl sm:text-5xl font-black text-white tracking-tight"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Let&apos;s talk
          </h2>
          <p className="mt-3 text-slate-500 max-w-md">
            Open to internships, full-time roles, and collaborations. Drop a message or reach out directly.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-10 items-start">
          {/* Contact links */}
          <div ref={linksRef} className="reveal space-y-3">
            {contactLinks.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith('http') ? '_blank' : undefined}
                rel={c.href.startsWith('http') ? 'noreferrer' : undefined}
                className="flex items-center gap-4 p-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] hover:border-indigo-500/30 hover:bg-indigo-500/[0.04] transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-500/20 transition flex-shrink-0">
                  {c.icon}
                </div>
                <div className="min-w-0">
                  <p className="text-slate-600 text-[10px] uppercase tracking-wider font-medium">{c.label}</p>
                  <p className="text-slate-300 text-sm mt-0.5 group-hover:text-white transition truncate">{c.value}</p>
                </div>
                <div className="ml-auto text-slate-700 group-hover:text-slate-400 transition flex-shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </a>
            ))}

            {/* Career objective note */}
            <div className="mt-4 p-4 rounded-2xl border border-indigo-500/20 bg-indigo-500/[0.04]">
              <p className="text-xs text-slate-500 leading-relaxed">
                <span className="text-indigo-400 font-medium block mb-1">Career Objective</span>
                Looking to apply technical knowledge in a reputed company, contribute to growth, and gain
                hands-on experience in software development.
              </p>
            </div>
          </div>

          {/* Form */}
          <div ref={formRef} className="reveal">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-7 space-y-4"
            >
              <p className="text-white font-semibold text-sm mb-2">Send a message</p>
              <div className="grid sm:grid-cols-2 gap-4">
                <input name="name" required placeholder="Your name" className={inputCls} />
                <input type="email" name="email" required placeholder="Email address" className={inputCls} />
              </div>
              <input name="subject" placeholder="Subject (optional)" className={inputCls} />
              <textarea
                name="message"
                required
                placeholder="Tell me about the opportunity or just say hi…"
                rows={5}
                className={`${inputCls} resize-none`}
              />
              <div className="flex items-center gap-4 flex-wrap">
                <button
                  type="submit"
                  disabled={status.loading}
                  className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-all shadow-lg shadow-indigo-600/20 hover:shadow-indigo-600/40 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status.loading ? 'Sending…' : 'Send message'}
                </button>
                {status.success && <span className="text-emerald-400 text-sm">{status.success}</span>}
                {status.error && <span className="text-red-400 text-sm">{status.error}</span>}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
