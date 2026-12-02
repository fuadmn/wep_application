import { ArrowLeft, ArrowUpRight, Bookmark, Clock3, Share2 } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { useState } from 'react'
import ArticleCard from '../components/ArticleCard'
import { articles, imageUrl } from '../data'

export default function ArticlePage() {
  const { id } = useParams()
  const article = articles.find((item) => item.id === id)
  const [saved, setSaved] = useState(false)
  const [copied, setCopied] = useState(false)

  if (!article) return <main className="page-shell py-24 text-center"><p className="eyebrow">404 · Story not found</p><h1 className="mt-3 font-display text-4xl">This story is no longer here.</h1><Link to="/" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent"><ArrowLeft size={15} /> Back to the latest</Link></main>

  const related = articles.filter((item) => item.id !== article.id).slice(0, 2)
  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch (error) {
      window.alert('Unable to copy the link. Please copy it from your browser address bar.')
    }
  }

  return (
    <main className="page-shell pt-9">
      <Link to={`/category/${article.category.toLowerCase()}`} className="inline-flex items-center gap-2 text-xs font-semibold text-muted transition hover:text-accent"><ArrowLeft size={14} /> {article.category}</Link>
      <article className="mx-auto max-w-4xl">
        <div className="mt-7 text-center">
          <span className="eyebrow text-accent">{article.category} <span className="mx-2 text-line">/</span> The Daily Signal</span>
          <h1 className="mx-auto mt-4 max-w-3xl font-display text-4xl leading-[1.08] tracking-[-0.04em] sm:text-6xl">{article.title}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg">{article.summary}</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs text-muted">
            <span className="font-semibold text-ink">{article.author}</span><span className="text-line">/</span><span>{article.date}</span><span className="flex items-center gap-1"><Clock3 size={13} /> {article.readTime}</span>
          </div>
          <div className="mt-5 flex justify-center gap-2">
            <button onClick={() => setSaved(!saved)} className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition ${saved ? 'border-ink bg-ink text-white' : 'border-line text-muted hover:border-ink hover:text-ink'}`}><Bookmark size={14} fill={saved ? 'currentColor' : 'none'} /> {saved ? 'Saved' : 'Save story'}</button>
            <button onClick={share} className="inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-2 text-xs font-medium text-muted transition hover:border-ink hover:text-ink"><Share2 size={14} /> {copied ? 'Link copied' : 'Share'}</button>
          </div>
        </div>
        <figure className="mt-8 overflow-hidden rounded-2xl">
          <img src={imageUrl(article.image, 1600)} alt="" className="aspect-[1.8] w-full object-cover" />
          <figcaption className="mt-2 text-right text-[10px] text-muted">A view into the stories shaping our world.</figcaption>
        </figure>
        <div className="article-copy mx-auto mt-9 max-w-2xl">
          <p className="article-lead">{article.summary} It is a shift that has been building quietly for years, shaped by local voices and a new sense of possibility.</p>
          <p>Across communities, people are asking a familiar question in a different way: what would it look like to put people first? The answers are rarely simple. But a growing number of leaders, researchers, and residents are finding common ground in practical, thoughtful change.</p>
          <h2>A different way of looking at the story</h2>
          <p>For those closest to the issue, the details matter. Small experiments are offering useful lessons, helping teams learn what works before bringing promising ideas to a wider audience. The approach is less about a single breakthrough and more about paying attention over time.</p>
          <blockquote>“The most meaningful progress often starts with listening to the people who live with the problem every day.”</blockquote>
          <p>That perspective is changing the conversation. Rather than waiting for perfect answers, more people are willing to test, learn, and adapt together. The results are still unfolding, but the direction is clear: patient collaboration can make complicated challenges feel more possible.</p>
          <p>It is a story worth following—not because it offers an easy fix, but because it shows what can happen when curiosity meets commitment.</p>
        </div>
        <div className="mx-auto mt-9 flex max-w-2xl items-center justify-between border-y border-line py-5">
          <div><p className="text-xs font-semibold text-ink">Written by {article.author}</p><p className="mt-1 text-xs text-muted">Reporting on the ideas shaping tomorrow.</p></div>
          <Link to="/signup" className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent">Follow the story <ArrowUpRight size={14} /></Link>
        </div>
      </article>
      <section className="mt-14 border-t border-line pt-8">
        <div className="mb-6 flex items-end justify-between"><div><p className="eyebrow">Keep exploring</p><h2 className="mt-2 font-display text-3xl">More stories for you</h2></div><Link to="/" className="hidden text-xs font-semibold text-ink hover:text-accent sm:block">All stories</Link></div>
        <div className="grid gap-6 sm:grid-cols-2">{related.map((item) => <ArticleCard key={item.id} article={item} horizontal />)}</div>
      </section>
    </main>
  )
}
