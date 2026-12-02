import { ArrowRight, ArrowUpRight, Clock3 } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import ArticleCard from '../components/ArticleCard'
import { articles, categories, imageUrl } from '../data'

export default function HomePage() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q')?.trim().toLowerCase()
  const filtered = query ? articles.filter((article) => `${article.title} ${article.category} ${article.summary}`.toLowerCase().includes(query)) : articles
  const lead = filtered[0]
  const rest = filtered.slice(1)
  const today = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }).format(new Date())

  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pb-8 pt-9 sm:px-8 sm:pt-12">
        <div className="mb-5 flex items-center justify-between">
          <p className="eyebrow"><span className="live-dot" /> {today} <span className="mx-2 text-line">/</span> The morning edition</p>
          <Link to="/category/world" className="hidden items-center gap-1 text-xs font-semibold text-muted transition hover:text-accent sm:flex">Latest stories <ArrowRight size={14} /></Link>
        </div>
        {query && <p className="mb-4 text-sm text-muted">Search results for <strong className="text-ink">“{query}”</strong></p>}
        {lead ? (
          <div className="grid overflow-hidden rounded-2xl bg-[#eae9e3] md:grid-cols-[1.06fr_0.94fr]">
            <Link to={`/article/${lead.id}`} className="relative min-h-[300px] overflow-hidden md:order-2 md:min-h-[490px]">
              <img src={imageUrl(lead.image, 1500)} alt="" className="absolute inset-0 h-full w-full object-cover transition duration-700 hover:scale-[1.03]" />
              <span className="absolute bottom-5 right-5 rounded-full bg-white/90 p-3 text-ink"><ArrowUpRight size={20} /></span>
            </Link>
            <div className="flex flex-col justify-center px-6 py-8 sm:px-10 md:order-1 md:px-12 md:py-14">
              <div className="mb-5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-accent">
                <span className="rounded bg-accent px-2 py-1 text-white">Editor's pick</span><span>{lead.category}</span>
              </div>
              <Link to={`/article/${lead.id}`}><h1 className="max-w-xl font-display text-[36px] leading-[1.07] tracking-[-0.04em] text-ink transition hover:text-accent sm:text-5xl lg:text-[58px]">{lead.title}</h1></Link>
              <p className="mt-5 max-w-md text-sm leading-7 text-muted sm:text-base">{lead.summary}</p>
              <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted">
                <span className="font-semibold text-ink">{lead.author}</span><span className="h-1 w-1 rounded-full bg-line" /><span>{lead.date}</span><span className="flex items-center gap-1"><Clock3 size={13} /> {lead.readTime}</span>
              </div>
              <Link to={`/article/${lead.id}`} className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-ink px-5 py-3 text-xs font-semibold text-white transition hover:bg-accent">Read the story <ArrowRight size={15} /></Link>
            </div>
          </div>
        ) : <div className="rounded-2xl bg-[#eae9e3] px-8 py-16 text-center"><h2 className="font-display text-3xl">No stories found</h2><p className="mt-2 text-muted">Try another search term.</p></div>}
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-9 sm:px-8">
        <div className="mb-7 flex items-end justify-between border-b border-line pb-4">
          <div><p className="eyebrow">Good stories, clearly told</p><h2 className="mt-2 font-display text-3xl tracking-tight sm:text-4xl">The latest</h2></div>
          <Link to="/category/world" className="hidden items-center gap-1 text-xs font-semibold text-ink hover:text-accent sm:flex">Explore all <ArrowRight size={14} /></Link>
        </div>
        {rest.length ? <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">{rest.slice(0, 3).map((article) => <ArticleCard key={article.id} article={article} />)}</div> : <p className="py-8 text-sm text-muted">No other stories match your search.</p>}
      </section>

      <section className="mx-auto mt-16 max-w-7xl px-5 sm:px-8">
        <div className="rounded-2xl border border-line bg-white px-6 py-7 sm:px-9">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div><p className="eyebrow">Find your point of view</p><h2 className="mt-2 font-display text-2xl tracking-tight">Explore the sections</h2></div>
            <div className="flex flex-wrap gap-2">{categories.map((category) => <Link key={category} to={`/category/${category.toLowerCase()}`} className="rounded-full border border-line px-4 py-2 text-xs font-medium text-ink transition hover:border-ink hover:bg-ink hover:text-white">{category}</Link>)}</div>
          </div>
        </div>
      </section>
    </>
  )
}
