'use client'

import { useRef, useState, useEffect } from 'react'
import { motion, useMotionValue, useTransform, useMotionValueEvent } from 'framer-motion'
import { ArrowUpRight, Github, ExternalLink } from 'lucide-react'
import { Project } from '@/types/project'
import ProjectDrawer from './ProjectDrawer'

const projects: Project[] = [
  {
    id: '1',
    title: 'Foodie Calorie Finder',
    description:
      'Django-based web app to search Indian & international food items and view detailed nutritional info with estimated calorie burn times for various exercises. Fully offline CSV-based dataset — no API keys needed.',
    tags: ['Django', 'Python', 'Pandas', 'Chart.js', 'HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/Mjangid2004/Foodie-calorie-finder',
    demo: 'https://foodie-calorie-finder.onrender.com',
    category: 'Web Application',
  },
  {
    id: '2',
    title: 'DesiBeats — Desi Music Player',
    description:
      'Ad-free music player for Indian music genres — Haryanvi, Bollywood, Punjabi, Rajasthani and more. Search & play millions of songs from YouTube. PWA installable, dark theme, Spotify-like UI.',
    tags: ['Next.js 14', 'React', 'TypeScript', 'Tailwind CSS', 'youtubei.js', 'Lucide Icons'],
    github: 'https://github.com/Mjangid2004/DesiBeats',
    demo: 'https://desi-beats-tau.vercel.app',
    category: 'Full-Stack App',
  },
  {
    id: '3',
    title: 'Water Footprint Estimator',
    description:
      "A calculator estimating personal/household water footprint built in response to Bangalore's water shortage crisis. Users get a comprehensive report with actionable reduction suggestions.",
    tags: ['Python', 'Streamlit'],
    github: 'https://github.com/praveen-pk021/water-footprint-estimator',
    demo: 'https://water-footprint-estimator-4u7iuecspymjz6eihwpobu.streamlit.app',
    category: 'Data App',
  },
  {
    id: '4',
    title: 'Data Science Internship Tasks',
    description:
      'Internship tasks at Hackveda Solutions: Credit Card Fraud Detection (EDA), Stock Market Data Collection via Alpha Vantage API, and Candlestick Pattern Analysis on Bank of Baroda stock data.',
    tags: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'scikit-learn', 'Jupyter'],
    github: 'https://github.com/Mjangid2004/Data-Science-Internship-Tasks',
    demo: null,
    category: 'Data Science',
  },
  {
    id: '5',
    title: 'BESCOM Bill Analyzer',
    description:
      'Streamlit app tracking BESCOM LT7 electricity bills, visualizing trends, and predicting future bills using Linear Regression, Random Forest, and Prophet. Supports OCR bill upload and CSV export.',
    tags: ['Python', 'Streamlit', 'Pandas', 'Plotly', 'scikit-learn', 'Prophet', 'EasyOCR'],
    github: 'https://github.com/Mjangid2004/Bescom-bill-analyzer',
    demo: 'https://bescom-bill-analyzer.streamlit.app',
    category: 'ML Application',
  },
  {
    id: '6',
    title: 'ML Algorithms from Scratch',
    description:
      'Hands-on implementation of core ML algorithms: Linear Regression, Logistic Regression, Decision Trees, Random Forest, K-Means Clustering — with model evaluation metrics and real-world datasets.',
    tags: ['Python', 'Jupyter Notebook', 'Pandas', 'NumPy', 'Matplotlib', 'scikit-learn'],
    github: 'https://github.com/Mjangid2004/Basic-Machine-learning-algorithms',
    demo: null,
    category: 'ML Research',
  },
]

// Accent color per project window (right-side panel bg)
const WINDOW_ACCENTS = [
  'from-orange-50 to-amber-100',
  'from-violet-50 to-purple-100',
  'from-sky-50 to-cyan-100',
  'from-emerald-50 to-teal-100',
  'from-yellow-50 to-lime-100',
  'from-rose-50 to-pink-100',
]

const DOT_COLORS = [
  'bg-orange-400',
  'bg-violet-500',
  'bg-sky-400',
  'bg-emerald-400',
  'bg-yellow-400',
  'bg-rose-400',
]

const N = projects.length

export default function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const progress = useMotionValue(0)

  useEffect(() => {
    const onScroll = () => {
      const el = containerRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const scrolled = -rect.top
      const scrollable = rect.height - window.innerHeight
      if (scrollable <= 0) return
      progress.set(Math.max(0, Math.min(1, scrolled / scrollable)))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [progress])

  useMotionValueEvent(progress, 'change', (v) => {
    setActiveIndex(Math.min(Math.floor(v * N), N - 1))
  })

  const x = useTransform(progress, [0, 1], ['0vw', `-${(N - 1) * 100}vw`])
  const scaleX = useTransform(progress, [0, 1], [0, 1])

  return (
    <>
      <section
        id="projects"
        ref={containerRef}
        style={{ height: `${N * 100}vh` }}
        className="relative bg-zinc-50"
      >
        <div className="sticky top-0 h-screen overflow-hidden flex flex-col">

          {/* Violet progress bar */}
          <motion.div
            style={{ scaleX, transformOrigin: 'left' }}
            className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-violet-500 to-indigo-500 z-20"
          />

          {/* Section header */}
          <div className="flex items-center justify-between px-8 lg:px-14 pt-8 pb-4 flex-shrink-0 border-b border-zinc-100 bg-white/80 backdrop-blur-sm">
            <div>
              <p className="text-xs text-violet-600 uppercase tracking-[0.25em] font-semibold mb-0.5">
                03 — Work
              </p>
              <h2 className="text-xl lg:text-2xl font-bold text-zinc-950">Selected Projects</h2>
            </div>

            {/* Counter */}
            <div className="flex items-baseline gap-1 tabular-nums">
              <span className="text-4xl font-black text-zinc-200">
                {String(activeIndex + 1).padStart(2, '0')}
              </span>
              <span className="text-zinc-300 text-lg font-semibold">
                / {String(N).padStart(2, '0')}
              </span>
            </div>
          </div>

          {/* Horizontal window track */}
          <div className="flex-1 flex items-center overflow-hidden">
            <motion.div
              style={{ x }}
              className="flex h-full items-center will-change-transform"
            >
              {projects.map((project, i) => (
                /*
                  Each "slot" is exactly 100vw wide so the x translation math works.
                  The visible window card is narrower, with horizontal padding creating
                  breathing room so you can see the edge of the next window — just like Fiber.
                */
                <div
                  key={project.id}
                  className="w-screen flex-shrink-0 flex items-center justify-center px-8 lg:px-14"
                  style={{ height: 'calc(100vh - 80px)' }}
                >
                  {/* ── The window card ── */}
                  <div className="w-full max-w-5xl h-full max-h-[560px] rounded-2xl border border-zinc-200 bg-white shadow-xl shadow-zinc-200/70 overflow-hidden flex flex-col">

                    {/* Window chrome — macOS style */}
                    <div className="h-11 bg-zinc-50 border-b border-zinc-100 flex items-center px-4 gap-1.5 flex-shrink-0">
                      <div className="w-3 h-3 rounded-full bg-red-400 hover:bg-red-500 transition-colors cursor-default" />
                      <div className="w-3 h-3 rounded-full bg-yellow-400 hover:bg-yellow-500 transition-colors cursor-default" />
                      <div className="w-3 h-3 rounded-full bg-green-400 hover:bg-green-500 transition-colors cursor-default" />

                      {/* Fake URL bar */}
                      <div className="flex-1 mx-4 flex justify-center">
                        <div className="w-72 h-6 bg-zinc-100 hover:bg-zinc-200 rounded-lg flex items-center justify-center gap-2 px-3 transition-colors cursor-default">
                          <div className="w-2 h-2 rounded-full flex-shrink-0">
                            <div className={`w-2 h-2 rounded-full ${DOT_COLORS[i]}`} />
                          </div>
                          <span className="text-[11px] text-zinc-400 font-mono truncate">
                            {project.demo ?? project.github.replace('https://', '')}
                          </span>
                        </div>
                      </div>

                      <span className="text-xs text-zinc-300 font-mono tabular-nums">
                        {String(i + 1).padStart(2, '0')}/{String(N).padStart(2, '0')}
                      </span>
                    </div>

                    {/* Window body — two columns */}
                    <div className="flex-1 grid grid-cols-1 lg:grid-cols-5 overflow-hidden min-h-0">

                      {/* Left info panel (3 cols) */}
                      <div className="lg:col-span-3 flex flex-col justify-center p-8 lg:p-10 gap-5 overflow-y-auto">
                        <span className="text-xs text-violet-600 uppercase tracking-[0.22em] font-semibold">
                          {project.category}
                        </span>

                        <h3 className="text-2xl lg:text-3xl font-bold text-zinc-950 leading-tight">
                          {project.title}
                        </h3>

                        <p className="text-zinc-500 text-sm lg:text-base leading-relaxed">
                          {project.description}
                        </p>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-1.5">
                          {project.tags.slice(0, 6).map((tag) => (
                            <span
                              key={tag}
                              className="px-2.5 py-1 text-xs rounded-lg bg-zinc-100 text-zinc-600 font-medium border border-zinc-200 hover:bg-zinc-200 transition-colors"
                            >
                              {tag}
                            </span>
                          ))}
                          {project.tags.length > 6 && (
                            <span className="px-2.5 py-1 text-xs rounded-lg bg-zinc-100 text-zinc-400 font-medium border border-zinc-200">
                              +{project.tags.length - 6}
                            </span>
                          )}
                        </div>

                        {/* Action buttons */}
                        <div className="flex items-center gap-2.5 mt-1">
                          <button
                            onClick={() => setSelectedProject(project)}
                            className="group flex items-center gap-2 px-5 py-2.5 bg-zinc-950 text-white font-semibold text-sm rounded-xl hover:bg-zinc-800 transition-all duration-200 hover:scale-[1.03] active:scale-[0.97] shadow-sm"
                          >
                            Explore Project
                            <ArrowUpRight
                              size={14}
                              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                            />
                          </button>
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2.5 rounded-xl border border-zinc-200 text-zinc-400 hover:text-zinc-900 hover:border-zinc-300 hover:bg-zinc-50 transition-all duration-200 shadow-sm"
                            aria-label="View on GitHub"
                          >
                            <Github size={15} />
                          </a>
                          {project.demo && (
                            <a
                              href={project.demo}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2.5 rounded-xl border border-zinc-200 text-zinc-400 hover:text-zinc-900 hover:border-zinc-300 hover:bg-zinc-50 transition-all duration-200 shadow-sm"
                              aria-label="View live demo"
                            >
                              <ExternalLink size={15} />
                            </a>
                          )}
                        </div>
                      </div>

                      {/* Right decorative panel (2 cols) */}
                      <div
                        className={`hidden lg:flex lg:col-span-2 flex-col items-center justify-center bg-gradient-to-br ${WINDOW_ACCENTS[i]} border-l border-zinc-100 relative overflow-hidden select-none pointer-events-none`}
                      >
                        {/* Large number */}
                        <span className="text-[11rem] font-black leading-none text-white/60">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        {/* Category label */}
                        <span className="absolute bottom-8 text-xs uppercase tracking-[0.3em] font-semibold text-zinc-400">
                          {project.category}
                        </span>
                        {/* Decorative circle */}
                        <div className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full border-2 border-white/40" />
                        <div className="absolute -top-10 -left-10 w-32 h-32 rounded-full border border-white/30" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Bottom progress dots + hint */}
          <div className="flex flex-col items-center gap-2 pb-5 flex-shrink-0 pointer-events-none">
            <div className="flex gap-2">
              {projects.map((_, i) => (
                <div
                  key={i}
                  className={`h-1 rounded-full transition-all duration-500 ${
                    i === activeIndex
                      ? `w-8 ${DOT_COLORS[i]}`
                      : i < activeIndex
                      ? 'w-3 bg-zinc-300'
                      : 'w-3 bg-zinc-200'
                  }`}
                />
              ))}
            </div>
            <p className="text-[10px] text-zinc-300 uppercase tracking-[0.22em] font-medium">
              Scroll to explore
            </p>
          </div>
        </div>
      </section>

      <ProjectDrawer project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  )
}
