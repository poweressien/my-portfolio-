import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiCheckCircle, FiSend } from 'react-icons/fi'
import GlassCard from '../common/GlassCard.jsx'
import { personalInfo } from '../../data/portfolioData.js'

const inputClass =
  'mb-4 block w-full rounded-[9px] border-[1.5px] border-edge bg-bg px-3.5 py-2.5 text-sm text-text placeholder:text-muted/60 transition-colors focus:border-primary focus:outline-none'

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return

    // No backend required: this opens the visitor's email client with
    // everything pre-filled. To collect submissions silently instead,
    // swap this handler for a POST to a service like Formspree or
    // EmailJS and keep the same form fields.
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`

    setSent(true)
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setSent(false), 4500)
  }

  return (
    <GlassCard hover={false} className="p-6 sm:p-7">
      {sent && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 flex items-center gap-2 rounded-[10px] border border-green-500/25 bg-green-500/10 px-3.5 py-3 text-[13px] font-semibold text-green-500"
        >
          <FiCheckCircle size={16} /> Opening your email client — thanks for reaching out!
        </motion.div>
      )}

      <form onSubmit={handleSubmit}>
        <label className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-wide text-muted">
          Name
        </label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Your full name"
          required
          className={inputClass}
        />

        <label className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-wide text-muted">
          Email
        </label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="your@email.com"
          required
          className={inputClass}
        />

        <label className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-wide text-muted">
          Message
        </label>
        <textarea
          name="message"
          rows={5}
          value={form.message}
          onChange={handleChange}
          placeholder="What's on your mind?"
          required
          className={`${inputClass} resize-y`}
        />

        <motion.button
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-[10px] gradient-bg py-3 font-display text-sm font-bold text-white shadow-glow"
        >
          Send Message <FiSend size={14} />
        </motion.button>
      </form>
    </GlassCard>
  )
}
