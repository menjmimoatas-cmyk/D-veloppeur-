import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { Hero } from './components/Hero';
import { BlogList, BlogPostDetail } from './components/Blog';
import { ProjectsList } from './components/Projects';
import { AdminPanel } from './components/AdminPanel';
import { PageView, BlogPost } from './types';
import { INITIAL_POSTS, INITIAL_PROJECTS } from './constants';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageView>(PageView.HOME);
  const [posts, setPosts] = useState<BlogPost[]>(INITIAL_POSTS);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  const handleNavigate = (page: PageView) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const handleReadPost = (post: BlogPost) => {
    setSelectedPost(post);
    handleNavigate(PageView.POST_DETAILS);
  };

  const handleAddPost = (post: BlogPost) => {
    setPosts([post, ...posts]);
    handleNavigate(PageView.BLOG);
  };

  const renderContent = () => {
    switch (currentPage) {
      case PageView.HOME:
        return (
          <div className="space-y-32">
            <Hero />
            {/* Show top 2 projects on Home */}
            <ProjectsList projects={INITIAL_PROJECTS.slice(0, 2)} />
            <div id="latest-posts">
              <BlogList posts={posts.slice(0, 3)} onReadPost={handleReadPost} />
            </div>
          </div>
        );
      case PageView.PROJECTS:
        return <ProjectsList projects={INITIAL_PROJECTS} />;
      case PageView.BLOG:
        return <BlogList posts={posts} onReadPost={handleReadPost} />;
      case PageView.POST_DETAILS:
        return selectedPost ? (
          <BlogPostDetail post={selectedPost} onBack={() => handleNavigate(PageView.BLOG)} />
        ) : (
          <BlogList posts={posts} onReadPost={handleReadPost} />
        );
      case PageView.ADMIN:
        return <AdminPanel onAddPost={handleAddPost} />;
      default:
        return <Hero />;
    }
  };

  return (
    <Layout currentPage={currentPage} onNavigate={handleNavigate}>
      {renderContent()}
    </Layout>
  );
};

export default App;