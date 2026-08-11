import { useEffect, useRef } from 'react'

const timeline = [
  {
    year: 'May – Jun 2025',
    title: 'Full Stack Java Developer Intern',
    place: 'Ether Services, Coimbatore',
    detail: 'Built and maintained web apps using Java, HTML, CSS, JS & MySQL. Worked on frontend and backend modules; debugged issues and improved performance.',
    color: 'bg-sky-500',
  },
  {
    year: '2023 – 2027',
    title: 'B.Tech CSBS — KIT Coimbatore',
    place: 'KalaignarKarunanidhi Institute of Technology',
    detail: 'Computer Science and Business Systems · Pre-Final Year · CGPA 7.12/10.0',
    color: 'bg-indigo-500',
  },
  {
    year: '2022 – 2023',
    title: 'HSC — 63.5%',
    place: 'Ambal Matric Higher Secondary School, Sirumugai',
    detail: 'Higher Secondary Education',
    color: 'bg-violet-500',
  },
  {
    year: '2020 – 2021',
    title: 'SSLC — Pass',
    place: 'SVGV Matric Higher Secondary School, Karamaidai',
    detail: 'Secondary School Education',
    color: 'bg-pink-500',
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

export default function About() {
  const headRef = useRef(null)
  const bioRef = useRef(null)
  const timelineRef = useRef(null)

  useReveal(headRef, 0)
  useReveal(bioRef, 50)
  useReveal(timelineRef, 100)

  return (
    <section id="about" className="relative py-24">
      {/* Top divider */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-sky-500/30 to-transparent" />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header */}
        <div ref={headRef} className="reveal mb-14">
          <p className="text-xs uppercase tracking-widest text-indigo-400 font-medium mb-2">Background</p>
          <h2
            className="text-4xl sm:text-5xl font-black text-white tracking-tight"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            About me
          </h2>
        </div>

        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-12 items-start">
          {/* Bio card */}
          <div ref={bioRef} className="reveal">
            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-7 space-y-5">
              {/* Avatar / initials */}
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center flex-shrink-0">
                  <span
                    className="text-white font-black text-xl"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    AA
                  </span>
                </div>
                <div>
                  <p className="text-white font-semibold text-lg">Alfred Antony M</p>
                  <p className="text-slate-500 text-sm">CSBS · KIT Coimbatore · Pre-Final Year</p>
                </div>
              </div>

              <p className="text-slate-400 text-sm leading-relaxed">
                I'm a pre-final year B.Tech student who builds things with code. I've worked as a
                Full Stack Java intern at Ether Services, built ML systems for real-world problems,
                and I actively compete in coding contests across LeetCode, CodeChef, and Codeforces.
              </p>
              <p className="text-slate-400 text-sm leading-relaxed">
                My goal is to join a great team where I can apply my skills across the stack —
                from machine learning pipelines to polished user interfaces — and keep growing fast.
              </p>

              <div className="pt-3 border-t border-white/[0.06] grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-slate-600 text-xs uppercase tracking-wide mb-1">Location</p>
                  <p className="text-slate-300 text-sm">Coimbatore, Tamil Nadu</p>
                </div>
                <div>
                  <p className="text-slate-600 text-xs uppercase tracking-wide mb-1">Degree</p>
                  <p className="text-slate-300 text-sm">B.Tech CSBS</p>
                </div>
                <div>
                  <p className="text-slate-600 text-xs uppercase tracking-wide mb-1">Email</p>
                  <a
                    href="mailto:alfredantony077@gmail.com"
                    className="text-indigo-400 hover:text-indigo-300 transition text-xs break-all"
                  >
                    alfredantony077@gmail.com
                  </a>
                </div>
                <div>
                  <p className="text-slate-600 text-xs uppercase tracking-wide mb-1">Phone</p>
                  <a href="tel:+916384353884" className="text-indigo-400 hover:text-indigo-300 transition text-sm">
                    +91 63843 53884
                  </a>
                </div>
              </div>

              <div className="flex gap-3 pt-1">
                <a
                  href="https://www.linkedin.com/in/AlfredAntonyM07"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 text-center px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition shadow-lg shadow-indigo-600/20"
                >
                  LinkedIn
                </a>
                <a
                  href="https://github.com/AlfredAntonyM07"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 text-center px-4 py-2.5 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] text-white text-xs font-semibold transition"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div ref={timelineRef} className="reveal">
            <p className="text-xs uppercase tracking-widest text-slate-600 font-medium mb-8">
              Education &amp; Experience
            </p>
            <div className="relative pl-6">
              {/* Vertical line */}
              <div className="absolute left-[7px] top-2 bottom-2 w-[1px] timeline-line opacity-30" />

              <div className="space-y-8">
                {timeline.map((item, i) => (
                  <div key={i} className="relative">
                    {/* Dot */}
                    <div
                      className={`absolute -left-6 top-1 w-3.5 h-3.5 rounded-full ${item.color} ring-4 ring-[#080810] flex-shrink-0`}
                    />
                    <div className="pl-2">
                      <p className="text-slate-600 text-xs font-mono mb-1">{item.year}</p>
                      <p className="text-white font-semibold text-sm leading-snug">{item.title}</p>
                      <p className="text-indigo-400 text-xs mt-0.5">{item.place}</p>
                      <p className="text-slate-500 text-xs mt-1.5 leading-relaxed">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
