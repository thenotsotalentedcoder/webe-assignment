import { useParams, Link } from 'react-router-dom'

function BlogPost({ posts }) {
  const { id } = useParams()
  const post = posts.find(p => p.id === Number(id))

  if (!post) {
    return (
      <div className="min-h-screen bg-stone-50 px-6 py-10">
        <div className="max-w-2xl mx-auto">
          <Link to="/blog" className="text-sm text-slate-500 hover:text-slate-800 font-medium mb-6 inline-block">← Back to Blog</Link>
          <p className="text-stone-400">Post not found.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-stone-50 px-6 py-10">
      <div className="max-w-2xl mx-auto">
        <Link to="/blog" className="text-sm text-slate-500 hover:text-slate-800 font-medium mb-6 inline-block">← Back to Blog</Link>
        <article>
          <div className="flex gap-3 text-xs text-stone-400 font-medium mb-4">
            <span>{post.author}</span>
            <span>·</span>
            <span>{post.date}</span>
          </div>
          <h1 className="text-3xl font-extrabold text-stone-900 mb-4 leading-tight tracking-tight">{post.title}</h1>
          <p className="text-base text-stone-600 border-l-4 border-amber-400 pl-4 mb-6 leading-relaxed italic">{post.summary}</p>
          <p className="text-sm text-stone-700 leading-loose">{post.content}</p>
        </article>
      </div>
    </div>
  )
}

export default BlogPost
