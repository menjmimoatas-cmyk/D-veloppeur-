import React from 'react';
import { Project } from '../types';
import { Github, ExternalLink, Code2 } from 'lucide-react';

interface ProjectsProps {
  projects: Project[];
}

export const ProjectsList: React.FC<ProjectsProps> = ({ projects }) => {
  return (
    <div className="space-y-12">
      <div className="text-center mb-16 relative">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-secondary/20 blur-[80px] rounded-full -z-10"></div>
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
          Featured <span className="text-gradient">Projects</span>
        </h2>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          A selection of applications and websites that I have recently developed.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <div 
            key={project.id} 
            className="group relative glass-card rounded-3xl overflow-hidden hover:-translate-y-2 transition-transform duration-500 animate-fade-in-up"
            style={{ animationDelay: `${index * 150}ms` }}
          >
            {/* Image Section */}
            <div className="relative h-64 overflow-hidden">
              <div className="absolute inset-0 bg-darker/20 group-hover:bg-transparent transition-colors z-10"></div>
              <img 
                src={project.imageUrl} 
                alt={project.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              
              {/* Overlay Links */}
              <div className="absolute inset-0 bg-darker/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 flex items-center justify-center gap-4 backdrop-blur-sm">
                {project.demoUrl && project.demoUrl !== '#' && (
                  <a 
                    href={project.demoUrl} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-white text-darker rounded-full hover:bg-primary hover:text-white transition-all transform hover:scale-110 shadow-lg"
                    title="Live Demo"
                  >
                    <ExternalLink size={24} />
                  </a>
                )}
                {project.githubUrl && (
                  <a 
                    href={project.githubUrl} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-darker text-white border border-white/20 rounded-full hover:bg-white hover:text-darker transition-all transform hover:scale-110 shadow-lg"
                    title="View Code"
                  >
                    <Github size={24} />
                  </a>
                )}
              </div>
            </div>

            {/* Content Section */}
            <div className="p-8">
              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-gray-400 mb-6 leading-relaxed">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                {project.tags.map(tag => (
                  <span 
                    key={tag} 
                    className="flex items-center gap-1 text-xs font-bold px-3 py-1 rounded-lg bg-white/5 text-secondary border border-white/10"
                  >
                    <Code2 size={12} />
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};