import { createRootRoute, Outlet } from '@tanstack/react-router'

export const Route = createRootRoute({
  component: RootLayout,
})

function RootLayout() {
  return (
    <div className="min-h-screen bg-deep-space text-warm-ivory">
      <header className="fixed top-0 left-0 right-0 z-50 bg-deep-space/90 backdrop-blur-md border-b border-white/5">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <img src="/assets/cadence-ai-icon.png" alt="Cadence AI" className="w-8 h-8" />
            <span className="font-semibold text-lg" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Cadence <span className="text-royal-purple">AI</span>
            </span>
          </a>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-mist hover:text-warm-ivory transition-colors">Features</a>
            <a href="#pricing" className="text-sm font-medium text-mist hover:text-warm-ivory transition-colors">Pricing</a>
            <a href="#waitlist" className="text-sm font-medium text-mist hover:text-warm-ivory transition-colors">Join Waitlist</a>
          </div>
          <a href="#waitlist" className="inline-flex items-center px-5 py-2.5 rounded-lg bg-royal-purple text-white text-sm font-semibold hover:bg-royal-purple-dark transition-colors shadow-lg shadow-royal-purple/25">
            Get Early Access
          </a>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  )
}