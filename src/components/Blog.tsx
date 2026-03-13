const blogPosts = [
  {
    date: "April 12, 2024",
    title: "How to start your career as film director in 2024",
    excerpt: "Essential tips and insights for aspiring filmmakers looking to break into the industry.",
    author: "Sophie Moore",
    tag: "Articles"
  },
  {
    date: "April 10, 2023",
    title: "How to remove audio background noise easily",
    excerpt: "Professional techniques for cleaning up audio in post-production workflows.",
    author: "John Carter",
    tag: "Production"
  },
  {
    date: "April 10, 2023",
    title: "What do you need to start color grading professionally?",
    excerpt: "A comprehensive guide to the tools and skills needed for professional color grading.",
    author: "John Carter",
    tag: "Tips"
  }
];

export default function Blog() {
  return (
    <section id="blog" className="py-32 px-8 bg-black">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
          <div className="max-w-2xl">
            <h2 className="text-5xl font-bold uppercase tracking-tighter mb-8">Our Blog</h2>
            <p className="text-sm text-gray-400 max-w-lg font-light">
              Insights, tips, and stories from the world of video production and filmmaking.
            </p>
          </div>
          <a className="flex items-center gap-2 group text-xs font-bold uppercase tracking-widest pb-2 border-b border-transparent hover:border-white transition-all" href="#">
            More Blog Posts
            <span className="material-symbols-outlined text-sm group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">north_east</span>
          </a>
        </div>
        <div className="flex flex-col divide-y divide-white/10">
          {blogPosts.map((post, index) => (
            <div key={index} className="py-16 group cursor-pointer flex items-start gap-12">
              <div className="w-32 flex-shrink-0">
                <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block mb-1">
                  Date
                </span>
                <span className="text-xs uppercase font-bold">{post.date}</span>
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-3xl font-bold uppercase tracking-tighter leading-none group-hover:text-gray-400 transition-colors">
                    {post.title}
                  </h3>
                  <span className="material-symbols-outlined text-3xl opacity-20 group-hover:opacity-100 transition-opacity">north_east</span>
                </div>
                <p className="text-xs text-gray-400 font-light max-w-2xl leading-relaxed mb-8">
                  {post.excerpt}
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-gray-700"></div>
                  <span className="text-[10px] uppercase tracking-widest font-bold">{post.author}</span>
                </div>
              </div>
              <div className="w-32">
                <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block mb-1">
                  Tag
                </span>
                <span className="text-xs uppercase font-bold">{post.tag}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
