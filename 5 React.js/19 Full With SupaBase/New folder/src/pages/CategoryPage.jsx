import { ArrowRight } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import ArticleCard from '../components/ArticleCard'
import { articles, categories } from '../data'

export default function CategoryPage() {
  const { category = '' } = useParams()
  const name = categories.find((item) => item.toLowerCase() === category.toLowerCase())
  const stories = articles.filter((article) => article.category.toLowerCase() === category.toLowerCase())

  if (!name) return <main className="page-shell py-24 text-center"><p className="eyebrow">Section not found</p><h1 className="mt-3 font-display text-4xl">That page has moved.</h1><Link to="/" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent">Back to home <ArrowRight size={15} /></Link></main>

  return (
    <main className="page-shell min-h-[60vh] pt-12">
      <p className="eyebrow">Your daily briefing <span className="mx-2 text-line">/</span> Sections</p>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-7">
        <div><h1 className="font-display text-5xl tracking-tight sm:text-6xl">{name}</h1><p className="mt-3 max-w-lg text-sm leading-6 text-muted">Fresh reporting, smart ideas, and essential perspectives from our {name.toLowerCase()} desk.</p></div>
        <span className="pb-1 text-xs text-muted">{stories.length} {stories.length === 1 ? 'story' : 'stories'}</span>
      </div>
      <div className="grid gap-x-6 gap-y-10 py-8 sm:grid-cols-2 lg:grid-cols-3">
        {stories.map((article) => <ArticleCard key={article.id} article={article} />)}
      </div>
      {!stories.length && <p className="py-8 text-sm text-muted">We’re working on new stories for this section. Check back soon.</p>}
      <div className="mt-8 rounded-xl bg-[#eae9e3] p-6 sm:flex sm:items-center sm:justify-between">
        <div><p className="eyebrow">Stay in the know</p><p className="mt-2 font-display text-xl">A smarter morning starts here.</p></div>
        <Link to="/signup" className="mt-4 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-xs font-semibold text-white transition hover:bg-accent sm:mt-0">Get the newsletter <ArrowRight size={14} /></Link>
      </div>
    </main>
  )
}
