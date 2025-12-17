import React, { useState } from 'react';
import { generateBlogPost } from '../services/geminiService';
import { BlogPost } from '../types';
import { Sparkles, Save, Loader2 } from 'lucide-react';

interface AdminPanelProps {
  onAddPost: (post: BlogPost) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ onAddPost }) => {
  const [topic, setTopic] = useState('');
  const [generatedContent, setGeneratedContent] = useState('');
  const [title, setTitle] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!topic) return;
    
    setIsLoading(true);
    setError('');
    setGeneratedContent('');
    
    try {
      const content = await generateBlogPost(topic);
      setGeneratedContent(content);
      // Auto set title from topic for convenience
      setTitle(topic);
    } catch (err) {
      setError('Failed to generate content. Please check your API key and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = () => {
    if (!title || !generatedContent) return;

    const newPost: BlogPost = {
      id: Date.now().toString(),
      title,
      content: generatedContent,
      excerpt: generatedContent.substring(0, 150) + '...',
      date: new Date().toISOString().split('T')[0],
      tags: ['AI Generated', 'Tech'],
      imageUrl: `https://picsum.photos/800/400?random=${Date.now()}`
    };

    onAddPost(newPost);
    // Reset form
    setTopic('');
    setTitle('');
    setGeneratedContent('');
    alert('Post published successfully!');
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-card p-8 rounded-2xl border border-white/10 shadow-xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-purple-500/20 rounded-lg text-purple-400">
            <Sparkles size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-bold">AI Editor</h2>
            <p className="text-gray-400 text-sm">Use Gemini to generate professional tech articles in seconds</p>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Article Title or Topic</label>
            <div className="flex gap-4">
              <input 
                type="text" 
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., Explain React Hooks for beginners"
                className="flex-grow bg-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
              />
              <button 
                onClick={handleGenerate}
                disabled={isLoading || !topic}
                className="bg-gradient-to-r from-purple-600 to-primary px-6 py-3 rounded-lg font-bold text-white shadow-lg shadow-purple-900/20 hover:shadow-purple-900/40 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 whitespace-nowrap"
              >
                {isLoading ? <Loader2 className="animate-spin" /> : <Sparkles size={18} />}
                Generate Content
              </button>
            </div>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-lg text-sm">
              {error}
            </div>
          )}

          {generatedContent && (
            <div className="space-y-4 animate-fade-in">
               <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Final Article Title</label>
                <input 
                  type="text" 
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-secondary focus:border-transparent outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Generated Content (Markdown)</label>
                <textarea 
                  value={generatedContent}
                  onChange={(e) => setGeneratedContent(e.target.value)}
                  className="w-full h-96 bg-dark border border-white/10 rounded-lg px-4 py-3 text-gray-300 font-mono text-sm focus:ring-2 focus:ring-secondary focus:border-transparent outline-none resize-none"
                />
              </div>

              <div className="flex justify-end pt-4">
                <button 
                  onClick={handleSave}
                  className="bg-secondary text-darker font-bold px-8 py-3 rounded-lg hover:bg-emerald-400 transition-colors flex items-center gap-2 shadow-lg shadow-secondary/20"
                >
                  <Save size={18} />
                  Publish to Blog
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
