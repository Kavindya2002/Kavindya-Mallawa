import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ExternalLink, GraduationCap, Monitor, Smartphone, Users } from 'lucide-react'
import { research } from '../assets/data/portfolioData'
import demoVideo from '../assets/videos/aegiscare-demo.mp4'

function FadeIn({ children, delay = 0 }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.div>
  )
}

export default function Research() {
  return (
    <section
      id="research"
      className="py-20 bg-primary-50/60 dark:bg-dark-900 border-t border-slate-200 dark:border-white/5"
    >
      <div className="section-container">
        <FadeIn>
          <div className="text-center mb-16">
            <p className="text-primary-500 font-mono text-sm font-medium mb-2 tracking-widest uppercase">
              {research.tag}
            </p>
            <h2 className="section-title">Research Project</h2>
            <p className="section-subtitle">{research.institution}</p>
            <div className="w-16 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full" />
          </div>
        </FadeIn>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Video */}
          <FadeIn>
            <div className="glass-card p-3 glow-border">
              <video
                controls
                preload="metadata"
                playsInline
                className="w-full rounded-xl bg-black aspect-video"
              >
                <source src={demoVideo} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
            <p className="text-xs text-slate-400 dark:text-slate-500 text-center mt-3">
              AegisCare demo video
            </p>
          </FadeIn>

          {/* Details */}
          <FadeIn delay={0.15}>
            <div>
              <div className="flex items-start gap-3 mb-4">
                <GraduationCap className="text-primary-500 flex-shrink-0 mt-1" size={22} />
                <h3 className="text-2xl font-bold font-display text-slate-900 dark:text-white leading-snug">
                  {research.title}
                </h3>
              </div>

              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
                {research.summary}
              </p>

              <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                <Users size={16} className="text-primary-500" /> System Components
              </h4>
              <ul className="space-y-2 mb-6">
                {research.components.map((c, i) => (
                  <li
                    key={i}
                    className={`text-sm rounded-xl px-4 py-2.5 border ${
                      c.mine
                        ? 'bg-primary-50 dark:bg-primary-900/20 border-primary-200 dark:border-primary-800'
                        : 'bg-white/60 dark:bg-white/5 border-slate-200 dark:border-white/10'
                    }`}
                  >
                    <span className="font-mono text-primary-500 mr-2">0{i + 1}</span>
                    <span className="font-medium text-slate-800 dark:text-slate-200">{c.name}</span>
                    <span className="text-slate-400 dark:text-slate-500"> · {c.member}</span>
                    {c.mine && <span className="tag ml-2">My component</span>}
                  </li>
                ))}
              </ul>

              <div className="glass-card p-5 mb-6">
                <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-2">
                  {research.myComponentTitle}
                </h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                  {research.myComponent}
                </p>
                <div className="flex flex-wrap gap-3">
                  <span className="tag inline-flex items-center gap-1.5">
                    <Monitor size={12} /> {research.deliverables[0]}
                  </span>
                  <span className="tag inline-flex items-center gap-1.5">
                    <Smartphone size={12} /> {research.deliverables[1]}
                  </span>
                </div>
              </div>

              <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
                <span className="font-semibold text-slate-700 dark:text-slate-300">Supervisor:</span>{' '}
                {research.supervisor}
                <br />
                <span className="font-semibold text-slate-700 dark:text-slate-300">Co-Supervisor:</span>{' '}
                {research.coSupervisor}
              </p>

              <a
                href={research.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-2"
              >
                <ExternalLink size={16} />
                Full Project Details & Demo
              </a>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
