import React from 'react';
import { BlogPost } from '../types';
import { Calendar, ArrowLeft, Clock, Tag } from 'lucide-react';

interface BlogListProps {
  posts: BlogPost[];
  onReadPost: (post: BlogPost) => void;
}

export const BlogList: React.FC<BlogListProps> = ({ posts, onReadPost }) => {
  return (
    <div className="space-y-12">
      <div className="text-center mb-16 relative">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-primary/20 blur-[80px] rounded-full -z-10"></div>
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
          Latest <span className="text-gradient">Articles</span>
        </h2>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Deep thoughts, technical tutorials, and personal experiences in the world of programming.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post, index) => (
          <article 
            key={post.id} 
            className="group glass-card rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 flex flex-col h-full hover:-translate-y-2 animate-fade-in-up"
            style={{ animationDelay: `${index * 150}ms` }}
          >
            <div className="relative h-56 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-darker via-transparent to-transparent z-10 opacity-80"></div>
              <img 
                src={post.imageUrl} 
                alt={post.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
              />
              <div className="absolute bottom-4 right-4 z-20 flex flex-wrap gap-2">
                {post.tags.slice(0, 2).map(tag => (
                  <span key={tag} className="text-[10px] font-bold px-2 py-1 rounded-full bg-primary/80 backdrop-blur-md text-white border border-primary/30">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="p-6 flex-grow flex flex-col relative z-20">
              <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
                <span className="flex items-center gap-1">
                  <Calendar size={12} className="text-secondary" />
                  {post.date}
                </span>
                <span className="w-1 h-1 bg-gray-600 rounded-full"></span>
                <span className="flex items-center gap-1">
                  <Clock size={12} className="text-purple-400" />
                  5 min read
                </span>
              </div>
              
              <h3 
                className="text-xl font-bold mb-3 text-gray-100 group-hover:text-primary transition-colors cursor-pointer leading-relaxed" 
                onClick={() => onReadPost(post)}
              >
                {post.title}
              </h3>
              
              <p className="text-gray-400 text-sm mb-6 line-clamp-3 flex-grow leading-loose">
                {post.excerpt}
              </p>
              
              <div className="mt-auto pt-4 border-t border-white/5 flex justify-between items-center">
                <button 
                  onClick={() => onReadPost(post)}
                  className="text-white text-sm font-bold flex items-center gap-2 group/btn hover:text-primary transition-colors"
                >
                  Read Article
                  <ArrowLeft size={16} className="group-hover/btn:-translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

interface BlogPostDetailProps {
  post: BlogPost;
  onBack: () => void;
}

export const BlogPostDetail: React.FC<BlogPostDetailProps> = ({ post, onBack }) => {
  return (
    <div className="max-w-4xl mx-auto animate-fade-in-up">
      <button 
        onClick={onBack}
        className="mb-8 flex items-center gap-2 text-gray-400 hover:text-white hover:bg-white/5 px-4 py-2 rounded-full transition-all w-fit"
      >
        <ArrowLeft size={18} />
        <span>Back to Articles</span>
      </button>

      <article className="glass-card rounded-[2rem] p-8 md:p-12 shadow-2xl overflow-hidden relative">
        {/* Background gradient blob */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 blur-[100px] rounded-full pointer-events-none"></div>

        <header className="mb-10 border-b border-white/5 pb-10 relative z-10">
          <div className="flex flex-wrap gap-2 mb-6">
            {post.tags.map(tag => (
              <span key={tag} className="flex items-center gap-1 text-sm px-4 py-1.5 rounded-full bg-white/5 text-gray-300 border border-white/10 hover:border-primary/50 transition-colors">
                <Tag size={12} />
                {tag}
              </span>
            ))}
          </div>
          <h1 className="text-3xl md:text-5xl font-bold mb-6 leading-tight text-white">
            {post.title}
          </h1>
          <div className="flex items-center gap-4 text-gray-400 text-sm">
            <span className="flex items-center gap-2 px-3 py-1 rounded-full bg-dark/50 border border-white/5">
              <Calendar size={14} className="text-secondary" />
              {post.date}
            </span>
            <span className="text-gray-600">|</span>
            <span className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center text-[10px] text-white font-bold">A</span>
              The Professional Programmer
            </span>
          </div>
        </header>

        <div className="prose prose-invert prose-lg max-w-none prose-headings:text-white prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-img:rounded-2xl prose-strong:text-white prose-code:text-accent prose-pre:bg-darker prose-pre:border prose-pre:border-white/10">
          {post.content.split('\n').map((line, idx) => (
             <p key={idx} className="mb-6 text-gray-300 leading-8">
               {line}
             </p>
          ))}
        </div>
      </article>
    </div>
  );
};
