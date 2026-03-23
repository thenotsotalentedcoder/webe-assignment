import { Link } from 'react-router-dom'

function BlogList({ posts }) {
  return (
    <div className="min-h-screen bg-stone-50 px-6 py-10">
      <div className="max-w-2xl mx-auto">
        <Link to="/" className="text-sm text-slate-500 hover:text-slate-800 font-medium mb-6 inline-block">← Home</Link>
        <h1 className="text-4xl font-extrabold text-stone-900 mb-8 tracking-tight">Blog</h1>
        <div className="flex flex-col gap-5">
          {posts.map(post => (
            <div key={post.id} className="bg-white border border-stone-200 rounded-2xl p-6 hover:shadow-md transition">
              <div className="flex gap-3 text-xs text-stone-400 font-medium mb-3">
                <span>{post.author}</span>
                <span>·</span>
                <span>{post.date}</span>
              </div>
              <h2 className="text-lg font-extrabold text-stone-900 mb-2 leading-snug">{post.title}</h2>
              <p className="text-sm text-stone-500 mb-4 leading-relaxed">{post.summary}</p>
              <Link to={`/blog/${post.id}`} className="text-sm text-amber-600 font-bold hover:underline">
                Read More →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default BlogList
