import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Reusable SVG Icons for a clean, consistent design
const Icons = {
  User: () => (
    <svg className="w-5 h-5 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
    </svg>
  ),
  Mail: () => (
    <svg className="w-5 h-5 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
    </svg>
  ),
  Phone: () => (
    <svg className="w-5 h-5 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 0 0 6 3.75v16.5a2.25 2.25 0 0 0 2.25 2.25h7.5A2.25 2.25 0 0 0 18 20.25V3.75a2.25 2.25 0 0 0-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
    </svg>
  ),
  Briefcase: () => (
    <svg className="w-5 h-5 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 .966-.784 1.75-1.75 1.75H5.5a1.75 1.75 0 0 1-1.75-1.75v-4.25m16.5 0a2.25 2.25 0 0 0-2.25-2.25H5.5A2.25 2.25 0 0 0 3.25 14.15m17 0V9.45c0-.966-.784-1.75-1.75-1.75h-2.122a1.25 1.25 0 0 1-.884-.366l-.884-.884A1.25 1.25 0 0 0 13.712 6h-3.424a1.25 1.25 0 0 0-.884.366l-.884.884a1.25 1.25 0 0 1-.884.366H5.5c-.966 0-1.75.784-1.75 1.75v4.7m16.5 0a9 9 0 0 0-16.5 0" />
    </svg>
  ),
  Academic: () => (
    <svg className="w-5 h-5 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.57 50.57 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7 0v3.675c0 2.89 1.783 5.488 4.417 6.467" />
    </svg>
  ),
  Calendar: () => (
    <svg className="w-5 h-5 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5m-9-6h.008v.008H12v-.008ZM12 15h.008v.008H12V15Zm0 2.25h.008v.008H12v-.008ZM9.75 15h.008v.008H9.75V15Zm0 2.25h.008v.008H9.75v-.008ZM7.5 15h.008v.008H7.5V15Zm0 2.25h.008v.008H7.5v-.008Zm6.75-4.5h.008v.008h-.008v-.008Zm0 2.25h.008v.008h-.008V15Zm0 2.25h.008v.008h-.008v-.008Zm2.25-4.5h.008v.008H16.5v-.008Zm0 2.25h.008v.008H16.5V15Z" />
    </svg>
  ),
  Code: () => (
    <svg className="w-5 h-5 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" />
    </svg>
  ),
  LinkedIn: () => (
    <svg className="w-5 h-5 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 3.75v16.5a1.5 1.5 0 0 1-1.5 1.5H6a1.5 1.5 0 0 1-1.5-1.5V3.75A1.5 1.5 0 0 1 6 2.25h12a1.5 1.5 0 0 1 1.5 1.5ZM9 8.25H6.75v8.25H9V8.25ZM7.875 6a1.125 1.125 0 1 0 0-2.25 1.125 1.125 0 0 0 0 2.25ZM18 12.375c0-1.854-1.375-3.375-3.375-3.375-1.123 0-2.072.55-2.625 1.406V8.25H9.75v8.25H12v-4.125c0-.98.795-1.875 1.875-1.875s1.875.895 1.875 1.875v4.125H18v-4.125Z" />
    </svg>
  ),
  GitHub: () => (
    <svg className="w-5 h-5 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25m6-12V15a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 15V5.25m18 0A2.25 2.25 0 0 0 18.75 3H5.25A2.25 2.25 0 0 0 3 5.25m18 0V12a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 12V5.25" />
    </svg>
  ),
  Globe: () => (
    <svg className="w-5 h-5 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-.778.099-1.533.284-2.253m0 0L3 12.75" />
    </svg>
  ),
  MapPin: () => (
    <svg className="w-5 h-5 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25s-7.5-4.108-7.5-11.25a7.5 7.5 0 1 1 15 0Z" />
    </svg>
  ),
  Clock: () => (
    <svg className="w-5 h-5 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
  ),
  ShieldCheck: () => (
    <svg className="w-6 h-6 text-[#00cbd6]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
    </svg>
  ),
  PaperAirplane: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
    </svg>
  ),
  ArrowLeft: () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
    </svg>
  ),
  Award: () => (
    <svg className="w-5 h-5 text-[#00cbd6]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 0 1 3 3h-15a3 3 0 0 1 3-3m9 0v-3.375c0-.621-.504-1.125-1.125-1.125h-6.75a1.125 1.125 0 0 0-1.125 1.125v3.375m9 0h-9M9 10.5h.008v.008H9V10.5Zm3 0h.008v.008H12V10.5Zm3 0h.008v.008H15V10.5Zm-6 3h.008v.008H9v-.008Zm3 0h.008v.008H12v-.008Zm3 0h.008v.008H15v-.008Zm-6-6h.008v.008H9V7.5Zm3 0h.008v.008H12V7.5Zm3 0h.008v.008H15V7.5Z" />
    </svg>
  ),
  People: () => (
    <svg className="w-5 h-5 text-[#00cbd6]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94-3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />
    </svg>
  ),
  Currency: () => (
    <svg className="w-5 h-5 text-[#00cbd6]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
  ),
  Graduate: () => (
    <svg className="w-5 h-5 text-[#00cbd6]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.57 50.57 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7 0v3.675c0 2.89 1.783 5.488 4.417 6.467" />
    </svg>
  )
}

export default function InternshipPage() {
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    role: '',
    college: '',
    gradYear: '',
    degree: '',
    skills: '',
    linkedin: '',
    github: '',
    portfolio: '',
    city: '',
    availableFrom: '',
    duration: '',
    fullTime: 'Yes',
    whyJoin: '',
    agree: false
  })
  
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  // Scroll to top when transitioning modes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [showForm, submitted])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.agree) {
      alert("Please agree to the Privacy Policy to proceed.")
      return
    }
    
    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitted(true)
    }, 1500)
  }

  const roles = [
    { title: 'Frontend Developer', tags: ['React', 'Next.js', 'Framer Motion'] },
    { title: 'UI/UX Design Intern', tags: ['Figma', 'Prototyping', 'Design Systems'] },
    { title: 'Backend / DevOps Intern', tags: ['Node.js', 'FastAPI', 'AWS / Docker'] },
  ]

  const features = [
    { icon: <Icons.Award />, title: 'Real-World Experience', desc: 'Work on production-grade systems alongside senior developers.' },
    { icon: <Icons.People />, title: '1-on-1 Mentorship', desc: 'Get personal guidance, code reviews, and career coaching.' },
    { icon: <Icons.Currency />, title: 'Paid Internship', desc: 'Receive a competitive monthly stipend plus project-based incentives.' },
    { icon: <Icons.Graduate />, title: 'PPO Opportunities', desc: 'Outstanding interns receive direct pre-placement job offers.' },
  ]

  return (
    <section className="relative min-h-screen bg-[#0B1120] text-white pt-32 pb-24 px-4 sm:px-6 md:px-8 overflow-hidden font-sans">
      {/* Ambient background glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#00cbd6]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[600px] h-[600px] bg-[#ab47bc]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-[1180px] mx-auto relative z-10">
        <AnimatePresence mode="wait">
          {!showForm ? (
            /* Mode 1: Roles & Benefits Overview Page */
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col items-center"
            >
              {/* Pill badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#00cbd6]/20 bg-[#00cbd6]/5 text-xs font-semibold text-[#00cbd6] uppercase tracking-wider mb-6 cursor-default">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00cbd6] animate-pulse" />
                Kickstart Your Career
              </div>

              {/* Title & Subtitle */}
              <h1 
                className="text-[clamp(2.2rem,5vw,3.6rem)] font-extrabold text-center tracking-tight leading-[1.1] mb-6 text-transparent bg-clip-text bg-gradient-to-b from-white to-white/70"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                Join the Innovation
              </h1>
              <p className="text-[clamp(14px,1.6vw,17px)] text-white/50 font-light text-center max-w-[620px] mx-auto leading-relaxed mb-16">
                Launch your career with our hands-on mentorship program. We work on real-world projects that impact millions.
              </p>

              {/* Available Roles Grid */}
              <div className="w-full mb-20">
                <h4 className="text-[11px] tracking-[3px] uppercase text-white/40 text-center mb-8 font-semibold">Available Roles</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[900px] mx-auto">
                  {roles.map((r, i) => (
                    <motion.div
                      key={r.title}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: i * 0.1 }}
                      className="glass rounded-2xl p-6 text-center border border-white/5 flex flex-col justify-between items-center transition-all duration-300 hover:border-[#00cbd6]/30 hover:shadow-[0_0_30px_rgba(0,203,214,0.05)] hover:scale-[1.02]"
                      style={{ background: 'rgba(255,255,255,0.01)' }}
                    >
                      <h5 className="text-white font-sans text-[1.05rem] font-bold tracking-tight mb-4">{r.title}</h5>
                      <div className="flex flex-wrap justify-center gap-1.5">
                        {r.tags.map(t => (
                          <span key={t} className="text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#00cbd6]/10 border border-[#00cbd6]/20 text-[#00cbd6]">{t}</span>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Internship Benefits Grid */}
              <div className="w-full mb-16">
                <h4 className="text-[11px] tracking-[3px] uppercase text-white/40 text-center mb-8 font-semibold">Internship Benefits</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {features.map((f, i) => (
                    <motion.div
                      key={f.title}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: i * 0.1 }}
                      className="glass rounded-2xl p-8 border border-white/5 flex flex-col justify-start transition-all duration-300 hover:border-[#00cbd6]/30 hover:shadow-[0_0_30px_rgba(0,203,214,0.05)] hover:scale-[1.02]"
                      style={{ background: 'rgba(255,255,255,0.01)' }}
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#00cbd6]/10 flex items-center justify-center mb-6">
                        {f.icon}
                      </div>
                      <h5 className="text-white font-sans text-[1.1rem] font-bold tracking-tight mb-2.5">{f.title}</h5>
                      <p className="text-[12px] leading-relaxed text-white/50 font-light">{f.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* APPLY FOR INTERNSHIP Center Button */}
              <div className="mt-12 text-center">
                <button
                  onClick={() => setShowForm(true)}
                  className="px-10 py-4 rounded-full text-xs font-bold tracking-[2px] uppercase text-white bg-gradient-to-r from-[#00cbd6] to-[#7c4dff] hover:shadow-[0_0_30px_rgba(0,203,214,0.3)] transition-all duration-300 hover:scale-[1.03]"
                  style={{ boxShadow: '0 4px 20px rgba(0, 203, 214, 0.25)' }}
                >
                  APPLY FOR INTERNSHIP
                </button>
              </div>
            </motion.div>
          ) : (
            /* Mode 2: Premium Dark Application Form Page */
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="max-w-[850px] mx-auto"
            >
              {/* Back to overview button */}
              <button 
                onClick={() => {
                  setShowForm(false)
                  setSubmitted(false)
                }}
                className="inline-flex items-center gap-2 text-white/50 hover:text-white transition-colors text-xs font-semibold uppercase tracking-wider mb-8"
              >
                <Icons.ArrowLeft />
                Back to Roles
              </button>

              <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#00cbd6]/20 bg-[#00cbd6]/5 text-xs font-semibold text-[#00cbd6] uppercase tracking-wider mb-6 cursor-default">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00cbd6] animate-pulse" />
                  Internship Application
                </div>
                <h1 
                  className="text-[clamp(1.8rem,4vw,2.6rem)] font-extrabold tracking-tight leading-[1.1] mb-4 text-transparent bg-clip-text bg-gradient-to-b from-white to-white/70"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  Join the Dreamonix Internship Program
                </h1>
                <p className="text-[13px] text-white/50 font-light max-w-[540px] mx-auto leading-relaxed">
                  Take the first step towards an amazing learning experience and grow with our team.
                </p>
              </div>

              {!submitted ? (
                <div
                  className="glass p-6 sm:p-10 md:p-12 rounded-[16px] border border-white/5 shadow-2xl relative"
                  style={{ background: 'rgba(11, 17, 32, 0.7)', backdropFilter: 'blur(20px)' }}
                >
                  <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    
                    {/* Two-Column Responsive Layout */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      
                      {/* Full Name */}
                      <div className="flex flex-col gap-2">
                        <label className="text-[11px] font-semibold tracking-wider text-white/60 uppercase">Full Name</label>
                        <div className="relative flex items-center group">
                          <div className="absolute left-4 pointer-events-none group-focus-within:text-[#00cbd6] transition-colors">
                            <Icons.User />
                          </div>
                          <input 
                            type="text" 
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleChange}
                            required
                            placeholder="John Doe"
                            className="w-full pl-12 pr-4 py-3.5 bg-white/[0.02] border border-white/10 rounded-[12px] text-[13px] text-white placeholder-white/20 outline-none transition-all duration-300 hover:border-white/20 focus:border-[#00cbd6] focus:bg-white/[0.04]"
                            style={{ boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.02)' }}
                          />
                        </div>
                      </div>

                      {/* Email Address */}
                      <div className="flex flex-col gap-2">
                        <label className="text-[11px] font-semibold tracking-wider text-white/60 uppercase">Email Address</label>
                        <div className="relative flex items-center group">
                          <div className="absolute left-4 pointer-events-none group-focus-within:text-[#00cbd6] transition-colors">
                            <Icons.Mail />
                          </div>
                          <input 
                            type="email" 
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            placeholder="john@example.com"
                            className="w-full pl-12 pr-4 py-3.5 bg-white/[0.02] border border-white/10 rounded-[12px] text-[13px] text-white placeholder-white/20 outline-none transition-all duration-300 hover:border-white/20 focus:border-[#00cbd6] focus:bg-white/[0.04]"
                            style={{ boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.02)' }}
                          />
                        </div>
                      </div>

                      {/* Mobile Number */}
                      <div className="flex flex-col gap-2">
                        <label className="text-[11px] font-semibold tracking-wider text-white/60 uppercase">Mobile Number</label>
                        <div className="relative flex items-center group">
                          <div className="absolute left-4 pointer-events-none group-focus-within:text-[#00cbd6] transition-colors">
                            <Icons.Phone />
                          </div>
                          <input 
                            type="tel" 
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                            placeholder="+91 98765 43210"
                            className="w-full pl-12 pr-4 py-3.5 bg-white/[0.02] border border-white/10 rounded-[12px] text-[13px] text-white placeholder-white/20 outline-none transition-all duration-300 hover:border-white/20 focus:border-[#00cbd6] focus:bg-white/[0.04]"
                            style={{ boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.02)' }}
                          />
                        </div>
                      </div>

                      {/* Internship Role (Dropdown) */}
                      <div className="flex flex-col gap-2">
                        <label className="text-[11px] font-semibold tracking-wider text-white/60 uppercase">Internship Role</label>
                        <div className="relative flex items-center group">
                          <div className="absolute left-4 pointer-events-none group-focus-within:text-[#00cbd6] transition-colors">
                            <Icons.Briefcase />
                          </div>
                          <select 
                            name="role"
                            value={formData.role}
                            onChange={handleChange}
                            required
                            className="w-full pl-12 pr-10 py-3.5 bg-white/[0.02] border border-white/10 rounded-[12px] text-[13px] text-white outline-none cursor-pointer appearance-none transition-all duration-300 hover:border-white/20 focus:border-[#00cbd6] focus:bg-white/[0.04]"
                            style={{ boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.02)' }}
                          >
                            <option value="" disabled className="bg-[#0B1120] text-white/40">Select a role...</option>
                            <option value="Frontend Development" className="bg-[#0B1120] text-white">Frontend Web Development</option>
                            <option value="Backend Development" className="bg-[#0B1120] text-white">Backend Web Development</option>
                            <option value="Full-Stack Development" className="bg-[#0B1120] text-white">Full-Stack Web Development</option>
                            <option value="UI/UX Product Design" className="bg-[#0B1120] text-white">UI/UX Product Design</option>
                            <option value="Mobile App Development" className="bg-[#0B1120] text-white">Mobile App Development</option>
                            <option value="Cloud & DevOps Engineering" className="bg-[#0B1120] text-white">Cloud & DevOps Engineering</option>
                            <option value="AI Integrations" className="bg-[#0B1120] text-white">AI / Machine Learning Integrations</option>
                          </select>
                          <div className="absolute right-4 pointer-events-none text-white/30">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                              <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                            </svg>
                          </div>
                        </div>
                      </div>

                      {/* College / University */}
                      <div className="flex flex-col gap-2">
                        <label className="text-[11px] font-semibold tracking-wider text-white/60 uppercase">College / University</label>
                        <div className="relative flex items-center group">
                          <div className="absolute left-4 pointer-events-none group-focus-within:text-[#00cbd6] transition-colors">
                            <Icons.Academic />
                          </div>
                          <input 
                            type="text" 
                            name="college"
                            value={formData.college}
                            onChange={handleChange}
                            required
                            placeholder="Harvard University / IIT"
                            className="w-full pl-12 pr-4 py-3.5 bg-white/[0.02] border border-white/10 rounded-[12px] text-[13px] text-white placeholder-white/20 outline-none transition-all duration-300 hover:border-white/20 focus:border-[#00cbd6] focus:bg-white/[0.04]"
                            style={{ boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.02)' }}
                          />
                        </div>
                      </div>

                      {/* Expected Graduation Year */}
                      <div className="flex flex-col gap-2">
                        <label className="text-[11px] font-semibold tracking-wider text-white/60 uppercase">Expected Graduation Year</label>
                        <div className="relative flex items-center group">
                          <div className="absolute left-4 pointer-events-none group-focus-within:text-[#00cbd6] transition-colors">
                            <Icons.Calendar />
                          </div>
                          <input 
                            type="number" 
                            name="gradYear"
                            value={formData.gradYear}
                            onChange={handleChange}
                            required
                            min="2024"
                            max="2035"
                            placeholder="2027"
                            className="w-full pl-12 pr-4 py-3.5 bg-white/[0.02] border border-white/10 rounded-[12px] text-[13px] text-white placeholder-white/20 outline-none transition-all duration-300 hover:border-white/20 focus:border-[#00cbd6] focus:bg-white/[0.04]"
                            style={{ boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.02)' }}
                          />
                        </div>
                      </div>

                      {/* Degree / Branch */}
                      <div className="flex flex-col gap-2">
                        <label className="text-[11px] font-semibold tracking-wider text-white/60 uppercase">Degree / Branch</label>
                        <div className="relative flex items-center group">
                          <div className="absolute left-4 pointer-events-none group-focus-within:text-[#00cbd6] transition-colors">
                            <Icons.Academic />
                          </div>
                          <input 
                            type="text" 
                            name="degree"
                            value={formData.degree}
                            onChange={handleChange}
                            required
                            placeholder="B.Tech Computer Science / B.Des"
                            className="w-full pl-12 pr-4 py-3.5 bg-white/[0.02] border border-white/10 rounded-[12px] text-[13px] text-white placeholder-white/20 outline-none transition-all duration-300 hover:border-white/20 focus:border-[#00cbd6] focus:bg-white/[0.04]"
                            style={{ boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.02)' }}
                          />
                        </div>
                      </div>

                      {/* Skills (comma separated) */}
                      <div className="flex flex-col gap-2">
                        <label className="text-[11px] font-semibold tracking-wider text-white/60 uppercase">Skills (comma separated)</label>
                        <div className="relative flex items-center group">
                          <div className="absolute left-4 pointer-events-none group-focus-within:text-[#00cbd6] transition-colors">
                            <Icons.Code />
                          </div>
                          <input 
                            type="text" 
                            name="skills"
                            value={formData.skills}
                            onChange={handleChange}
                            required
                            placeholder="React, Figma, Git, Javascript"
                            className="w-full pl-12 pr-4 py-3.5 bg-white/[0.02] border border-white/10 rounded-[12px] text-[13px] text-white placeholder-white/20 outline-none transition-all duration-300 hover:border-white/20 focus:border-[#00cbd6] focus:bg-white/[0.04]"
                            style={{ boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.02)' }}
                          />
                        </div>
                      </div>

                      {/* LinkedIn Profile */}
                      <div className="flex flex-col gap-2">
                        <label className="text-[11px] font-semibold tracking-wider text-white/60 uppercase">LinkedIn Profile</label>
                        <div className="relative flex items-center group">
                          <div className="absolute left-4 pointer-events-none group-focus-within:text-[#00cbd6] transition-colors">
                            <Icons.LinkedIn />
                          </div>
                          <input 
                            type="url" 
                            name="linkedin"
                            value={formData.linkedin}
                            onChange={handleChange}
                            required
                            placeholder="https://linkedin.com/in/username"
                            className="w-full pl-12 pr-4 py-3.5 bg-white/[0.02] border border-white/10 rounded-[12px] text-[13px] text-white placeholder-white/20 outline-none transition-all duration-300 hover:border-white/20 focus:border-[#00cbd6] focus:bg-white/[0.04]"
                            style={{ boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.02)' }}
                          />
                        </div>
                      </div>

                      {/* GitHub Profile */}
                      <div className="flex flex-col gap-2">
                        <label className="text-[11px] font-semibold tracking-wider text-white/60 uppercase">GitHub Profile</label>
                        <div className="relative flex items-center group">
                          <div className="absolute left-4 pointer-events-none group-focus-within:text-[#00cbd6] transition-colors">
                            <Icons.GitHub />
                          </div>
                          <input 
                            type="url" 
                            name="github"
                            value={formData.github}
                            onChange={handleChange}
                            required
                            placeholder="https://github.com/username"
                            className="w-full pl-12 pr-4 py-3.5 bg-white/[0.02] border border-white/10 rounded-[12px] text-[13px] text-white placeholder-white/20 outline-none transition-all duration-300 hover:border-white/20 focus:border-[#00cbd6] focus:bg-white/[0.04]"
                            style={{ boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.02)' }}
                          />
                        </div>
                      </div>

                      {/* Portfolio Website (Optional) */}
                      <div className="flex flex-col gap-2">
                        <label className="text-[11px] font-semibold tracking-wider text-white/60 uppercase">Portfolio Website <span className="text-[9px] text-white/30">(Optional)</span></label>
                        <div className="relative flex items-center group">
                          <div className="absolute left-4 pointer-events-none group-focus-within:text-[#00cbd6] transition-colors">
                            <Icons.Globe />
                          </div>
                          <input 
                            type="url" 
                            name="portfolio"
                            value={formData.portfolio}
                            onChange={handleChange}
                            placeholder="https://myportfolio.com"
                            className="w-full pl-12 pr-4 py-3.5 bg-white/[0.02] border border-white/10 rounded-[12px] text-[13px] text-white placeholder-white/20 outline-none transition-all duration-300 hover:border-white/20 focus:border-[#00cbd6] focus:bg-white/[0.04]"
                            style={{ boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.02)' }}
                          />
                        </div>
                      </div>

                      {/* Current City */}
                      <div className="flex flex-col gap-2">
                        <label className="text-[11px] font-semibold tracking-wider text-white/60 uppercase">Current City</label>
                        <div className="relative flex items-center group">
                          <div className="absolute left-4 pointer-events-none group-focus-within:text-[#00cbd6] transition-colors">
                            <Icons.MapPin />
                          </div>
                          <input 
                            type="text" 
                            name="city"
                            value={formData.city}
                            onChange={handleChange}
                            required
                            placeholder="Bhubaneswar, India"
                            className="w-full pl-12 pr-4 py-3.5 bg-white/[0.02] border border-white/10 rounded-[12px] text-[13px] text-white placeholder-white/20 outline-none transition-all duration-300 hover:border-white/20 focus:border-[#00cbd6] focus:bg-white/[0.04]"
                            style={{ boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.02)' }}
                          />
                        </div>
                      </div>

                      {/* Available From (Date Picker) */}
                      <div className="flex flex-col gap-2">
                        <label className="text-[11px] font-semibold tracking-wider text-white/60 uppercase">Available From</label>
                        <div className="relative flex items-center group">
                          <div className="absolute left-4 pointer-events-none group-focus-within:text-[#00cbd6] transition-colors">
                            <Icons.Calendar />
                          </div>
                          <input 
                            type="date" 
                            name="availableFrom"
                            value={formData.availableFrom}
                            onChange={handleChange}
                            required
                            className="w-full pl-12 pr-4 py-3.5 bg-white/[0.02] border border-white/10 rounded-[12px] text-[13px] text-white outline-none transition-all duration-300 hover:border-white/20 focus:border-[#00cbd6] focus:bg-white/[0.04]"
                            style={{ colorScheme: 'dark', boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.02)' }}
                          />
                        </div>
                      </div>

                      {/* Internship Duration (Dropdown) */}
                      <div className="flex flex-col gap-2">
                        <label className="text-[11px] font-semibold tracking-wider text-white/60 uppercase">Internship Duration</label>
                        <div className="relative flex items-center group">
                          <div className="absolute left-4 pointer-events-none group-focus-within:text-[#00cbd6] transition-colors">
                            <Icons.Clock />
                          </div>
                          <select 
                            name="duration"
                            value={formData.duration}
                            onChange={handleChange}
                            required
                            className="w-full pl-12 pr-10 py-3.5 bg-white/[0.02] border border-white/10 rounded-[12px] text-[13px] text-white outline-none cursor-pointer appearance-none transition-all duration-300 hover:border-white/20 focus:border-[#00cbd6] focus:bg-white/[0.04]"
                            style={{ boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.02)' }}
                          >
                            <option value="" disabled className="bg-[#0B1120] text-white/40">Select duration...</option>
                            <option value="2 Months" className="bg-[#0B1120] text-white">2 Months</option>
                            <option value="3 Months" className="bg-[#0B1120] text-white">3 Months</option>
                            <option value="6 Months" className="bg-[#0B1120] text-white">6 Months</option>
                          </select>
                          <div className="absolute right-4 pointer-events-none text-white/30">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                              <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Are you available full-time? (Radio Buttons) */}
                    <div className="flex flex-col gap-3 p-4 bg-white/[0.01] border border-white/5 rounded-[12px]">
                      <label className="text-[11px] font-semibold tracking-wider text-white/60 uppercase">Are you available full-time?</label>
                      <div className="flex items-center gap-6">
                        <label className="flex items-center gap-2.5 cursor-pointer text-[13px]">
                          <input 
                            type="radio" 
                            name="fullTime"
                            value="Yes"
                            checked={formData.fullTime === 'Yes'}
                            onChange={handleChange}
                            className="w-4 h-4 accent-[#00cbd6] bg-transparent border-white/20 outline-none"
                          />
                          <span>Yes, I can work full-time</span>
                        </label>
                        <label className="flex items-center gap-2.5 cursor-pointer text-[13px]">
                          <input 
                            type="radio" 
                            name="fullTime"
                            value="No"
                            checked={formData.fullTime === 'No'}
                            onChange={handleChange}
                            className="w-4 h-4 accent-[#00cbd6] bg-transparent border-white/20 outline-none"
                          />
                          <span>No, I am only available part-time</span>
                        </label>
                      </div>
                    </div>

                    {/* Why do you want to join Dreamonix? (Textarea) */}
                    <div className="flex flex-col gap-2">
                      <label className="text-[11px] font-semibold tracking-wider text-white/60 uppercase">Why do you want to join Dreamonix?</label>
                      <textarea 
                        name="whyJoin"
                        value={formData.whyJoin}
                        onChange={handleChange}
                        required
                        rows={5}
                        placeholder="Tell us about your passions, what you wish to learn, and how your skills fit this internship role..."
                        className="w-full px-4 py-3.5 bg-white/[0.02] border border-white/10 rounded-[12px] text-[13px] text-white placeholder-white/20 outline-none transition-all duration-300 hover:border-white/20 focus:border-[#00cbd6] focus:bg-white/[0.04] resize-y"
                        style={{ minHeight: 120, boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.02)' }}
                      />
                    </div>

                    {/* Subtle Privacy Shield Info Card */}
                    <div className="flex gap-4 p-4 rounded-[12px] border border-[#00cbd6]/10 bg-[#00cbd6]/[0.02]">
                      <div className="flex-shrink-0 mt-0.5">
                        <Icons.ShieldCheck />
                      </div>
                      <p className="text-[12px] text-white/50 leading-relaxed">
                        Your information will only be used for recruitment purposes. We respect your privacy and do not share your data.
                      </p>
                    </div>

                    {/* Consent Checkbox */}
                    <label className="flex items-start gap-3 cursor-pointer select-none">
                      <input 
                        type="checkbox" 
                        name="agree"
                        checked={formData.agree}
                        onChange={handleChange}
                        required
                        className="w-4.5 h-4.5 rounded border-white/10 text-[#00cbd6] accent-[#00cbd6] focus:ring-0 cursor-pointer mt-0.5"
                      />
                      <span className="text-[12px] text-white/50 leading-normal hover:text-white/70 transition-colors">
                        I agree to the Privacy Policy and allow Dreamonix to use my information for recruitment purposes.
                      </span>
                    </label>

                    {/* Submit Gradient Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-2 text-[12px] font-bold tracking-[2px] uppercase py-4 rounded-[12px] text-white cursor-pointer relative overflow-hidden transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed group"
                      style={{ 
                        background: 'linear-gradient(135deg, #00cbd6, #7c4dff)', 
                        boxShadow: '0 4px 20px rgba(124, 77, 255, 0.35)'
                      }}
                    >
                      <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      {isSubmitting ? (
                        <div className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                      ) : (
                        <>
                          <span>Apply Now</span>
                          <Icons.PaperAirplane />
                        </>
                      )}
                    </button>

                  </form>
                </div>
              ) : (
                /* Success screen state */
                <div
                  className="glass p-10 sm:p-16 rounded-[16px] border border-white/10 shadow-2xl text-center relative"
                  style={{ background: 'rgba(11, 17, 32, 0.8)', backdropFilter: 'blur(20px)' }}
                >
                  <div className="w-20 h-20 mx-auto rounded-full bg-[#00cbd6]/10 border border-[#00cbd6]/30 flex items-center justify-center mb-8 relative">
                    <div className="absolute inset-0 rounded-full bg-[#00cbd6]/5 animate-ping opacity-75" />
                    <svg className="w-10 h-10 text-[#00cbd6]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                    </svg>
                  </div>
                  
                  <h3 className="font-sans text-[1.6rem] font-bold text-white mb-3">Application Submitted Successfully!</h3>
                  <p className="text-[14px] text-white/50 font-light max-w-[480px] mx-auto leading-relaxed mb-8">
                    Thank you for applying to Dreamonix, <strong>{formData.fullName}</strong>. Our hiring team will review your application and reach out to you via email or phone soon.
                  </p>
                  
                  <button
                    onClick={() => {
                      setSubmitted(false)
                      setFormData({
                        fullName: '',
                        email: '',
                        phone: '',
                        role: '',
                        college: '',
                        gradYear: '',
                        degree: '',
                        skills: '',
                        linkedin: '',
                        github: '',
                        portfolio: '',
                        city: '',
                        availableFrom: '',
                        duration: '',
                        fullTime: 'Yes',
                        whyJoin: '',
                        agree: false
                      })
                    }}
                    className="px-6 py-3 rounded-[10px] text-xs font-semibold uppercase tracking-wider text-white/80 border border-white/10 hover:border-white/20 hover:text-white transition-all bg-white/[0.02]"
                  >
                    Submit another application
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
