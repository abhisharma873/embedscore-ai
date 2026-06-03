import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight, Menu, X, Eye, FileX, Clock, Layers,
  Plug, Cpu, Gauge as GaugeIcon, BadgeCheck,
  Brain, Zap, Boxes, LineChart, Rocket, Send, MapPin, Mail,
} from "lucide-react";
import Demo from "./components/Demo";

const fade = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
};

const nav = [
  ["Problem", "#problem"],
  ["How it works", "#how"],
  ["Demo", "#demo"],
  ["Features", "#features"],
  ["About", "#about"],
  ["Contact", "#contact"],
] as const;

function Section({ id, children, className = "" }: { id?: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} className={`relative mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>
      {children}
    </section>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-electric-500/25 bg-electric-500/5 px-3.5 py-1.5">
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-signal-400" />
      <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-electric-400">{children}</span>
    </div>
  );
}

export default function App() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);

  return (
    <div className="grid-bg min-h-screen">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -left-40 top-0 h-[34rem] w-[34rem] rounded-full bg-electric-600/20 blur-[140px]" />
        <div className="absolute -right-40 top-1/3 h-[30rem] w-[30rem] rounded-full bg-signal-500/10 blur-[140px]" />
      </div>

      {/* NAV */}
      <header className="sticky top-0 z-50 border-b border-electric-500/10 bg-navy-950/70 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#" className="flex items-center gap-2.5">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-electric-500 to-electric-600 font-display text-lg font-bold text-white glow">K</div>
            <span className="font-display text-lg font-semibold tracking-tight">KitalKapital<span className="text-electric-400"> AI</span></span>
          </a>
          <div className="hidden items-center gap-7 md:flex">
            {nav.map(([l, h]) => (
              <a key={h} href={h} className="text-sm text-mist/65 transition hover:text-mist">{l}</a>
            ))}
            <a href="#demo" className="rounded-full bg-electric-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-electric-400">Check My KitalKapital</a>
          </div>
          <button className="md:hidden" onClick={() => setOpen((o) => !o)} aria-label="menu">
            {open ? <X /> : <Menu />}
          </button>
        </nav>
        {open && (
          <div className="border-t border-electric-500/10 px-5 py-4 md:hidden">
            {nav.map(([l, h]) => (
              <a key={h} href={h} onClick={() => setOpen(false)} className="block py-2.5 text-mist/70">{l}</a>
            ))}
            <a href="#demo" onClick={() => setOpen(false)} className="mt-2 block rounded-full bg-electric-500 py-2.5 text-center font-medium text-white">Check My KitalKapital</a>
          </div>
        )}
      </header>

      {/* HERO */}
      <Section className="pb-20 pt-20 sm:pt-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <motion.div variants={fade} initial="hidden" animate="show"><Eyebrow>Embedded credit · Philippines</Eyebrow></motion.div>
            <motion.h1 variants={fade} initial="hidden" animate="show" custom={1}
              className="font-display text-5xl font-bold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
              The <span className="text-gradient">Stripe</span> for small business lending.
            </motion.h1>
            <motion.p variants={fade} initial="hidden" animate="show" custom={2}
              className="mt-6 max-w-xl text-lg leading-relaxed text-mist/65">
              Millions of Filipinos earn online but stay invisible to banks. KitalKapital AI turns
              digital business signals — sales, ratings, transactions — into instant working capital.
            </motion.p>
            <motion.div variants={fade} initial="hidden" animate="show" custom={3} className="mt-9 flex flex-wrap gap-3">
              <a href="#demo" className="group inline-flex items-center gap-2 rounded-full bg-electric-500 px-6 py-3.5 font-medium text-white transition hover:bg-electric-400 glow">
                Check My KitalKapital <ArrowUpRight size={18} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a href="#how" className="inline-flex items-center gap-2 rounded-full border border-electric-500/25 px-6 py-3.5 font-medium text-mist/80 transition hover:border-electric-400 hover:text-mist">
                How it works
              </a>
            </motion.div>
            <motion.div variants={fade} initial="hidden" animate="show" custom={4} className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
              {([ ["99.6%", "of PH businesses are MSMEs"], ["90.7%", "are micro-enterprises"], ["<60s", "to a KitalKapital"] ] as const).map(([n, l]) => (
                <div key={l}>
                  <div className="font-display text-2xl font-bold text-signal-400">{n}</div>
                  <div className="text-xs text-mist/50">{l}</div>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div variants={fade} initial="hidden" animate="show" custom={3} className="relative">
            <div className="animate-float glass rounded-3xl p-7 glow">
              <div className="mb-5 flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-widest text-mist/50">Seller profile</span>
                <span className="rounded-full bg-emerald-400/15 px-2.5 py-1 text-xs font-medium text-emerald-300">Approved</span>
              </div>
              <div className="mb-6 flex items-end gap-4">
                <span className="font-display text-7xl font-bold text-gradient leading-none">82</span>
                <div className="pb-2">
                  <div className="text-sm text-mist/60">KitalKapital™</div>
                  <div className="text-xs text-emerald-300">Excellent · low risk</div>
                </div>
              </div>
              <div className="space-y-3">
                {[["TikTok Shop GMV", 88], ["Customer rating", 94], ["Txn consistency", 76]].map(([l, v]) => (
                  <div key={l as string}>
                    <div className="mb-1 flex justify-between text-xs text-mist/55"><span>{l}</span><span className="font-mono">{v}%</span></div>
                    <div className="h-1.5 rounded-full bg-navy-700"><div className="h-full rounded-full bg-electric-500" style={{ width: `${v}%` }} /></div>
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-2xl bg-navy-800/60 p-4">
                <div className="text-xs text-mist/50">Pre-qualified for</div>
                <div className="font-display text-2xl font-semibold text-signal-400">₱120,000</div>
              </div>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* PROBLEM */}
      <Section id="problem" className="py-20">
        <motion.div variants={fade} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <Eyebrow>The gap</Eyebrow>
          <h2 className="max-w-3xl font-display text-4xl font-bold leading-tight sm:text-5xl">
            Millions earn online but cannot access credit.
          </h2>
          <p className="mt-4 max-w-2xl text-mist/60">
            Economic participation has been democratized faster than financial access. Sellers have real
            revenue and repeat customers — but the formal system simply cannot see them.
          </p>
        </motion.div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {([
            [Eye, "No credit history", "Consistent income from GCash, Shopee or clients — but no formal track record banks recognize."],
            [FileX, "No formal documents", "No payslips, business registration, or tax records to fit the traditional proof system."],
            [Clock, "Slow bank approvals", "Financing arrives after the viral moment, the campaign, or the bulk order has already passed."],
            [Layers, "Fragmented records", "Income scattered across marketplaces, wallets, and chats with no single financial view."],
          ] as const).map(([Icon, t, d], i) => (
            <motion.div key={t} variants={fade} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i}
              className="rounded-3xl border border-electric-500/10 bg-navy-900/40 p-6 transition hover:border-electric-400/30">
              <Icon className="mb-4 text-electric-400" size={26} />
              <h3 className="mb-2 font-display text-lg font-semibold">{t}</h3>
              <p className="text-sm leading-relaxed text-mist/55">{d}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* HOW IT WORKS */}
      <Section id="how" className="py-20">
        <motion.div variants={fade} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <Eyebrow>How it works</Eyebrow>
          <h2 className="font-display text-4xl font-bold sm:text-5xl">From scattered signals to a score in four steps.</h2>
        </motion.div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {([
            [Plug, "Connect platforms", "Link Shopee, TikTok Shop, GCash, PayPal & Facebook in a few taps."],
            [Cpu, "AI analyzes activity", "We read sales, ratings, refunds, and revenue consistency in real time."],
            [GaugeIcon, "Generate KitalKapital™", "A single 0–100 creditworthiness signal built from your real business."],
            [BadgeCheck, "Get loan eligibility", "Receive instant, embedded loan offers matched to your capacity."],
          ] as const).map(([Icon, t, d], i) => (
            <motion.div key={t} variants={fade} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i}
              className="relative rounded-3xl border border-electric-500/10 bg-gradient-to-b from-navy-800/50 to-navy-900/30 p-6">
              <div className="mb-5 font-mono text-sm text-signal-400">0{i + 1}</div>
              <Icon className="mb-4 text-electric-400" size={28} />
              <h3 className="mb-2 font-display text-lg font-semibold">{t}</h3>
              <p className="text-sm leading-relaxed text-mist/55">{d}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* DEMO */}
      <Section id="demo" className="py-20">
        <motion.div variants={fade} initial="hidden" whileInView="show" viewport={{ once: true }} className="mb-10 text-center">
          <Eyebrow>Interactive demo</Eyebrow>
          <h2 className="font-display text-4xl font-bold sm:text-5xl">Check your KitalKapital™</h2>
          <p className="mx-auto mt-3 max-w-xl text-mist/60">Move the sliders to see how real business signals turn into a credit decision.</p>
        </motion.div>
        <Demo />
      </Section>

      {/* FEATURES */}
      <Section id="features" className="py-20">
        <motion.div variants={fade} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <Eyebrow>Platform</Eyebrow>
          <h2 className="font-display text-4xl font-bold sm:text-5xl">Built to underwrite the digital economy.</h2>
        </motion.div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {([
            [Brain, "AI Credit Scoring", "Alternative-data models trained on platform behavior, not paperwork."],
            [Zap, "Real-Time Analysis", "Scores refresh as sales, ratings and refunds change — never stale."],
            [Boxes, "Embedded Lending", "Capital offered inside the tools sellers already use, at the point of need."],
            [LineChart, "Insights Dashboard", "A single view of revenue, repeat customers and reinvestment capacity."],
            [Rocket, "Faster Approvals", "Decisions in under a minute instead of weeks of bank back-and-forth."],
            [BadgeCheck, "Responsible Risk", "Refund and dispute signals keep lending fair, not predatory."],
          ] as const).map(([Icon, t, d], i) => (
            <motion.div key={t} variants={fade} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i}
              className="group rounded-3xl border border-electric-500/10 bg-navy-900/40 p-7 transition hover:-translate-y-1 hover:border-electric-400/40">
              <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-electric-500/10 text-electric-400 transition group-hover:bg-electric-500 group-hover:text-white">
                <Icon size={22} />
              </div>
              <h3 className="mb-2 font-display text-lg font-semibold">{t}</h3>
              <p className="text-sm leading-relaxed text-mist/55">{d}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* ABOUT */}
      <Section id="about" className="py-20">
        <div className="overflow-hidden rounded-[2rem] border border-electric-500/15 bg-gradient-to-br from-navy-800/70 to-navy-900/40 p-9 sm:p-14">
          <motion.div variants={fade} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <Eyebrow>Our mission</Eyebrow>
            <h2 className="max-w-3xl font-display text-3xl font-bold leading-snug sm:text-4xl">
              Democratizing access to capital for underserved digital entrepreneurs in the Philippines.
            </h2>
            <p className="mt-5 max-w-2xl text-mist/60">
              We believe earning online should be enough to be seen as creditworthy. By reading the signals
              sellers already generate, KitalKapital AI replaces paperwork with proof of business — expanding
              access responsibly instead of monetizing vulnerability.
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              {([["Access", "We make invisible income legible to lenders."], ["Speed", "We match the pace of social commerce."], ["Trust", "We manage the risk created by removing friction."]] as const).map(([t, d]) => (
                <div key={t} className="border-l-2 border-electric-500 pl-4">
                  <div className="font-display text-lg font-semibold text-electric-400">{t}</div>
                  <p className="mt-1 text-sm text-mist/55">{d}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </Section>

      {/* CONTACT */}
      <Section id="contact" className="py-20">
        <div className="grid gap-10 lg:grid-cols-2">
          <motion.div variants={fade} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <Eyebrow>Get in touch</Eyebrow>
            <h2 className="font-display text-4xl font-bold sm:text-5xl">Let's bring capital to your business.</h2>
            <p className="mt-4 max-w-md text-mist/60">Partner with us, pilot KitalKapital on your platform, or just say hello.</p>
            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-3 text-mist/70"><MapPin size={18} className="text-electric-400" /> Makati City, Metro Manila</div>
              <div className="flex items-center gap-3 text-mist/70"><Mail size={18} className="text-electric-400" /> hello@kitalkapital.ai</div>
            </div>
          </motion.div>

          <motion.div variants={fade} initial="hidden" whileInView="show" viewport={{ once: true }} custom={1} className="glass rounded-3xl p-7 sm:p-8">
            {sent ? (
              <div className="flex h-full min-h-[18rem] flex-col items-center justify-center text-center">
                <div className="mb-3 grid h-14 w-14 place-items-center rounded-full bg-emerald-400/15 text-emerald-300"><BadgeCheck size={28} /></div>
                <h3 className="font-display text-xl font-semibold">Thanks — message received.</h3>
                <p className="mt-2 text-sm text-mist/55">We'll be in touch shortly.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {([["Full name", "Juan Dela Cruz", "text"], ["Email", "you@business.ph", "email"], ["Business / platform", "TikTok Shop seller", "text"]] as const).map(([l, p, t]) => (
                  <div key={l}>
                    <label className="mb-1.5 block text-sm text-mist/65">{l}</label>
                    <input type={t} placeholder={p}
                      className="w-full rounded-xl border border-electric-500/15 bg-navy-950/60 px-4 py-3 text-mist outline-none transition placeholder:text-mist/30 focus:border-electric-400" />
                  </div>
                ))}
                <div>
                  <label className="mb-1.5 block text-sm text-mist/65">Message</label>
                  <textarea rows={3} placeholder="Tell us about your business…"
                    className="w-full rounded-xl border border-electric-500/15 bg-navy-950/60 px-4 py-3 text-mist outline-none transition placeholder:text-mist/30 focus:border-electric-400" />
                </div>
                <button onClick={() => setSent(true)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-electric-500 py-3.5 font-medium text-white transition hover:bg-electric-400">
                  Send message <Send size={16} />
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </Section>

      {/* FOOTER */}
      <footer className="border-t border-electric-500/10 py-10">
        <Section className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-electric-500 font-display font-bold text-white">K</div>
            <span className="font-display font-semibold">KitalKapital<span className="text-electric-400"> AI</span></span>
          </div>
          <p className="text-sm text-mist/40">© 2026 KitalKapital AI · Built for the Philippine digital economy</p>
        </Section>
      </footer>
    </div>
  );
}
