import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setStatus('loading')
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const data = await res.json()
      if (res.ok) {
        setStatus('success')
        setMessage('You\'re on the list! We\'ll be in touch soon.')
        setEmail('')
      } else {
        setStatus('error')
        setMessage(data.error || 'Something went wrong.')
      }
    } catch {
      setStatus('error')
      setMessage('Network error. Please try again.')
    }
  }

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-deep-indigo via-deep-space to-slate" />
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-royal-purple/10 to-transparent" />
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-royal-purple/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-electric-teal/10 blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center px-3 py-1 rounded-full border border-warm-amber/30 bg-warm-amber/10 text-warm-amber text-xs font-medium mb-6">
              🚀 Now in Early Access
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-tight">
              Your personal{' '}
              <span className="bg-gradient-to-r from-royal-purple to-electric-teal bg-clip-text text-transparent">
                growth team
              </span>{' '}
              for your music career
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-mist max-w-2xl leading-relaxed">
              An automated, multi-agent marketing suite that acts as your virtual growth team.{' '}
              <span className="text-warm-ivory">Schedule content, track viral trends, manage playlist outreach, and draft release strategies</span>{' '}
              — all without artificial streaming methods.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <a href="#waitlist" className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-gradient-to-r from-royal-purple to-electric-teal text-white text-base font-semibold hover:opacity-90 transition-all shadow-lg shadow-royal-purple/30">
                Join the Waitlist
                <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a href="#features" className="inline-flex items-center justify-center px-8 py-4 rounded-xl border border-white/10 bg-white/5 text-warm-ivory text-base font-semibold hover:bg-white/10 transition-all">
                See Features
              </a>
            </div>
            <div className="mt-12 flex items-center gap-8 text-sm text-mist">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-emerald" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                No artificial streams
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-emerald" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                AI-powered agents
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-emerald" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Authentic discovery
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 md:py-28 bg-deep-space">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">Your complete marketing arsenal</h2>
            <p className="mt-4 text-lg text-mist">Four intelligent agents working around the clock to grow your audience.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard
              icon={
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              }
              title="Content Scheduling"
              description="AI crafts your social media content calendar, posts at optimal times, and adapts to platform trends automatically."
            />
            <FeatureCard
              icon={
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              }
              title="Trend Tracking"
              description="Monitors emerging viral sounds, hashtags, and platform shifts so you can ride the wave before it peaks."
            />
            <FeatureCard
              icon={
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              }
              title="Influencer & Playlist Outreach"
              description="Automated personalized pitches to independent playlists and micro-influencers who actually care about your music."
            />
            <FeatureCard
              icon={
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              }
              title="Release Strategy"
              description="Drafts comprehensive rollout plans: teaser timing, platform drops, pitch windows, and cross-promotion campaigns."
            />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 md:py-28 bg-slate">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">How it works</h2>
            <p className="mt-4 text-lg text-mist">Set your goals, and let the agents handle the heavy lifting.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { step: '01', title: 'Connect Your Platforms', desc: 'Link Spotify, Instagram, TikTok, and YouTube. Cadence AI analyzes your current presence and audience.' },
              { step: '02', title: 'Set Your Goals', desc: 'Define your targets: follower growth, playlist placements, or release launch. Our agents build a custom strategy.' },
              { step: '03', title: 'Watch It Run', desc: 'Agents execute daily — scheduling content, sending pitches, tracking trends. You get reports, not busywork.' },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-royal-purple to-electric-teal text-white flex items-center justify-center text-2xl font-bold mx-auto mb-6 shadow-lg shadow-royal-purple/30">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{item.title}</h3>
                <p className="text-mist leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 md:py-28 bg-deep-space">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">Simple, transparent pricing</h2>
            <p className="mt-4 text-lg text-mist">Start solo, scale with your career. Cancel anytime.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <PricingCard
              name="Solo Artist"
              price="$29"
              period="/month"
              description="Perfect for independent artists starting their marketing journey."
              features={[
                'Basic content scheduling',
                'Weekly trend reports',
                'Manual outreach templates',
                'Single artist profile',
                'Email support',
              ]}
              cta="Start Free Trial"
              highlighted={false}
            />
            <PricingCard
              name="Growth"
              price="$79"
              period="/month"
              description="For artists ready to scale their digital footprint with AI power."
              features={[
                'Orchestrated agent execution',
                'Automated playlist outreach',
                'Influencer pitch automation',
                'Custom release campaigns',
                'Performance tracking dashboard',
                'Priority support',
              ]}
              cta="Start Free Trial"
              highlighted={true}
              badge="Most Popular"
            />
            <PricingCard
              name="Label / Enterprise"
              price="$249"
              period="/month"
              description="For indie labels and managers handling multiple rosters."
              features={[
                'Multiple artist profiles',
                'Team collaboration tools',
                'Custom platform integrations',
                'Dedicated account manager',
                'White-label reporting',
                'API access',
              ]}
              cta="Contact Sales"
              highlighted={false}
            />
          </div>
        </div>
      </section>

      {/* Waitlist / CTA Section */}
      <section id="waitlist" className="py-20 md:py-28 bg-gradient-to-br from-deep-indigo via-royal-purple to-deep-indigo relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-warm-amber/10 via-transparent to-transparent" />
        <div className="relative max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Get early access</h2>
          <p className="mt-4 text-lg text-warm-ivory/80">Be among the first artists to deploy their virtual growth team. Early adopters get 3 months free on launch.</p>
          <form className="mt-10 flex flex-col sm:flex-row gap-4 max-w-md mx-auto" onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-5 py-4 rounded-xl border border-white/10 bg-white/5 text-white placeholder-mist focus:outline-none focus:ring-2 focus:ring-royal-purple shadow-lg"
              required
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className="px-8 py-4 rounded-xl bg-warm-amber text-deep-indigo font-semibold hover:bg-warm-amber/90 transition-all shadow-lg shadow-warm-amber/25 disabled:opacity-50"
            >
              {status === 'loading' ? 'Joining...' : 'Join Waitlist'}
            </button>
          </form>
          {status === 'success' && (
            <p className="mt-4 text-sm text-emerald font-medium">{message}</p>
          )}
          {status === 'error' && (
            <p className="mt-4 text-sm text-rose font-medium">{message}</p>
          )}
          <p className="mt-4 text-sm text-warm-ivory/50">No spam. Unsubscribe anytime.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-deep-space text-mist py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img src="/assets/cadence-ai-icon.png" alt="" className="w-7 h-7" />
            <span className="font-semibold text-white">Cadence AI</span>
          </div>
          <p className="text-sm">© {new Date().getFullYear()} Cadence AI. All rights reserved.</p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="hover:text-warm-ivory transition-colors">Privacy</a>
            <a href="#" className="hover:text-warm-ivory transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </>
  )
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="group p-8 rounded-2xl border border-white/5 bg-slate hover:border-royal-purple/30 hover:shadow-lg hover:shadow-royal-purple/10 transition-all duration-300">
      <div className="w-12 h-12 rounded-xl bg-royal-purple/20 text-royal-purple flex items-center justify-center mb-5 group-hover:bg-royal-purple group-hover:text-white transition-all">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-white mb-3">{title}</h3>
      <p className="text-mist leading-relaxed">{description}</p>
    </div>
  )
}

function PricingCard({
  name,
  price,
  period,
  description,
  features,
  cta,
  highlighted,
  badge,
}: {
  name: string
  price: string
  period: string
  description: string
  features: string[]
  cta: string
  highlighted: boolean
  badge?: string
}) {
  return (
    <div className={`relative rounded-2xl p-8 border-2 transition-all duration-300 ${
      highlighted
        ? 'border-royal-purple bg-slate shadow-xl shadow-royal-purple/20 scale-105'
        : 'border-white/5 bg-slate hover:border-royal-purple/30 hover:shadow-lg'
    }`}>
      {badge && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-warm-amber to-warm-amber text-deep-indigo text-xs font-semibold">
          {badge}
        </div>
      )}
      <h3 className="text-xl font-semibold text-white">{name}</h3>
      <p className="mt-4">
        <span className="text-4xl font-bold text-white">{price}</span>
        <span className="text-mist ml-1">{period}</span>
      </p>
      <p className="mt-3 text-sm text-mist">{description}</p>
      <ul className="mt-8 space-y-4">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-sm text-mist">
            <svg className="w-5 h-5 text-emerald flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            {feature}
          </li>
        ))}
      </ul>
      <a
        href="#waitlist"
        className={`mt-10 w-full flex items-center justify-center px-6 py-3 rounded-xl text-sm font-semibold transition-all ${
          highlighted
            ? 'bg-gradient-to-r from-royal-purple to-electric-teal text-white hover:opacity-90 shadow-lg shadow-royal-purple/30'
            : 'bg-white/5 text-warm-ivory hover:bg-white/10 border border-white/10'
        }`}
      >
        {cta}
      </a>
    </div>
  )
}