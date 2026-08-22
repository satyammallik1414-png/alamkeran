import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, Calendar, Share2, User } from 'lucide-react';
import { blogsData } from '../data/blogsData';
import { useToast } from '../context/ToastContext';

export const BlogDetailsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const blog = blogsData.find((b) => b.slug === slug) || blogsData[0];
  const related = blogsData.filter((b) => b.slug !== blog.slug).slice(0, 2);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast('Article link copied to clipboard!', 'success');
    }
  };

  return (
    <div className="pt-24 md:pt-32 pb-24 space-y-12">
      {/* Breadcrumb */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/blog" className="inline-flex items-center gap-2 text-xs font-semibold text-brand-muted hover:text-brand-gold transition-colors">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Articles</span>
        </Link>
      </div>

      {/* Main Article Container */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Category & Title */}
        <div className="space-y-4 text-center">
          <span className="px-3.5 py-1 bg-brand-cream border border-brand-gold/30 text-brand-darkgold font-bold text-[11px] uppercase tracking-wider rounded-full">
            {blog.category}
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-brand-text leading-tight">
            {blog.title}
          </h1>

          <div className="flex items-center justify-center gap-6 text-xs text-brand-muted pt-2 border-y border-brand-border/60 py-3">
            <span className="flex items-center gap-1.5 font-medium">
              <User className="w-3.5 h-3.5 text-brand-gold" />
              {blog.author}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-brand-gold" />
              {blog.date}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-brand-gold" />
              {blog.readTime}
            </span>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative aspect-[16/9] rounded-3xl overflow-hidden border border-brand-border shadow-luxury">
          <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
        </div>

        {/* Content Body */}
        <div
          className="prose prose-lg max-w-none text-brand-text font-sans leading-relaxed space-y-6 pt-4"
          dangerouslySetInnerHTML={{ __html: blog.content }}
        />

        {/* Action Share Bar */}
        <div className="pt-8 border-t border-brand-border flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-brand-muted uppercase">Share Article:</span>
            <button
              onClick={handleShare}
              className="p-2.5 rounded-full bg-brand-cream text-brand-text hover:bg-brand-gold hover:text-white transition-colors"
              aria-label="Share"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={() => navigate('/book')}
            className="px-6 py-2.5 bg-brand-gold text-white font-bold text-xs uppercase tracking-wider rounded-full hover:bg-brand-darkgold transition-all shadow-sm"
          >
            BOOK CONSULTATION
          </button>
        </div>
      </article>

      {/* Related Posts */}
      {related.length > 0 && (
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-brand-border pt-12 space-y-6">
          <h3 className="font-serif text-2xl font-bold text-brand-text">Related Spiritual Readings</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {related.map((r) => (
              <div
                key={r.slug}
                onClick={() => navigate(`/blog/${r.slug}`)}
                className="p-4 bg-white rounded-2xl border border-brand-border flex gap-4 items-center cursor-pointer hover:border-brand-gold transition-colors"
              >
                <img src={r.image} alt={r.title} className="w-20 h-20 rounded-xl object-cover" />
                <div>
                  <p className="text-[10px] text-brand-gold font-bold uppercase">{r.category}</p>
                  <p className="font-serif font-bold text-brand-text text-sm line-clamp-2">{r.title}</p>
                  <p className="text-[11px] text-brand-muted mt-1">{r.readTime}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
