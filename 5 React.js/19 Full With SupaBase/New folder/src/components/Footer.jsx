import { ArrowRight, Instagram, Linkedin, Twitter } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="mt-20 bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.2fr_1fr] md:py-16">
        <div>
          <Link to="/" className="brand-mark text-white">
            <span className="brand-icon brand-icon-light">d.</span>
            <span className="text-[17px] font-bold tracking-[-0.06em]">THE DAILY SIGNAL</span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-6 text-white/60">Good journalism helps us make sense of the world. Start your day with stories that matter.</p>
          <div className="mt-6 flex gap-4 text-white/70">
            <a href="https://twitter.com" aria-label="Twitter" className="hover:text-white"><Twitter size={17} /></a>
            <a href="https://instagram.com" aria-label="Instagram" className="hover:text-white"><Instagram size={17} /></a>
            <a href="https://linkedin.com" aria-label="LinkedIn" className="hover:text-white"><Linkedin size={17} /></a>
          </div>
        </div>
        <div className="md:justify-self-end md:w-full md:max-w-md">
          <h3 className="font-display text-2xl">A little signal in your inbox.</h3>
          <p className="mt-2 text-sm text-white/60">The stories worth your time, delivered every morning.</p>
          <form className="mt-5 flex border-b border-white/30 pb-2" onSubmit={(event) => { event.preventDefault(); event.currentTarget.reset() }}>
            <input type="email" required aria-label="Email address" placeholder="Your email address" className="w-full bg-transparent text-sm outline-none placeholder:text-white/50" />
            <button type="submit" className="flex items-center gap-2 text-sm font-semibold hover:text-accent">Subscribe <ArrowRight size={16} /></button>
          </form>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-xs text-white/50 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 sm:flex-row sm:justify-between">
          <span>© {year} The Daily Signal. Independent by nature.</span>
          <span>Privacy · Terms · About us</span>
        </div>
      </div>
    </footer>
  )
}
