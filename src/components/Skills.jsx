import { useEffect, useRef } from 'react'

const skillGroups = [
  {
    label: 'Languages',
    icon: '{ }',
    skills: ['Java', 'C', 'Python', 'JavaScript', 'HTML5', 'CSS3'],
  },
  {
    label: 'Frameworks & Libraries',
    icon: '◈',
    skills: ['React.js', 'Flask', 'Tailwind CSS', 'OpenCV', 'Pandas'],
  },
  {
    label: 'Databases & Tools',
    icon: '⬡',
    skills: ['MySQL', 'VS Code', 'GitHub', 'MS Office', 'Google Workspace'],
  },
  {
    label: 'Concepts',
    icon: '⊕',
    skills: ['Machine Learning', 'REST APIs', 'Facial Recognition', 'Responsive UI', 'OOP'],
  },
]

const competitive = [
  {
    platform: 'LeetCode',
    color: 'text-yellow-400',
    border: 'border-yellow-500/20',
    bg: 'bg-yellow-500/5',
    stats: [
      { label: 'Rating', value: '1288' },
      { label: 'Solved', value: '51' },
      { label: 'Contests', value: '9' },
    ],
  },
  {
    platform: 'CodeChef',
    color: 'text-amber-400',
    border: 'border-amber-500/20',
    bg: 'bg-amber-500/5',
    stats: [
      { label: 'Rating', value: '919' },
      { label: 'Solved', value: '277' },
      { label: 'Contests', value: '88' },
    ],
  },
  {
    platform: 'Codeforces',
    color: 'text-sky-400',
    border: 'border-sky-500/20',
    bg: 'bg-sky-500/5',
    stats: [
      { label: 'Rating', value: '796' },
      { label: 'Solved', value: '3' },
      { label: 'Rank', value: 'Newbie' },
    ],
  },
]

const certs = [
  'Algorithms for Searching, Sorting & Indexing — Coursera (Jun 2025)',
  'Data Structures — Infosys (Jun 2024)',
  'Build a Full Website using WordPress — Coursera (Dec 2024)',
  'Programming using Java — Infosys (Jul 2024)',
  'Web Development using HTML & CSS — Infosys (Nov 2024)',
  'Mist AI Associate (JNCIA-MistAI) — Juniper (2025)',
  'Introduction to Cybersecurity — Cisco Networking Academy',
  'Migrating from CCNA to JNCIA-Junos — Juniper (Apr 2025)',
  'Python Essentials 1 — Cisco Networking Academy',
  'Python Essentials 2 — Cisco Networking Academy',
  'React.js — Scaler',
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

// Separate component so hooks are called at top level
function SkillGroupCard({ group, index }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.transitionDelay = `${index * 80}ms`
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add('visible') },
      { threshold: 0.1 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [index])

  return (
    <div
      ref={ref}
      className="reveal rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 hover:border-indigo-500/30 hover:bg-indigo-500/[0.04] transition-all duration-300"
    >
      <div className="flex items-center gap-2 mb-4">
        <span className="text-indigo-400 font-mono text-lg">{group.icon}</span>
        <p className="text-white text-sm font-semibold">{group.label}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {group.skills.map((s) => (
          <span
            key={s}
            className="skill-pill text-[11px] px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-slate-400 cursor-default"
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  const headRef = useRef(null)
  const cpRef = useRef(null)
  const certRef = useRef(null)

  useReveal(headRef, 0)
  useReveal(cpRef, 100)
  useReveal(certRef, 200)

  return (
    <section id="skills" className="relative py-24 bg-[#0a0a12]">
      {/* Top divider glow */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">

        {/* Header */}
        <div ref={headRef} className="reveal mb-14">
          <p className="text-xs uppercase tracking-widest text-indigo-400 font-medium mb-2">Capabilities</p>
          <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Skills
          </h2>
          <p className="mt-3 text-slate-500 max-w-md">
            Technologies I work with across the stack.
          </p>
        </div>

        {/* Skill groups */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {skillGroups.map((g, i) => (
            <SkillGroupCard key={g.label} group={g} index={i} />
          ))}
        </div>

        {/* Competitive Programming */}
        <div ref={cpRef} className="reveal mb-14">
          <p className="text-xs uppercase tracking-widest text-indigo-400 font-medium mb-6">Competitive Programming</p>
          <div className="grid sm:grid-cols-3 gap-5">
            {competitive.map((c) => (
              <div
                key={c.platform}
                className={`rounded-2xl border ${c.border} ${c.bg} p-5 hover:scale-[1.02] transition-transform duration-300`}
              >
                <p className={`font-bold text-base ${c.color}`} style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  {c.platform}
                </p>
                <div className="mt-4 grid grid-cols-3 gap-3">
                  {c.stats.map((s) => (
                    <div key={s.label}>
                      <p className="text-white font-black text-xl" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                        {s.value}
                      </p>
                      <p className="text-slate-600 text-[10px] mt-0.5 uppercase tracking-wide">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div ref={certRef} className="reveal">
          <p className="text-xs uppercase tracking-widest text-indigo-400 font-medium mb-6">
            Certifications &amp; Achievements
          </p>
          <div className="grid sm:grid-cols-2 gap-2.5">
            {certs.map((c) => (
              <div
                key={c}
                className="flex items-start gap-3 px-4 py-3 rounded-xl border border-white/[0.06] bg-white/[0.02] hover:border-indigo-500/20 hover:bg-indigo-500/[0.03] transition-all"
              >
                <span className="text-indigo-400 mt-0.5 flex-shrink-0">
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </span>
                <p className="text-slate-400 text-xs leading-relaxed">{c}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
