'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, ArrowRight, MapPin } from 'lucide-react'

export default function HeroAvatar() {
  const stagger = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
  }
  const item = {
    hidden: { opacity: 0, y: 22 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] } },
  }

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white">
      {/* Dot grid background */}
      <div
        className="absolute inset-0 opacity-[0.3]"
        style={{
          backgroundImage: 'radial-gradient(circle, #d4d4d8 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />
      {/* Soft violet bloom — top right */}
      <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-violet-100 blur-[100px] opacity-70 pointer-events-none" />
      {/* Soft indigo bloom — bottom left */}
      <div className="absolute -bottom-32 -left-16 w-[400px] h-[400px] rounded-full bg-indigo-50 blur-[90px] opacity-80 pointer-events-none" />

      <div className="relative z-10 w-full max-w-4xl mx-auto px-6 lg:px-12 py-32 flex flex-col items-center text-center gap-8">

        {/* Status chip */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-8"
        >
          <motion.div variants={item}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-zinc-200 bg-white shadow-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs text-zinc-500 tracking-[0.18em] uppercase font-medium">
                Available for Projects
              </span>
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={item}
            className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight leading-[1.05] text-zinc-950"
          >
            Hello, I&nbsp;am
            <br />
            <span className="bg-gradient-to-r from-violet-600 to-indigo-500 bg-clip-text text-transparent">
              Mohan Sharma
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={item}
            className="text-base lg:text-xl text-zinc-500 leading-relaxed max-w-2xl"
          >
            I bridge the gap between{' '}
            <span className="text-zinc-800 font-semibold">frontend engineering</span>,{' '}
            <span className="text-zinc-800 font-semibold">data science</span>, and{' '}
            <span className="text-zinc-800 font-semibold">performance marketing</span> to build
            immersive, high-utility digital experiences.
          </motion.p>

          {/* Location */}
          <motion.div variants={item} className="flex items-center gap-1.5 text-sm text-zinc-400">
            <MapPin size={13} />
            <span>Bangalore, India</span>
          </motion.div>

          {/* CTA buttons */}
          <motion.div variants={item} className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 px-6 py-3 bg-zinc-950 text-white font-semibold text-sm rounded-xl hover:bg-zinc-800 transition-all duration-200 hover:scale-[1.03] active:scale-[0.97] shadow-sm"
            >
              View Projects
              <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 border border-zinc-200 text-zinc-700 font-medium text-sm rounded-xl hover:border-zinc-300 hover:bg-zinc-50 transition-all duration-200 hover:scale-[1.03] active:scale-[0.97] shadow-sm bg-white"
            >
              Get in Touch
            </a>
          </motion.div>

          {/* Social links */}
          <motion.div variants={item} className="flex items-center gap-3">
            {[
              { href: 'https://github.com/Mjangid2004', icon: Github, label: 'GitHub' },
              { href: 'https://www.linkedin.com/in/mohan-sharma13', icon: Linkedin, label: 'LinkedIn' },
              { href: 'mailto:mohanjangid086@gmail.com', icon: Mail, label: 'Email' },
            ].map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-200 text-zinc-500 hover:text-zinc-900 hover:border-zinc-300 hover:bg-zinc-50 text-sm font-medium transition-all duration-200 shadow-sm bg-white"
              >
                <Icon size={15} />
                {label}
              </a>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
      >
        <span className="text-[10px] text-zinc-400 uppercase tracking-[0.25em]">Scroll</span>
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-10 bg-gradient-to-b from-zinc-300 to-transparent"
        />
      </motion.div>
    </section>
  )
}
