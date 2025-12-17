import React from 'react';
import { PageView } from '../types';
import { Terminal, BookOpen, User, PenTool, Layout as LayoutIcon, Github, Twitter, Linkedin, Briefcase } from 'lucide-react';
import { APP_NAME } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  currentPage: PageView;
  onNavigate: (page: PageView) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, currentPage, onNavigate }) => {
  return (
    <div className="min-h-screen bg-darker text-gray-100 font-sans flex flex-col selection:bg-primary/30 selection:text-primary-100">
      {/* Navbar */}
      <nav className="sticky top-4 z-50 mx-4 md:mx-auto max-w-7xl rounded-2xl glass shadow-lg shadow-black/20 mt-4 transition-all duration-300">
        <div className="px-6 py-3 flex justify-between items-center">
          <div 
            className="flex items-center gap-2 text-xl font-bold text-white cursor-pointer group"
            onClick={() => onNavigate(PageView.HOME)}
          >
            <div className="p-2 bg-gradient-to-br from-primary to-accent rounded-lg shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
              <Terminal className="w-5 h-5 text-white" />
            </div>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 group-hover:to-white transition-all">
              {APP_NAME}
            </span>
          </div>

          <div className="hidden md:flex gap-1 items-center bg-white/5 p-1 rounded-full border border-white/5">
            <NavButton 
              active={currentPage === PageView.HOME} 
              onClick={() => onNavigate(PageView.HOME)}
              icon={<User size={16} />}
              label="Home"
            />
            <NavButton 
              active={currentPage === PageView.PROJECTS} 
              onClick={() => onNavigate(PageView.PROJECTS)}
              icon={<Briefcase size={16} />}
              label="Projects"
            />
            <NavButton 
              active={currentPage === PageView.BLOG || currentPage === PageView.POST_DETAILS} 
              onClick={() => onNavigate(PageView.BLOG)}
              icon={<BookOpen size={16} />}
              label="Blog"
            />
            <NavButton 
              active={currentPage === PageView.ADMIN} 
              onClick={() => onNavigate(PageView.ADMIN)}
              icon={<PenTool size={16} />}
              label="AI Editor"
            />
          </div>

          <div className="flex items-center gap-4 text-gray-400">
            <div className="hidden md:flex gap-3 pr-4 border-r border-white/10">
               <SocialIcon icon={<Github size={18} />} />
               <SocialIcon icon={<Twitter size={18} />} />
               <SocialIcon icon={<Linkedin size={18} />} />
            </div>
            {/* Mobile Menu Icon */}
            <div className="md:hidden p-2 hover:bg-white/10 rounded-lg cursor-pointer text-white">
              <LayoutIcon />
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow w-full max-w-7xl mx-auto px-4 py-8 mt-4">
        {children}
      </main>

      {/* Footer */}
      <footer className="relative mt-20 border-t border-white/5 bg-darker pt-16 pb-8">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
        <div className="container mx-auto px-4 text-center">
          <div className="mb-8 flex justify-center items-center gap-2 text-2xl font-bold text-white">
             <Terminal className="text-primary" />
             <span>{APP_NAME}</span>
          </div>
          <p className="text-gray-500 mb-6 max-w-md mx-auto">
            A personal website and technical blog aimed at sharing knowledge and experience in the field of web development and artificial intelligence.
          </p>
        </div>
      </footer>
    </div>
  );
};

const NavButton: React.FC<{active: boolean; onClick: () => void; icon: React.ReactNode; label: string}> = ({
  active, onClick, icon, label
}) => (
  <button 
    onClick={onClick}
    className={`flex items-center gap-2 px-5 py-2 rounded-full transition-all duration-300 text-sm font-medium relative overflow-hidden group ${
      active 
        ? 'text-white shadow-md' 
        : 'text-gray-400 hover:text-white hover:bg-white/5'
    }`}
  >
    {active && (
      <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-100 rounded-full -z-10"></div>
    )}
    <span className="relative z-10 flex items-center gap-2">
      {icon}
      <span>{label}</span>
    </span>
  </button>
);

const SocialIcon: React.FC<{icon: React.ReactNode}> = ({ icon }) => (
  <a href="#" className="hover:text-white hover:scale-110 transition-all duration-300">
    {icon}
  </a>
);