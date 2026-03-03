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
  AppleIcon,
  PlayIcon,
} from "lucide-react"
import { useRef, useState, useEffect } from "react"
import { MessageCircleIcon, XIcon, SendIcon } from "lucide-react"
import { MorphingText } from "@/components/ui/morphing-text"

export const Route = createFileRoute("/")({ component: LandingPage })

const services = [
  { title: "Licenses", description: "Trade, food, market licenses", icon: FileTextIcon, href: "/portal/licenses" },
  { title: "Permits", description: "Building, events, signs", icon: ShieldCheckIcon, href: "/portal/permits" },
  { title: "Property", description: "Registration & rent", icon: BuildingIcon, href: "/portal/property" },
  { title: "Transport", description: "PSV & PMO licensing", icon: BusIcon, href: "/portal/transport" },
  { title: "Parking", description: "Map tickets & wallet", icon: ParkingCircleIcon, href: "/portal/parking" },
  { title: "Sanitation", description: "Waste & sewage services", icon: TrashIcon, href: "/portal/sanitation" },
]

const dembeQuickReplies = [
  { q: "How do I apply for a business license?", a: "Visit the Licenses & Permits section in the citizen portal. You'll need your business registration documents, ID, and a completed application form. Processing typically takes 3-5 business days." },
  { q: "How can I pay my property rates?", a: "You can pay property rates through the portal under Revenue & Payments, via mobile money (MTN/Vodafone), or at any district assembly office. Payments reflect within 24 hours." },
  { q: "Where do I check my permit status?", a: "Log into the citizen portal and navigate to 'My Applications'. You'll see real-time status updates for all your permits and licenses." },
  { q: "How do I report a sanitation issue?", a: "Use the Sanitation section in the portal or the ILGARS mobile app to submit a report with photos and location. Our team responds within 48 hours." },
]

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

  return (
    <div className="min-h-screen overflow-x-hidden">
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
              "Digitising Africa, One City at a Time",
              "Numériser l'Afrique, une ville à la fois",
              "Kubadilisha Afrika kwa Teknolojia, Jiji kwa Jiji",
              "رقمنة أفريقيا، مدينة تلو الأخرى",
              "አፍሪካን በዲጂታል ማሻሻል፣ አንድ ከተማ በአንድ ጊዜ",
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
          {services.map((svc, i) => {
            const a = { border: "oklch(0.52 0.17 155)", bg: "oklch(0.52 0.17 155 / 0.08)", bgHover: "oklch(0.52 0.17 155 / 0.15)", icon: "oklch(0.40 0.14 155)" }

            return (
              <Link key={svc.title} to={svc.href}>
                <Card
                  className="group relative overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl cursor-pointer h-full border-transparent"
                  style={{ ['--card-accent' as string]: a.border }}
                >
                  {/* Bottom accent stripe — woven kente-inspired */}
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


      {/* Mobile App */}
      <section className="relative overflow-hidden py-20 px-4">
        {/* Subtle bg pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(oklch(0.52_0.17_155/0.06)_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="relative mx-auto max-w-5xl flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Text */}
          <div className="flex-1 text-center lg:text-left">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Government services,{" "}
              <span className="text-[oklch(0.52_0.17_155)]">in your pocket</span>
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed max-w-lg mx-auto lg:mx-0">
              Apply for licenses, pay fees, track permits, and access all local government services — anytime, anywhere. No queues, no paperwork.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 justify-center lg:justify-start">
              {["Pay Bills", "Track Applications", "Get Notifications", "Digital Receipts"].map((t) => (
                <span key={t} className="rounded-lg border border-[oklch(0.52_0.17_155/0.2)] bg-[oklch(0.52_0.17_155/0.05)] px-3 py-1.5 text-xs font-medium text-[oklch(0.52_0.17_155)]">
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-8 flex gap-3 justify-center lg:justify-start">
              <Button className="bg-[oklch(0.52_0.17_155)] text-white hover:bg-[oklch(0.48_0.17_155)] shadow-md shadow-[oklch(0.52_0.17_155/0.3)] gap-2 px-6">
                <AppleIcon /> App Store
              </Button>
              <Button variant="outline" className="border-[oklch(0.52_0.17_155/0.3)] text-[oklch(0.52_0.17_155)] hover:bg-[oklch(0.52_0.17_155/0.08)] gap-2 px-6">
                <PlayIcon /> Google Play
              </Button>
            </div>
          </div>

          {/* iPhone mock */}
          <div className="relative flex-shrink-0">
            {/* Glow */}
            <div className="absolute -inset-8 rounded-full bg-[oklch(0.52_0.17_155/0.08)] blur-3xl" />
            {/* Device frame */}
            <div className="relative w-[260px] h-[530px] rounded-[3rem] border-[6px] border-foreground/90 bg-foreground/5 shadow-2xl overflow-hidden">
              {/* Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-6 bg-foreground/90 rounded-b-2xl z-10" />
              {/* Screen content */}
              <div className="absolute inset-0 flex flex-col bg-background">
                {/* Status bar spacer */}
                <div className="h-10" />
                {/* App header */}
                <div className="px-5 py-3 bg-[oklch(0.52_0.17_155)]">
                  <div className="flex items-center gap-2">
                    <img src="/logo2.png" alt="" className="size-5 brightness-200" />
                    <span className="text-white text-sm font-bold tracking-wide" style={{ fontFamily: "'Rajdhani', sans-serif" }}>ILGARS</span>
                  </div>
                  <p className="text-white/70 text-[10px] mt-0.5">Welcome back, Citizen</p>
                </div>
                {/* Quick actions grid */}
                <div className="grid grid-cols-3 gap-2 p-4">
                  {[
                    { icon: "📄", label: "Licenses" },
                    { icon: "🏗️", label: "Permits" },
                    { icon: "🏠", label: "Property" },
                    { icon: "🚌", label: "Transport" },
                    { icon: "🅿️", label: "Parking" },
                    { icon: "💳", label: "Pay" },
                  ].map((item) => (
                    <div key={item.label} className="flex flex-col items-center gap-1 rounded-xl bg-muted/60 p-2.5">
                      <span className="text-lg">{item.icon}</span>
                      <span className="text-[9px] font-medium text-muted-foreground">{item.label}</span>
                    </div>
                  ))}
                </div>
                {/* Recent activity */}
                <div className="px-4 mt-1">
                  <p className="text-[10px] font-semibold text-muted-foreground mb-2">Recent Activity</p>
                  {[
                    { title: "Trade License", status: "Approved", bg: "oklch(0.52 0.17 155 / 0.1)", fg: "oklch(0.52 0.17 155)" },
                    { title: "Building Permit", status: "Pending", bg: "oklch(0.65 0.16 85 / 0.1)", fg: "oklch(0.65 0.16 85)" },
                    { title: "Parking Fee", status: "Paid", bg: "oklch(0.52 0.17 155 / 0.1)", fg: "oklch(0.52 0.17 155)" },
                  ].map((a) => (
                    <div key={a.title} className="flex items-center justify-between py-2 border-b border-border/50">
                      <span className="text-[10px] font-medium">{a.title}</span>
                      <span className="text-[9px] font-semibold rounded-full px-2 py-0.5" style={{ color: a.fg, background: a.bg }}>
                        {a.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Footer */}
      <footer className="border-t bg-portal-primary-muted text-white">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-1.5">
                <img src="/logo2.png" alt="ILGARS logo" className="size-7 object-contain invert" />
                <span className="font-bold tracking-wide" style={{ fontFamily: "'Rajdhani', sans-serif" }}>ILGARS</span>
              </div>
              <p className="mt-3 text-sm text-white/60 leading-relaxed">
                Integrated Local Government Administration and Revenue Mobilisation Solution. Digitising public services across Africa.
              </p>
            </div>

            {/* Services */}
            <div>
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-portal-primary">Services</h4>
              <ul className="space-y-2.5 text-sm text-white/60">
                {["Licenses & Permits", "Property Management", "Transport & Parking", "Sanitation", "Revenue & Payments"].map((s) => (
                  <li key={s}><span className="hover:text-white transition-colors cursor-pointer">{s}</span></li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-portal-primary">Resources</h4>
              <ul className="space-y-2.5 text-sm text-white/60">
                {["Help Center", "FAQs", "Service Status", "Developer API", "Accessibility"].map((s) => (
                  <li key={s}><span className="hover:text-white transition-colors cursor-pointer">{s}</span></li>
                ))}
              </ul>
            </div>

            {/* Legal & Contact */}
            <div>
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-portal-primary">Legal</h4>
              <ul className="space-y-2.5 text-sm text-white/60">
                {["Privacy Policy", "Terms of Service", "Data Protection", "Cookie Policy", "Contact Us"].map((s) => (
                  <li key={s}><span className="hover:text-white transition-colors cursor-pointer">{s}</span></li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-6">
            <p className="text-xs text-white/40">
              &copy; {new Date().getFullYear()} ILGARS. All rights reserved. A Digital Government Services Platform.
            </p>
            <div className="flex items-center gap-4 text-white/40">
              <span className="text-[10px] uppercase tracking-widest">An Official Government Digital Service</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Dembe AI Assistant */}
      <DembeAssistant />

    </div>
  )
}
