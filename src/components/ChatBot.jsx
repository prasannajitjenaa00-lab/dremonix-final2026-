import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const KNOWLEDGE_BASE = [
  {
    keywords: ['hello', 'hi', 'hey', 'greetings', 'who are you', 'what is this', 'about'],
    response: "Hello! I'm the Dreamonix Assistant. I can help answer questions about our digital services, pricing plans, team, portfolio projects, dev process, and how to start a project with us. What would you like to know?"
  },
  {
    keywords: ['ceo', 'founder', 'debasis', 'debasish', 'parida', 'owner', 'boss', 'who runs'],
    response: "Dreamonix Solution is founded and run by Debasish Parida (Founder & CEO). He has over 10 years of experience crafting premium digital products and leading design-driven engineering teams."
  },
  {
    keywords: ['service', 'services', 'what do you do', 'what we do', 'offer', 'capabilities'],
    response: "We offer a wide range of digital services including: Web Development (React, Next.js), Mobile App Development (React Native, Flutter), Custom Software Solutions, UI/UX Design (Figma, Framer), Cloud & DevOps (AWS, Docker, Kubernetes), AI Integration, and VR Video Production."
  },
  {
    keywords: ['web', 'website', 'frontend', 'backend', 'full stack', 'nextjs', 'react'],
    response: "We build high-performance, visually stunning websites and web applications using modern frameworks like React, Next.js, and Vue.js. All our websites are optimized for speed, SEO, and responsiveness."
  },
  {
    keywords: ['mobile', 'app', 'apps', 'ios', 'android', 'react native', 'flutter'],
    response: "We build cross-platform mobile apps for iOS and Android with native performance and premium UI experiences, utilizing technologies like React Native and Flutter."
  },
  {
    keywords: ['vr', 'virtual reality', 'videos', '360', 'webxr', 'threejs'],
    response: "We produce immersive 360-degree VR videos and interactive WebXR spatial environments. We create virtual tours, interactive simulations, and marketing campaigns using Unity, Three.js, and A-Frame."
  },
  {
    keywords: ['hrms', 'hr', 'human resource', 'payroll'],
    response: "Our HRMS Application is an enterprise solution designed to streamline employee onboarding, attendance, leave management, automated payroll generation, and performance evaluations."
  },
  {
    keywords: ['crm', 'customer relationship', 'pipeline', 'salesforce'],
    response: "Our intelligent CRM Software offers AI-driven lead scoring, visual pipeline management, automated follow-ups, and integrations with email and marketing tools."
  },
  {
    keywords: ['marketing', 'seo', 'sem', 'ads', 'growth', 'analytics'],
    response: "Our Digital Marketing services drive growth through data-driven campaigns, SEO optimization, search engine marketing, social media marketing, and conversion rate optimization (CRO)."
  },
  {
    keywords: ['custom', 'customize', 'bespoke', 'tailored'],
    response: "Our Custom Development services engineer bespoke software applications tailored to fit your unique business requirements, including custom databases, API integrations, and fluid user interfaces."
  },
  {
    keywords: ['price', 'pricing', 'cost', 'charge', 'rate', 'plans', 'subscription', 'package', 'starter', 'growth', 'enterprise'],
    response: "We offer three core maintenance and update plans:\n1. Starter: ₹4,999/mo (Up to 5h work, bug fixes, updates, monthly reports)\n2. Growth: ₹12,999/mo (Up to 15h work, new features, priority support, SEO health checks)\n3. Enterprise: ₹29,999/mo (Unlimited work, full feature dev, daily audits, 24/7 priority support)."
  },
  {
    keywords: ['contact', 'hire', 'email', 'phone', 'mobile no', 'get in touch', 'talk', 'call', 'write to', 'location', 'address', 'office', 'where are you', 'hours', 'working hours', 'schedule'],
    response: "Here are our contact and location details:\n📧 Email: dreamonixsolution@gmail.com\n📞 Phone: +91 76818 21377\n📍 Location: Bhubaneswar, Odisha, India\n🕐 Hours: Mon – Sat: 9 AM – 7 PM IST\nYou can also click 'Start Project' to inquire directly!"
  },
  {
    keywords: ['intern', 'internship', 'career', 'job', 'apply', 'work here', 'hiring'],
    response: "Yes, we offer internships! We are currently looking for interns in roles like Frontend Developer, Backend Developer, UI/UX Designer, and Growth Marketer. You can apply on our Internship page under '/internship'."
  },
  {
    keywords: ['team', 'members', 'who works', 'employees', 'people', 'staff', 'nisha', 'aditya', 'rahul', 'kavita'],
    response: "Our core team members are:\n- Debasish Parida (Founder & CEO)\n- D. Sidhartha Reddy (Digital Marketing Expert)\n- Mohammed Khan (Full Stack Lead)\n- Divya Menon (Developer)\n- Sneha Thomas (Cloud Architect)\n- Rohit Verma (AI/ML Engineer)\n- Nisha Bhat (Project Manager)\n- Rahul Mehta (CFO)\n- Kavita Sen (Growth Marketing Lead)"
  },
  {
    keywords: ['developer', 'developers', 'devloper', 'devlopers', 'engineer', 'engineers', 'programmer', 'coder', 'who built', 'who coded', 'who developed', 'who created', 'creator', 'creators'],
    response: "Our engineering and development team is led by Mohammed Khan (Full Stack Lead), alongside Divya Menon (Developer), Sneha Thomas (Cloud Architect), Rohit Verma (AI/ML Engineer), and Tanmay Roy (Frontend Intern)."
  },
  {
    keywords: ['marketing head', 'head of marketing', 'marketing lead', 'marketing expert', 'growth marketing', 'sidhartha', 'reddy', 'kavita', 'sen'],
    response: "Our marketing department is headed by D. Sidhartha Reddy (Digital Marketing Expert) and Kavita Sen (Growth Marketing Lead), who specialize in brand development and digital acquisition strategy."
  },
  {
    keywords: ['award', 'awards', 'recognition', 'won', 'accolades'],
    response: "We have won several accolades:\n- 2026: Web Excellence Award (Best Agency Design)\n- 2025: Top App Developers (Clutch Global Awards)\n- 2024: Most Innovative UI (CSS Design Awards)"
  },
  {
    keywords: ['process', 'how you work', 'steps', 'timeline', 'methodology', 'discovery', 'design', 'engineering', 'launch'],
    response: "Our proven methodology includes:\n1. Discovery & Strategy: workshops, roadmapping, success KPIs.\n2. High-Fidelity Design: wireframes, sleek layouts, design systems.\n3. Agile Engineering: modern frameworks, daily CI/CD, robust security.\n4. Launch & Growth: QA testing, SEO optimization, and ongoing maintenance support."
  },
  {
    keywords: ['tech stack', 'technologies', 'tools', 'database', 'languages', 'backend', 'cloud', 'devops'],
    response: "Our tech stack includes:\n- Frontend: React.js, Next.js, TailwindCSS, Framer Motion\n- Backend/DB: Node.js, FastAPI, PostgreSQL, Redis\n- DevOps/Cloud: AWS, Docker, Vercel, Netlify, GitHub CI/CD"
  },
  {
    keywords: ['values', 'philosophy', 'principles', 'mission', 'vision', 'choose us'],
    response: "Our guiding principles are:\n1. Innovation First: embracing emerging technologies.\n2. Client-Centric: your success is ours.\n3. Quality Obsessed: every pixel and line of code crafted with precision.\n4. Absolute Transparency: open feedback on all staging links."
  },
  {
    keywords: ['founded', 'started', 'history', 'story', 'journey', 'established', 'when did you start'],
    response: "Founded in 2019, Dreamonix began as a tight-knit collective of developers and UI strategists. Today, we are a world-class studio shipping software for startups and global brands alike."
  },
  {
    keywords: ['how long', 'duration', 'weeks', 'milestone', 'payment structure', 'embed', 'existing team'],
    response: "Frequently Asked Questions:\n- Project Timeline: Custom projects take 6 to 12 weeks.\n- Team Integration: We can embed within your existing dev/design team to accelerate features.\n- Payments: Milestone-based billing split into Discovery, Design, Dev, and Launch."
  }
]

const SUGGESTIONS = [
  "What services do you offer?",
  "Who is the CEO?",
  "Tell me about VR Videos",
  "What are the pricing plans?",
  "How can I contact you?"
]

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { sender: 'bot', text: "Hi! I'm the Dreamonix Assistant. Ask me anything about our services, pricing plans, team, or projects!" }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  const findAnswer = (query) => {
    const normalizedQuery = query.toLowerCase().replace(/[^\w\s]/g, '')
    
    // Find matching entry
    for (const entry of KNOWLEDGE_BASE) {
      for (const keyword of entry.keywords) {
        if (normalizedQuery.includes(keyword)) {
          return entry.response
        }
      }
    }

    // Default response if no match
    return "I'm specialized in answering questions about Dreamonix Solution and our digital services. Could you please ask about our services, projects, pricing, team, or how to contact us?"
  }

  const handleSend = (text) => {
    if (!text.trim()) return

    // Add user message
    setMessages(prev => [...prev, { sender: 'user', text }])
    setInput('')
    setIsTyping(true)

    // Simulate small bot typing delay
    setTimeout(() => {
      const reply = findAnswer(text)
      setMessages(prev => [...prev, { sender: 'bot', text: reply }])
      setIsTyping(false)
    }, 800)
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
      {/* Chat window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="w-[340px] sm:w-[380px] h-[500px] rounded-2xl overflow-hidden flex flex-col shadow-[0_0_30px_rgba(0,203,214,0.2)] border border-cyan-500/25 bg-[#020c20]/95 backdrop-blur-xl mb-4 crt-glow relative"
          >
            {/* Scanline overlay */}
            <div className="scanlines" />

            {/* Header */}
            <div className="p-4 flex items-center justify-between border-b border-cyan-500/10 relative z-10" style={{ background: 'linear-gradient(135deg, rgba(2,12,32,0.95), rgba(13,37,70,0.95))' }}>
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl overflow-hidden flex items-center justify-center bg-cyan-500/10 border border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.25)] relative">
                  <img src="/logo.png" alt="Logo" className="w-8 h-8 object-contain" />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border border-[#020c20] pulse" />
                </div>
                <div>
                  <h4 className="text-white text-xs font-semibold tracking-wider font-mono flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-ping" />
                    DREAMBOT // RX-80
                  </h4>
                  <div className="flex gap-1.5 text-[8px] text-cyan-400/50 font-mono tracking-wider">
                    <span>SYS_ONLINE</span>
                    <span>•</span>
                    <span>CORE_V2.4</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white/60 hover:text-cyan-400 cursor-pointer transition-colors p-1 font-mono text-sm"
              >
                [✕]
              </button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3 scrollbar-thin scrollbar-thumb-cyan-500/10 relative z-10">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] text-[11px] p-3 rounded-xl leading-relaxed whitespace-pre-line font-mono relative overflow-hidden group ${
                      msg.sender === 'user'
                        ? 'bg-gradient-to-r from-cyan-950/85 to-[#0288d1]/30 border border-cyan-500/30 text-cyan-200 rounded-tr-sm shadow-[0_0_10px_rgba(6,182,212,0.1)]'
                        : 'bg-[#031330]/90 border border-blue-900/40 text-blue-100 rounded-tl-sm shadow-[0_0_10px_rgba(2,136,209,0.05)]'
                    }`}
                  >
                    {/* Cybernetic corners */}
                    <div className="absolute top-0 left-0 w-1 h-1 border-t border-l border-cyan-400/30" />
                    <div className="absolute bottom-0 right-0 w-1 h-1 border-b border-r border-cyan-400/30" />
                    
                    <div className="text-[7px] opacity-45 font-mono mb-1 select-none tracking-wider">
                      {msg.sender === 'user' ? 'USR_REQUEST://' : 'SYS_RESPONSE://'}
                    </div>
                    {msg.text}
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-cyan-950/30 border border-cyan-500/20 px-3 py-2.5 rounded-xl rounded-tl-sm text-cyan-400 font-mono text-[9px] tracking-wide flex items-center gap-1.5 shadow-[0_0_8px_rgba(6,182,212,0.08)]">
                    <span className="animate-pulse">SYS:</span> ANALYZING WEBSITE CORE DB
                    <span className="w-1.5 h-3 bg-cyan-400 animate-blink" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggestions Chips */}
            <div className="p-3 border-t border-white/5 flex gap-1.5 overflow-x-auto whitespace-nowrap scrollbar-none relative z-10">
              {SUGGESTIONS.map(s => (
                <button
                  key={s}
                  onClick={() => handleSend(s)}
                  className="text-[9px] font-mono tracking-wider text-cyan-400/80 hover:text-cyan-200 bg-cyan-950/20 hover:bg-cyan-950/40 border border-cyan-500/20 rounded-lg px-2.5 py-1.5 transition-colors cursor-pointer"
                >
                  &gt; {s}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault()
                handleSend(input)
              }}
              className="p-3 border-t border-cyan-500/10 flex gap-2 relative z-10"
            >
              <div className="flex-1 relative flex items-center">
                <span className="absolute left-3 text-[10px] text-cyan-500/60 font-mono select-none">&gt;</span>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask me about Dreamonix..."
                  className="w-full bg-cyan-950/20 border border-cyan-500/20 focus:border-cyan-400 focus:shadow-[0_0_10px_rgba(6,182,212,0.15)] rounded-xl pl-6 pr-4 py-2.5 text-xs text-cyan-200 placeholder-cyan-500/30 font-mono outline-none transition-all"
                />
              </div>
              <button
                type="submit"
                className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:brightness-110 active:scale-95 text-white w-9 h-9 rounded-xl flex items-center justify-center cursor-pointer transition-all border-none font-mono text-sm shadow-[0_0_10px_rgba(6,182,212,0.2)]"
              >
                //
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bubble Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 rounded-full flex items-center justify-center shadow-lg cursor-pointer bg-gradient-to-r from-[#00cbd6] to-[#0288d1] border-none text-2xl transition-all duration-300 hover:scale-105 active:scale-95 relative group overflow-hidden"
      >
        {/* Glow effect */}
        <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <span className="transition-transform duration-300 flex items-center justify-center">
          {isOpen ? (
            <span className="text-xl text-white">✕</span>
          ) : (
            <img src="/logo.png" alt="Dreamonix Logo" className="w-10 h-10 object-contain" />
          )}
        </span>
      </button>

      <style>{`
        .pulse {
          box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.4);
          animation: pulse-anim 2s infinite;
        }
        @keyframes pulse-anim {
          0% {
            box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7);
          }
          70% {
            box-shadow: 0 0 0 6px rgba(16, 185, 129, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(16, 185, 129, 0);
          }
        }
        .scanlines {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background: linear-gradient(
            rgba(18, 16, 16, 0) 50%,
            rgba(0, 0, 0, 0.12) 50%
          );
          background-size: 100% 4px;
          opacity: 0.45;
          z-index: 5;
          border-radius: 1rem;
        }
        .crt-glow {
          box-shadow: inset 0 0 20px rgba(0, 203, 214, 0.15), 0 0 15px rgba(0, 203, 214, 0.1);
        }
        @keyframes blink-anim {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .animate-blink {
          animation: blink-anim 0.8s infinite;
        }
      `}</style>
    </div>
  )
}
