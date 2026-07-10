'use client'

import { useState, FormEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, MessageSquare, Phone, Send, CheckCircle2, Github, Linkedin } from 'lucide-react'

const WHATSAPP_NUMBER = '918861141941'
const EMAIL = 'mohanjangid086@gmail.com'
const PHONE = '+918861141941'

export default function ContactSection() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const whatsappUrl = () => {
    const text = name
      ? `Hi Mohan! I'm ${name}. ${message || 'I came across your portfolio and would love to connect.'}`
      : 'Hi Mohan! I came across your portfolio and would love to connect.'
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
  }
  const smsUrl = () => {
    const body = name ? `Hi Mohan! I'm ${name}. ${message || 'Saw your portfolio!'}` : 'Hi Mohan!'
    return `sms:${PHONE}?body=${encodeURIComponent(body)}`
  }
  const mailtoUrl = () => {
    const subject = name ? `Portfolio Inquiry from ${name}` : 'Portfolio Inquiry'
    const body = message || `Hi Mohan,\n\nI came across your portfolio and would love to connect.\n\nBest,\n${name || 'A visitor'}`
    return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          // Get your FREE key at https://web3forms.com — enter your email, they send it instantly.
          // Paste it below to start receiving messages at mohanjangid086@gmail.com
          access_key: '275c470c-9790-4917-bdc0-97b04f061cd3',
          subject: `Portfolio message from ${name}`,
          name,
          email,
          message,
        }),
      })
      const data = await res.json()
      if (data.success) {
        setSubmitted(true)
        setTimeout(() => {
          setSubmitted(false)
          setName('')
          setEmail('')
          setMessage('')
        }, 5000)
      } else {
        alert('Could not send. Please email me directly at mohanjangid086@gmail.com')
      }
    } catch {
      alert('Network error. Please email me directly at mohanjangid086@gmail.com')
    } finally {
      setLoading(false)
    }
  }

  const inputClass =
    'w-full px-4 py-3 bg-white border border-zinc-200 hover:border-zinc-300 focus:border-violet-400 focus:ring-4 focus:ring-violet-100 rounded-xl text-zinc-900 placeholder-zinc-400 text-sm outline-none transition-all duration-200 shadow-sm'

  const channels = [
    {
      label: 'WhatsApp',
      description: 'Chat directly — message pre-filled from form',
      icon: MessageSquare,
      href: whatsappUrl(),
      iconClass: 'text-emerald-600 bg-emerald-50 border-emerald-100',
      external: true,
    },
    {
      label: 'Send SMS',
      description: 'Text message via your phone',
      icon: Phone,
      href: smsUrl(),
      iconClass: 'text-sky-600 bg-sky-50 border-sky-100',
      external: false,
    },
    {
      label: 'Email',
      description: 'Opens your default mail client',
      icon: Mail,
      href: mailtoUrl(),
      iconClass: 'text-violet-600 bg-violet-50 border-violet-100',
      external: false,
    },
  ]

  return (
    <section id="contact" className="relative py-32 bg-white overflow-hidden">
      {/* Top border */}
      <div className="absolute top-0 inset-x-0 h-px bg-zinc-100" />

      {/* Soft background accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-violet-50 blur-[100px] opacity-60 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-indigo-50 blur-[100px] opacity-50 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65 }}
          className="text-center mb-16"
        >
          <p className="text-xs text-violet-600 uppercase tracking-[0.25em] font-semibold mb-4">
            05 — Connect
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold text-zinc-950 tracking-tight mb-4">
            Let&apos;s Build Something
          </h2>
          <p className="text-zinc-500 max-w-md mx-auto leading-relaxed">
            Open to freelance projects, collaborations, and full-time opportunities.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

          {/* ── Left: Form ── */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, delay: 0.1 }}
          >
            <div className="rounded-2xl border border-zinc-100 bg-white shadow-xl shadow-zinc-100/80 overflow-hidden">
              {/* Form window chrome */}
              <div className="h-10 bg-zinc-50 border-b border-zinc-100 flex items-center px-4 gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                <span className="ml-3 text-xs text-zinc-400 font-medium">Send a message</span>
              </div>

              <div className="p-6 lg:p-8">
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.92 }}
                      className="flex flex-col items-center justify-center py-12 text-center gap-4"
                    >
                      <motion.div
                        initial={{ scale: 0, rotate: -10 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: 'spring', damping: 14, stiffness: 200 }}
                      >
                        <CheckCircle2 size={52} className="text-emerald-500" />
                      </motion.div>
                      <div>
                        <h3 className="text-lg font-bold text-zinc-900 mb-1">Message Sent!</h3>
                        <p className="text-zinc-500 text-sm">
                          Thanks, {name}. I&apos;ll get back to you shortly.
                        </p>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="space-y-4"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs text-zinc-500 font-semibold uppercase tracking-widest mb-2">
                            Name
                          </label>
                          <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Your name"
                            required
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-zinc-500 font-semibold uppercase tracking-widest mb-2">
                            Email
                          </label>
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="your@email.com"
                            required
                            className={inputClass}
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs text-zinc-500 font-semibold uppercase tracking-widest mb-2">
                          Message
                        </label>

                        <textarea
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Your message..."
                          required
                          rows={5}
                          className={`${inputClass} resize-none`}
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={loading}
                        className="group w-full flex items-center justify-center gap-2.5 py-3 bg-zinc-950 hover:bg-zinc-800 text-white font-semibold text-sm rounded-xl transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-[0.98] shadow-sm"
                      >
                        {loading ? (
                          <>
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
                              className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                            />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send size={14} className="group-hover:translate-x-0.5 transition-transform" />
                            Send Message
                          </>
                        )}
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          {/* ── Right: Direct channels ── */}
          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="flex flex-col gap-4"
          >
            <p className="text-sm text-zinc-500 font-medium mb-1">Or reach out directly:</p>

            {channels.map(({ label, description, icon: Icon, href, iconClass, external }, i) => (
              <motion.a
                key={label}
                href={href}
                target={external ? '_blank' : '_self'}
                rel={external ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                whileHover={{ x: 4 }}
                className="group flex items-center gap-4 p-4 rounded-2xl border border-zinc-100 bg-white hover:border-zinc-200 hover:shadow-md shadow-sm transition-all duration-200 cursor-pointer"
              >
                <div className={`p-3 rounded-xl border flex-shrink-0 ${iconClass}`}>
                  <Icon size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-zinc-900">{label}</div>
                  <div className="text-xs text-zinc-400 mt-0.5">{description}</div>
                </div>
                <span className="text-zinc-300 group-hover:text-zinc-500 transition-colors text-lg font-light">
                  →
                </span>
              </motion.a>
            ))}

            {/* Social profiles */}
            <div className="mt-2 pt-5 border-t border-zinc-100">
              <p className="text-xs text-zinc-400 uppercase tracking-widest mb-3 font-semibold">
                Also find me on
              </p>
              <div className="flex gap-3">
                <a
                  href="https://github.com/Mjangid2004"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-200 text-zinc-500 hover:text-zinc-900 hover:border-zinc-300 text-sm transition-all duration-200 hover:bg-zinc-50 shadow-sm bg-white"
                >
                  <Github size={15} />
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/mohan-sharma13"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-200 text-zinc-500 hover:text-zinc-900 hover:border-zinc-300 text-sm transition-all duration-200 hover:bg-zinc-50 shadow-sm bg-white"
                >
                  <Linkedin size={15} />
                  LinkedIn
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 mt-24 pt-8 border-t border-zinc-100 text-center">
        <p className="text-xs text-zinc-400" suppressHydrationWarning>
          © {new Date().getFullYear()} Mohan Sharma · Built with Next.js, Tailwind CSS & Framer Motion
        </p>
      </div>
    </section>
  )
}
