import { createFileRoute, Link } from "@tanstack/react-router"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  FileTextIcon,
  ShieldCheckIcon,
  BuildingIcon,
  BusIcon,
  ParkingCircleIcon,
  TrashIcon,
  SearchIcon,
  CalendarIcon,
  ArrowRightIcon,
  BellRingIcon,
  MailIcon,
  PhoneIcon,
  MapPinIcon,
  GlobeIcon,
  TwitterIcon,
  FacebookIcon,
  LinkedinIcon,
  HeartIcon,
} from "lucide-react"
import { useRef, useState, useEffect } from "react"
import { MessageCircleIcon, XIcon, SendIcon } from "lucide-react"
import { motion, useInView } from "motion/react"
import { MorphingText } from "@/components/ui/morphing-text"
import { Highlighter } from "@/components/ui/highlighter"
import { CityIllustration } from "@/components/city-illustration"

export const Route = createFileRoute("/")({ component: LandingPage })

const services = [
  { title: "Licenses", description: "Trade, food, market licenses", icon: FileTextIcon, href: "/portal/licenses" },
  { title: "Permits", description: "Building, events, signs", icon: ShieldCheckIcon, href: "/portal/permits" },
  { title: "Property", description: "Registration & rent", icon: BuildingIcon, href: "/portal/property" },
  { title: "Transport", description: "Chapa, taxi & route licensing", icon: BusIcon, href: "/portal/transport" },
  { title: "Parking", description: "Map tickets & subscriptions", icon: ParkingCircleIcon, href: "/portal/parking" },
  { title: "Sanitation", description: "Waste & sewage services", icon: TrashIcon, href: "/portal/sanitation" },
]

const dembeQuickReplies = [
  { q: "How do I apply for a business license?", a: "Visit the Licenses & Permits section in the citizen portal. You'll need your business registration documents, ID, and a completed application form. Processing typically takes 3-5 business days." },
  { q: "How can I pay my property rates?", a: "You can pay property rates through the portal under Revenue & Payments, via M-Pesa or bank transfer, or at your municipal revenue office. Payments typically reflect within 24 hours." },
  { q: "Where do I check my permit status?", a: "Log into the citizen portal and navigate to 'My Applications'. You'll see real-time status updates for all your permits and licenses." },
  { q: "How do I report a sanitation issue?", a: "Use the Sanitation section in the portal or the ILGARS mobile app to submit a report with photos and location. Our team responds within 48 hours." },
]

const steps = [
  { svg: "/createaccount.svg", title: "Create Account", desc: "Sign up in seconds with your ID or phone number", size: "size-32", anim: "animate-[bounce-in_0.8s_ease-out_0.5s_both]" },
  { svg: "/choose.svg", title: "Choose Service", desc: "Browse licenses, permits, property, and more", size: "size-32", anim: "animate-[sway_1.2s_ease-in-out_1.5s_both]" },
  { svg: "/payment.svg", title: "Submit & Pay", desc: "Complete your application and pay online instantly", size: "size-32", anim: "animate-[tap_0.6s_ease-in-out_2.8s_both]" },
  { svg: "/recievedoc.svg", title: "Get Your Documents", desc: "Receive approved licenses and permits instantly", size: "size-24 mb-4", anim: "animate-[drop-in_0.7s_ease-out_3.6s_both]" },
]

const announcements = [
  { date: "Apr 12, 2026", title: "Online Property Rate Payments Now Live", desc: "Citizens can now pay property rates directly through the ILGARS portal using mobile money or card.", tag: "New" },
  { date: "Apr 5, 2026", title: "Scheduled Maintenance — April 10", desc: "The portal will undergo maintenance from 2:00 AM to 5:00 AM GMT. Services will be temporarily unavailable.", tag: "Notice" },
  { date: "Mar 28, 2026", title: "ILGARS Expands to 5 More Municipalities", desc: "We're excited to announce that ILGARS is now available in Matola, Beira, Nampula, Xai-Xai, and Chimoio.", tag: "Update" },
]

function ScrollReveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-80px" })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={isInView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

function DembeAssistant() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<{ from: "dembe" | "user"; text: string }[]>([])
  const [showGreeting, setShowGreeting] = useState(false)
  const chatEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const t = setTimeout(() => setShowGreeting(true), 3000)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleOpen = () => {
    setOpen(true)
    setShowGreeting(false)
    if (messages.length === 0) {
      setMessages([{ from: "dembe", text: "Hello! I'm Dembe, your ILGARS assistant. How can I help you today?" }])
    }
  }

  const handleQuickReply = (item: (typeof dembeQuickReplies)[number]) => {
    setMessages((prev) => [...prev, { from: "user", text: item.q }, { from: "dembe", text: item.a }])
  }

  const showSuggestions = messages.length <= 1

  return (
    <>
      {/* Greeting bubble */}
      {showGreeting && !open && (
        <div className="fixed bottom-24 right-6 z-50 animate-in fade-in slide-in-from-bottom-2 duration-300">
          <div className="relative rounded-2xl rounded-br-sm bg-white px-4 py-3 text-sm shadow-lg border max-w-[240px]">
            <button onClick={() => setShowGreeting(false)} className="absolute -top-2 -left-2 rounded-full bg-muted p-0.5">
              <XIcon className="size-3" />
            </button>
            <p className="text-foreground/80">Hi! I'm <span className="font-semibold text-portal-primary">Dembe</span> 👋 Need help with any government service?</p>
          </div>
        </div>
      )}

      {/* Chat panel */}
      {open && (
        <div className="fixed bottom-24 right-6 z-50 flex w-[340px] flex-col rounded-2xl border bg-background shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-200 overflow-hidden"
          style={{ height: "min(480px, calc(100vh - 140px))" }}>
          {/* Header */}
          <div className="flex items-center gap-3 bg-portal-primary px-4 py-3 text-white">
            <div className="flex size-9 items-center justify-center rounded-full bg-white/20 text-lg">🤖</div>
            <div className="flex-1">
              <p className="text-sm font-semibold leading-tight">Dembe</p>
              <p className="text-[11px] text-white/70">ILGARS Citizen Assistant</p>
            </div>
            <button onClick={() => setOpen(false)} className="rounded-full p-1 hover:bg-white/20 transition-colors">
              <XIcon className="size-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-[13px] leading-relaxed ${
                  m.from === "user"
                    ? "rounded-br-sm bg-portal-primary text-white"
                    : "rounded-bl-sm bg-muted text-foreground"
                }`}>
                  {m.text}
                </div>
              </div>
            ))}

            {/* Quick replies */}
            {showSuggestions && (
              <div className="space-y-1.5 pt-1">
                <p className="text-[11px] font-medium text-muted-foreground">Common questions:</p>
                {dembeQuickReplies.map((item) => (
                  <button
                    key={item.q}
                    onClick={() => handleQuickReply(item)}
                    className="block w-full rounded-xl border border-portal-primary/20 bg-portal-primary/5 px-3 py-2 text-left text-[12px] text-portal-primary hover:bg-portal-primary/10 transition-colors"
                  >
                    {item.q}
                  </button>
                ))}
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input */}
          <div className="border-t px-3 py-2.5">
            <div className="flex items-center gap-2 rounded-xl bg-muted px-3 py-2">
              <input
                type="text"
                placeholder="Type a message..."
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/60"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && e.currentTarget.value.trim()) {
                    const val = e.currentTarget.value.trim()
                    e.currentTarget.value = ""
                    setMessages((prev) => [
                      ...prev,
                      { from: "user", text: val },
                      { from: "dembe", text: "Thanks for your question! This is a demo — in the full version, I'll connect to ILGARS services to give you real-time answers. For now, try the quick questions above!" },
                    ])
                  }
                }}
              />
              <SendIcon className="size-4 text-portal-primary" />
            </div>
          </div>
        </div>
      )}

      {/* FAB */}
      <div className="fixed bottom-6 right-6 z-50">
        <div
          className="absolute -inset-1 rounded-full opacity-70 animate-spin"
          style={{
            background: `conic-gradient(oklch(0.55 0.20 145), oklch(0.55 0.22 30), oklch(0.72 0.16 85), oklch(0.55 0.20 145))`,
            animationDuration: "6s",
          }}
        />
        <div className="absolute -inset-1 rounded-full bg-background" style={{ margin: 3 }} />
        <button
          onClick={open ? () => setOpen(false) : handleOpen}
          className="relative flex size-14 items-center justify-center rounded-full bg-portal-primary text-white shadow-lg shadow-portal-primary/30 hover:bg-portal-primary-hover transition-all duration-200 hover:scale-105"
        >
          {open ? <XIcon className="size-5" /> : <MessageCircleIcon className="size-5" />}
        </button>
      </div>
    </>
  )
}

function LandingPage() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [videoLoaded, setVideoLoaded] = useState(false)
  const [alertVisible, setAlertVisible] = useState(true)

  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* Urgent Alert */}
      {alertVisible && (
        <div className="relative z-50 flex items-center justify-center gap-2 bg-[#FF9800] px-4 py-2 text-center text-sm font-medium text-white">
          <BellRingIcon className="size-4 animate-pulse" />
          Scheduled maintenance on April 20, 2:00–5:00 AM GMT. Services will be temporarily unavailable.
          <button onClick={() => setAlertVisible(false)} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-0.5 hover:bg-white/20 transition-colors">
            <XIcon className="size-4" />
          </button>
        </div>
      )}
      {/* Hero with Video Background */}
      <section className="relative min-h-[55vh] flex items-center justify-center overflow-hidden">
        {/* Fallback background — primary color, sits behind everything */}
        <div className="absolute inset-0 z-0 bg-black" />

        {/* Video Background */}
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          onCanPlay={() => setVideoLoaded(true)}
          className={`absolute inset-0 z-[1] h-full w-full object-cover transition-opacity duration-1000 ${videoLoaded ? "opacity-100" : "opacity-0"}`}
        >
          <source src="/background.mp4" type="video/mp4" />
        </video>

        {/* Dark overlay */}
        <div className="absolute inset-0 z-[2] bg-black/15" />

        {/* Vignette — darkens edges for depth */}
        <div className="absolute inset-0 z-[2] bg-[radial-gradient(ellipse_at_center,transparent_40%,black_100%)]" />

        {/* Bottom fade — dark */}
        <div className="absolute bottom-0 left-0 right-0 z-[2] h-16 bg-gradient-to-t from-black to-transparent" />

        {/* Top nav — login & sign up */}
        <div className="absolute top-0 left-0 right-0 z-[4] flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-1">
            <img src="/logo2.png" alt="ILGARS logo" className="size-8 object-contain mix-blend-screen brightness-150" />
            <span className="font-bold text-white tracking-wide" style={{ fontFamily: "'Rajdhani', sans-serif" }}>ILGARS</span>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="lg"
              className="border-white/30 bg-white/5 text-white hover:!bg-white/15 hover:!border-white/50 hover:!text-white backdrop-blur-sm px-6"
              asChild
            >
              <Link to="/portal">Login</Link>
            </Button>
            <Button
              size="lg"
              className="bg-portal-primary text-white hover:!bg-portal-primary-hover px-6 font-semibold shadow-md shadow-portal-primary/30"
              asChild
            >
              <Link to="/login">Sign Up</Link>
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="relative z-[3] mx-auto w-full px-4 py-10 text-center">
          <div className="flex items-center justify-center gap-0">
            <img
              src="/logo2.png"
              alt="ILGARS logo"
              className="h-20 w-20 sm:h-28 sm:w-28 lg:h-36 lg:w-36 object-contain drop-shadow-lg mix-blend-screen brightness-150"
            />
            <h1 className="-ml-2 sm:-ml-3 lg:-ml-4 text-white font-bold text-5xl sm:text-6xl lg:text-8xl tracking-wide uppercase" style={{ fontFamily: "'Rajdhani', sans-serif" }}>ILGARS,</h1>
          </div>
          <MorphingText
            className="mx-auto mt-2 h-10 sm:h-14 lg:h-16 max-w-none text-[18pt] sm:text-[26pt] lg:text-[36pt] text-white [filter:url(#threshold)_blur(0.6px)]"
            texts={[
              "Mozambique Municipal Services, Digitised",
              "Serviços municipais de Moçambique, digitalizados",
              "Fast licensing, payments, and city services",
              "Municipal revenue and service delivery in one platform",
              "Built for Maputo, Beira, Nampula, and beyond",
            ]}
          />
          <p className="mx-auto mt-6 max-w-3xl text-sm sm:text-base text-white/70 leading-relaxed">
            At its core, the <span className="font-semibold text-white/90">Integrated Local Government Administration and Revenue Mobilisation Solution</span> helps governments serve people better. By digitising key processes like payments, licensing, and service requests, we reduce delays, eliminate inefficiencies, and create a transparent environment where citizens can interact with their local governments quickly and confidently.
          </p>
        </div>
      </section>


      {/* Services */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="text-center mb-4">
          <h2 className="text-3xl font-bold">Quick Services</h2>
        </div>
        <div className="mx-auto max-w-2xl mb-6">
          <div className="relative group">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-muted-foreground transition-colors group-focus-within:text-[oklch(0.52_0.17_155)]" />
            <input
              type="text"
              placeholder="Search applications by ID, name, or status..."
              className="w-full rounded-2xl border border-border bg-card py-2.5 pl-12 pr-4 text-sm shadow-sm transition-all duration-300 placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-[oklch(0.52_0.17_155/0.3)] focus:border-[oklch(0.52_0.17_155/0.5)] focus:shadow-lg focus:shadow-[oklch(0.52_0.17_155/0.05)]"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {services.map((svc) => {
            const a = { border: "oklch(0.52 0.17 155)", bg: "oklch(0.52 0.17 155 / 0.08)", bgHover: "oklch(0.52 0.17 155 / 0.15)", icon: "oklch(0.40 0.14 155)" }

            return (
              <Link key={svc.title} to={svc.href}>
                <Card
                  className="group relative overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl cursor-pointer h-full border-transparent"
                  style={{ ['--card-accent' as string]: a.border }}
                >
                  <div
                    className="absolute bottom-0 left-0 right-0 h-2 opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background: `repeating-linear-gradient(90deg, oklch(0.55 0.20 145) 0px, oklch(0.55 0.20 145) 8px, oklch(0.55 0.22 30) 8px, oklch(0.55 0.22 30) 16px, oklch(0.72 0.16 85) 16px, oklch(0.72 0.16 85) 24px, transparent 24px, transparent 28px)`,
                    }}
                  />
                  <CardContent className="relative flex flex-col items-center p-6 text-center">
                    {/* Layered icon container with African-inspired geometry */}
                    <div className="relative mb-4 flex items-center justify-center">
                      {/* Outer rotating ring — adinkra-inspired */}
                      <div
                        className="absolute size-16 rounded-full opacity-20 transition-all duration-500 group-hover:opacity-40 group-hover:rotate-45 group-hover:scale-110"
                        style={{
                          border: `2px dashed ${a.border}`,
                        }}
                      />
                      {/* Mid ring — solid accent */}
                      <div
                        className="absolute size-[3.25rem] transition-all duration-300 group-hover:scale-105"
                        style={{
                          borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%",
                          background: `linear-gradient(135deg, ${a.bg}, ${a.bgHover})`,
                        }}
                      />
                      {/* Inner icon — bold, elevated */}
                      <div
                        className="relative z-10 flex size-11 items-center justify-center rounded-xl shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl"
                        style={{
                          background: `linear-gradient(145deg, ${a.border}, ${a.icon})`,
                        }}
                      >
                        <svc.icon className="size-5 text-white" strokeWidth={2.5} />
                      </div>
                    </div>
                    <h3 className="font-semibold">{svc.title}</h3>
                    <p className="text-muted-foreground mt-1 text-sm">{svc.description}</p>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      </section>


      {/* How It Works */}
      <section className="relative py-20 px-4">
        <div className="mx-auto max-w-5xl">
          <ScrollReveal>
            <div className="text-center mb-14">
              <p className="text-sm font-semibold uppercase tracking-widest text-[oklch(0.52_0.17_155)] mb-2">Simple Process</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">How It Works</h2>
              <p className="mt-3 text-muted-foreground max-w-xl mx-auto">Get started in minutes — no office visits, no paperwork, no queues.</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <ScrollReveal key={step.title} delay={i * 0.12}>
                <div className="relative flex flex-col items-center text-center group">
                  <div className="relative mb-5 flex h-32 items-end justify-center">
                    <img src={step.svg} alt={step.title} className={`${step.size} ${step.anim} object-contain`} />
                    <span className="absolute -top-1 right-[-12px] flex size-6 items-center justify-center rounded-full bg-[#FF9800] text-[10px] font-bold text-white shadow">{i + 1}</span>
                  </div>
                  <h3 className="font-semibold text-lg">{step.title}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>


      {/* Smart Cities CTA */}
      <section className="relative overflow-hidden py-10 px-4 bg-muted/30">
        <div className="relative mx-auto max-w-5xl flex flex-col-reverse lg:flex-row items-center gap-10 lg:gap-16">
          <ScrollReveal className="flex-1">
            <CityIllustration className="w-full max-w-md mx-auto lg:mx-0" />
          </ScrollReveal>
          <ScrollReveal delay={0.15} className="flex-1 text-center lg:text-left">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#FF9800] mb-2">Our Vision</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
              Smarter cities,<br />
              <span className="text-[oklch(0.52_0.17_155)]">empowered citizens</span>
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed max-w-lg mx-auto lg:mx-0">
              When governments go digital, everyone wins. Faster services for citizens, better revenue visibility for assemblies, and transparent governance that builds trust from the ground up.
            </p>
            <div className="mt-6 flex gap-4 justify-center lg:justify-start">
              <Button size="lg" className="bg-[oklch(0.52_0.17_155)] text-white hover:bg-[oklch(0.48_0.17_155)] shadow-md shadow-[oklch(0.52_0.17_155/0.3)] px-6" asChild>
                <Link to="/portal">Get Started</Link>
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>


      {/* Mobile App */}
      <section className="relative overflow-hidden py-20 px-4">
        {/* Subtle bg pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(oklch(0.52_0.17_155/0.06)_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="relative mx-auto max-w-5xl flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Text */}
          <div className="flex-1 text-center lg:text-left">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Local <Highlighter action="underline" color="#FF9800" strokeWidth={3} isView>Government</Highlighter> services,
              <br />
              <span className="text-black dark:text-white">in your <Highlighter action="underline" color="oklch(0.52 0.17 155)" strokeWidth={3} isView>pocket</Highlighter></span>
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed max-w-lg mx-auto lg:mx-0">
              Apply for licenses, pay fees, track permits, and access municipal services across Mozambique anytime, anywhere.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 justify-center lg:justify-start">
              {["Pay Bills", "Track Applications", "Get Notifications", "Digital Receipts"].map((t) => (
                <span key={t} className="rounded-lg border border-[oklch(0.52_0.17_155/0.2)] bg-[oklch(0.52_0.17_155/0.05)] px-3 py-1.5 text-xs font-medium text-[oklch(0.52_0.17_155)]">
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-8 flex gap-3 justify-center lg:justify-start">
              <a href="#"><img src="/appstore.svg" alt="Download on the App Store" className="h-11" /></a>
              <a href="#"><img src="/playstore.svg" alt="Get it on Google Play" className="h-11" /></a>
            </div>
          </div>

          {/* iPhone mock */}
          <div className="relative flex-shrink-0 flex flex-col items-center">
            <div className="absolute -inset-8 rounded-full bg-[oklch(0.52_0.17_155/0.08)] blur-3xl" />
            <img src="/phone.png" alt="ILGARS mobile app" className="relative w-[260px]" />
            <p className="mt-4 text-sm font-bold tracking-wide text-[oklch(0.52_0.17_155)] animate-bounce">↓ Download Now!</p>
          </div>
        </div>
      </section>


      {/* Recent Announcements */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="mx-auto max-w-5xl">
          <ScrollReveal>
            <div className="text-center mb-12">
              <p className="text-sm font-semibold uppercase tracking-widest text-[oklch(0.52_0.17_155)] mb-2">Stay Informed</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Recent Announcements</h2>
            </div>
          </ScrollReveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {announcements.map((a, i) => (
              <ScrollReveal key={a.title} delay={i * 0.1}>
                <Card className="group h-full border-transparent transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-[oklch(0.52_0.17_155/0.2)]">
                  <CardContent className="p-6 flex flex-col h-full">
                    <div className="flex items-center gap-2 mb-3">
                      <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                        a.tag === "New" ? "bg-[oklch(0.52_0.17_155/0.1)] text-[oklch(0.52_0.17_155)]"
                        : a.tag === "Notice" ? "bg-[#FF9800]/10 text-[#FF9800]"
                        : "bg-blue-500/10 text-blue-600"
                      }`}>{a.tag}</span>
                      <span className="flex items-center gap-1 text-xs text-muted-foreground"><CalendarIcon className="size-3" />{a.date}</span>
                    </div>
                    <h3 className="font-semibold leading-snug mb-2">{a.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed flex-1">{a.desc}</p>
                    <button className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[oklch(0.52_0.17_155)] group-hover:gap-2 transition-all">
                      Read more <ArrowRightIcon className="size-3" />
                    </button>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>


      {/* Footer */}
      <footer className="relative overflow-hidden bg-portal-primary-muted text-white">
        {/* Top wave / kente accent */}
        <div className="h-2" style={{
          background: `repeating-linear-gradient(90deg, oklch(0.55 0.20 145) 0px, oklch(0.55 0.20 145) 8px, oklch(0.55 0.22 30) 8px, oklch(0.55 0.22 30) 16px, oklch(0.72 0.16 85) 16px, oklch(0.72 0.16 85) 24px, transparent 24px, transparent 28px)`,
        }} />

        {/* Newsletter CTA */}
        <div className="border-b border-white/10">
          <div className="mx-auto max-w-6xl px-6 py-12 flex flex-col lg:flex-row items-center gap-8">
            <div className="flex-1 text-center lg:text-left">
              <h3 className="text-2xl font-bold tracking-tight">Stay connected with your city</h3>
              <p className="mt-1 text-sm text-white/50">Get updates on new services, maintenance schedules, and district news.</p>
            </div>
            <div className="flex w-full max-w-md gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 rounded-xl bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none ring-1 ring-white/10 focus:ring-[oklch(0.52_0.17_155)] transition-all"
              />
              <Button className="bg-[oklch(0.52_0.17_155)] text-white hover:bg-[oklch(0.48_0.17_155)] px-6 rounded-xl shadow-lg shadow-[oklch(0.52_0.17_155/0.3)] h-auto py-3">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* Main footer grid */}
        <div className="mx-auto max-w-6xl px-6 py-14">
          <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-5">
            {/* Brand */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2">
                <img src="/logo2.png" alt="ILGARS logo" className="size-9 object-contain invert" />
                <span className="text-xl font-bold tracking-wide" style={{ fontFamily: "'Rajdhani', sans-serif" }}>ILGARS</span>
              </div>
              <p className="mt-4 text-sm text-white/50 leading-relaxed max-w-sm">
                Integrated Local Government Administration and Revenue Mobilisation Solution. Digitising public services across Africa — one city at a time.
              </p>
              {/* Contact info */}
              <div className="mt-6 space-y-2.5">
                <div className="flex items-center gap-2.5 text-sm text-white/50">
                  <MailIcon className="size-4 text-[oklch(0.52_0.17_155)]" />
                  <span>support@ilgars.gov</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm text-white/50">
                  <PhoneIcon className="size-4 text-[oklch(0.52_0.17_155)]" />
                  <span>+233 (0) 302 000 000</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm text-white/50">
                  <MapPinIcon className="size-4 text-[oklch(0.52_0.17_155)]" />
                  <span>Maputo, Mozambique</span>
                </div>
              </div>
              {/* Social icons */}
              <div className="mt-6 flex gap-3">
                {[TwitterIcon, FacebookIcon, LinkedinIcon, GlobeIcon].map((Icon, i) => (
                  <button key={i} className="flex size-9 items-center justify-center rounded-lg bg-white/5 text-white/50 ring-1 ring-white/10 transition-all hover:bg-[oklch(0.52_0.17_155)] hover:text-white hover:ring-[oklch(0.52_0.17_155)]">
                    <Icon className="size-4" />
                  </button>
                ))}
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[oklch(0.52_0.17_155)]">Services</h4>
              <ul className="space-y-3 text-sm text-white/50">
                {["Licenses & Permits", "Property Management", "Transport & Parking", "Sanitation", "Revenue & Payments"].map((s) => (
                  <li key={s}><span className="inline-flex items-center gap-1.5 hover:text-white hover:translate-x-1 transition-all cursor-pointer"><ArrowRightIcon className="size-3 opacity-0 -ml-4 transition-all" />{s}</span></li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[oklch(0.52_0.17_155)]">Resources</h4>
              <ul className="space-y-3 text-sm text-white/50">
                {["Help Center", "FAQs", "Service Status", "Developer API", "Accessibility"].map((s) => (
                  <li key={s}><span className="inline-flex items-center gap-1.5 hover:text-white hover:translate-x-1 transition-all cursor-pointer"><ArrowRightIcon className="size-3 opacity-0 -ml-4 transition-all" />{s}</span></li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[oklch(0.52_0.17_155)]">Legal</h4>
              <ul className="space-y-3 text-sm text-white/50">
                {["Privacy Policy", "Terms of Service", "Data Protection", "Cookie Policy", "Contact Us"].map((s) => (
                  <li key={s}><span className="inline-flex items-center gap-1.5 hover:text-white hover:translate-x-1 transition-all cursor-pointer"><ArrowRightIcon className="size-3 opacity-0 -ml-4 transition-all" />{s}</span></li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10">
          <div className="mx-auto max-w-6xl px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-white/30">
              &copy; {new Date().getFullYear()} ILGARS. All rights reserved.
            </p>
            <p className="flex items-center gap-1 text-xs text-white/30">
              Built with <HeartIcon className="size-3 text-red-400 fill-red-400" /> for Africa
            </p>
            <p className="text-[10px] uppercase tracking-[0.2em] text-white/20">
              An Official Government Digital Service
            </p>
          </div>
        </div>
      </footer>

      {/* Dembe AI Assistant */}
      <DembeAssistant />

    </div>
  )
}
