import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { imageUrl } from '../data'

export default function ArticleCard({ article, horizontal = false }) {
  return (
    <article className={`group ${horizontal ? 'grid gap-5 sm:grid-cols-[0.9fr_1fr] sm:items-center' : ''}`}>
      <Link to={`/article/${article.id}`} className={`image-wrap block overflow-hidden rounded-xl ${horizontal ? 'aspect-[1.45] sm:aspect-[1.15]' : 'aspect-[1.48]'}`}>
        <img src={imageUrl(article.image, 900)} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]" loading="lazy" />
      </Link>
      <div className={horizontal ? 'py-1' : 'pt-4'}>
        <div className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-accent">
          <span>{article.category}</span><span className="h-1 w-1 rounded-full bg-line" /><span className="text-muted">{article.readTime}</span>
        </div>
        <Link to={`/article/${article.id}`} className="group/title">
          <h3 className="font-display text-xl leading-[1.22] tracking-[-0.025em] text-ink transition group-hover/title:text-accent sm:text-[22px]">{article.title}</h3>
        </Link>
        <p className="mt-2 text-sm leading-6 text-muted">{article.summary}</p>
        <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-xs text-muted">
          <span>{article.author} <span className="mx-1.5 text-line">/</span> {article.date}</span>
          <Link to={`/article/${article.id}`} aria-label={`Read ${article.title}`} className="text-ink transition hover:text-accent"><ArrowUpRight size={16} /></Link>
        </div>
      </div>
    </article>
  )
}
