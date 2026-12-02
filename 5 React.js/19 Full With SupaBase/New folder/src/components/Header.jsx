import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ArrowUpRight, Menu, Search, X } from 'lucide-react'
import { categories } from '../data'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  return (
    <header className="relative z-20 border-b border-line bg-paper">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
        <Link to="/" className="brand-mark" aria-label="The Daily Signal home">
          <span className="brand-icon">d.</span>
          <span className="hidden text-[17px] font-bold tracking-[-0.06em] sm:inline">THE DAILY SIGNAL</span>
        </Link>
        <nav className="hidden items-center gap-7 md:flex">
          {categories.slice(0, 5).map((category) => (
            <NavLink key={category} to={`/category/${category.toLowerCase()}`} className={({ isActive }) => `nav-link ${isActive ? 'text-accent' : ''}`}>
              {category}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-4">
          <button className="icon-button" aria-label="Search stories" onClick={() => setSearchOpen(!searchOpen)}>
            {searchOpen ? <X size={19} /> : <Search size={19} />}
          </button>
          <Link to="/login" className="hidden text-sm font-semibold text-ink transition hover:text-accent sm:block">Log in</Link>
          <Link to="/signup" className="hidden items-center gap-1.5 rounded-full bg-ink px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-accent sm:flex">
            Join us <ArrowUpRight size={14} />
          </Link>
          <button className="icon-button md:hidden" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {searchOpen && (
        <form action="/" className="mx-auto flex max-w-7xl gap-3 px-5 pb-5 sm:px-8" onSubmit={(event) => {
          event.preventDefault()
          const query = new FormData(event.currentTarget).get('q')
          window.location.href = `/?q=${encodeURIComponent(query)}`
        }}>
          <Search size={18} className="mt-2 text-muted" />
          <input autoFocus name="q" placeholder="Search stories, topics, and more..." className="w-full border-b border-line bg-transparent pb-2 text-sm outline-none placeholder:text-muted" />
        </form>
      )}
      {menuOpen && (
        <nav className="grid gap-1 border-t border-line px-5 py-3 md:hidden">
          {categories.slice(0, 5).map((category) => (
            <NavLink key={category} onClick={() => setMenuOpen(false)} to={`/category/${category.toLowerCase()}`} className="rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-white">
              {category}
            </NavLink>
          ))}
          <Link to="/login" className="rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-white">Log in</Link>
          <Link to="/signup" className="rounded-lg px-3 py-2.5 text-sm font-medium text-accent hover:bg-white">Join us</Link>
        </nav>
      )}
    </header>
  )
}
