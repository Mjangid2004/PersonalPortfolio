'use client'

import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ExternalLink, Github, Tag } from 'lucide-react'
import { Project } from '@/types/project'

interface ProjectDrawerProps {
  project: Project | null
  onClose: () => void
}

export default function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [onClose])

  useEffect(() => {
    document.body.style.overflow = project ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [project])

  return (
    <AnimatePresence>
      {project && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-zinc-950/20 backdrop-blur-sm z-40"
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            key="drawer"
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 32, stiffness: 280, mass: 0.8 }}
            className="fixed right-0 top-0 h-full w-full max-w-lg bg-white border-l border-zinc-100 z-50 flex flex-col overflow-hidden shadow-2xl shadow-zinc-200"
          >
            {/* Window chrome */}
            <div className="h-11 bg-zinc-50 border-b border-zinc-100 flex items-center px-4 gap-1.5 flex-shrink-0">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
              <span className="ml-3 text-xs text-zinc-400 font-medium">Project Details</span>
              <button
                onClick={onClose}
                aria-label="Close"
                className="ml-auto p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 transition-all duration-150"
              >
                <X size={16} />
              </button>
            </div>

            {/* Header */}
            <div className="px-6 py-5 border-b border-zinc-100 flex-shrink-0">
              <p className="text-xs text-violet-600 uppercase tracking-[0.2em] font-semibold mb-1.5">
                {project.category}
              </p>
              <h2 className="text-xl font-bold text-zinc-950 leading-tight">{project.title}</h2>
            </div>

            {/* Scrollable body */}
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-7">

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-lg bg-zinc-100 border border-zinc-200 text-zinc-600"
                  >
                    <Tag size={10} className="text-violet-500" />
                    {tag}
                  </span>
                ))}
              </div>

              {/* Brief */}
              <div>
                <h3 className="text-xs text-zinc-400 uppercase tracking-[0.2em] font-semibold mb-3">
                  Project Brief
                </h3>
                <p className="text-zinc-600 leading-relaxed text-sm">{project.description}</p>
              </div>

              <div className="h-px bg-zinc-100" />

              {/* Tech stack grid */}
              <div>
                <h3 className="text-xs text-zinc-400 uppercase tracking-[0.2em] font-semibold mb-4">
                  Tech Stack
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {project.tags.map((tech) => (
                    <div
                      key={tech}
                      className="flex items-center gap-2.5 p-3 rounded-xl bg-zinc-50 border border-zinc-100 hover:bg-zinc-100 transition-colors"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-violet-500 flex-shrink-0" />
                      <span className="text-sm text-zinc-700 font-medium truncate">{tech}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer actions */}
            <div className="px-6 py-5 border-t border-zinc-100 space-y-3 flex-shrink-0 bg-zinc-50">
              {project.demo ? (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 w-full py-3 bg-zinc-950 hover:bg-zinc-800 text-white font-semibold text-sm rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-sm"
                >
                  <ExternalLink size={15} />
                  View Live Demo
                </a>
              ) : (
                <div className="flex items-center justify-center gap-2.5 w-full py-3 bg-zinc-100 border border-zinc-200 text-zinc-400 text-sm rounded-xl cursor-not-allowed select-none">
                  <ExternalLink size={15} />
                  No Live Demo
                </div>
              )}
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 w-full py-3 border border-zinc-200 text-zinc-700 font-medium text-sm rounded-xl hover:border-zinc-300 hover:bg-white transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] bg-white shadow-sm"
              >
                <Github size={15} />
                View Source Code
              </a>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
