import React from 'react';
import { SKILLS } from '../constants';
import { Code2, ChevronDown, ArrowRight, Globe } from 'lucide-react';

const SkillIcon = ({ name, className }: { name: string; className?: string }) => {
  switch (name) {
    case 'React':
      return (
        <svg viewBox="-11.5 -10.23174 23 20.46348" fill="currentColor" className={className}>
          <circle cx="0" cy="0" r="2.05" fill="currentColor"/>
          <g stroke="currentColor" strokeWidth="1" fill="none">
            <ellipse rx="11" ry="4.2"/>
            <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
            <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
          </g>
        </svg>
      );
    case 'TypeScript':
      return (
        <svg viewBox="0 0 32 32" fill="currentColor" className={className}>
            <rect x="2" y="2" width="28" height="28" rx="4" stroke="currentColor" strokeWidth="2" fill="none" />
            <text x="17" y="21" fontFamily="sans-serif" fontSize="12" fontWeight="900" textAnchor="middle" fill="currentColor">TS</text>
        </svg>
      );
    case 'JavaScript':
      return (
        <svg viewBox="0 0 32 32" fill="currentColor" className={className}>
            <rect x="2" y="2" width="28" height="28" rx="4" stroke="currentColor" strokeWidth="2" fill="none" />
            <text x="17" y="21" fontFamily="sans-serif" fontSize="12" fontWeight="900" textAnchor="middle" fill="currentColor">JS</text>
        </svg>
      );
    case 'Node.js':
      return (
        <svg viewBox="0 0 32 32" fill="currentColor" className={className}>
          <path d="M16 3l-13 7.5v15l13 7.5 13-7.5v-15l-13-7.5z" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="16" cy="16" r="4" fill="currentColor" />
        </svg>
      );
    case 'HTML':
      return (
        <svg viewBox="0 0 32 32" fill="currentColor" className={className}>
          <path d="M5 2l2 24 9 4 9-4 2-24H5z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
          <path d="M10 10h12 M10 16h12 M13 22l3 1 3-1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'CSS / Tailwind':
      return (
        <svg viewBox="0 0 32 32" fill="currentColor" className={className}>
          <path d="M5 2l2 24 9 4 9-4 2-24H5z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
           <path d="M16 8l-4 12h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      );
    case 'APIs & REST':
        return <Globe className={className} />;
    default:
      return <Code2 className={className} />;
  }
};

export const Hero: React.FC = () => {
  // Duplicate skills 4 times to ensure seamless scrolling loop on wide screens
  const marqueeSkills = [...SKILLS, ...SKILLS, ...SKILLS, ...SKILLS];

  return (
    <div className="relative flex flex-col items-center justify-center min-h-[80vh] text-center overflow-hidden py-20">
      
      {/* Animated Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[10%] left-[20%] w-72 h-72 bg-purple-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
        <div className="absolute top-[10%] right-[20%] w-72 h-72 bg-blue-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-[20%] left-[50%] -translate-x-1/2 w-72 h-72 bg-emerald-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150"></div>
      </div>

      <div className="relative z-10 space-y-8 w-full px-4 animate-fade-in-up">
        
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-primary/20 text-primary text-sm font-medium mb-4 shadow-[0_0_20px_rgba(59,130,246,0.2)]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Available for Freelance
          </div>
          
          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight tracking-tight">
            I turn ideas into <br />
            <span className="text-gradient">
              stunning digital reality
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            I am a Full Stack developer specializing in building modern, fast, and interactive web applications. I combine the beauty of design with the power of performance.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <button 
              onClick={() => document.getElementById('latest-posts')?.scrollIntoView({behavior: 'smooth'})}
              className="group relative px-8 py-4 bg-gradient-to-r from-primary to-accent rounded-xl font-bold text-white shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:scale-105 transition-all duration-300 overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                Browse my work
                <ArrowRight className="group-hover:-translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            </button>
            
            <a 
              href="mailto:menjmimoatas@gmail.com"
              className="px-8 py-4 rounded-xl font-bold text-white glass hover:bg-white/5 transition-all duration-300 border border-white/10 hover:border-white/20 flex items-center justify-center"
            >
              Contact me
            </a>
          </div>
        </div>

        {/* Scrolling Skills Section */}
        <div className="pt-20 w-full">
          <p className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-8">Technologies I use</p>
          
          {/* 
            Container for the marquee.
            dir="ltr" ensures the items are laid out horizontally [1][2][3] so they scroll naturally 
            from Right to Left when we translate X negatively.
          */}
          <div className="w-full overflow-hidden border-y border-white/5 bg-white/5 backdrop-blur-sm" dir="ltr">
            <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
              {marqueeSkills.map((skill, idx) => (
                <div 
                  key={`${skill.name}-${idx}`} 
                  className="mx-6 md:mx-10 py-6 group flex flex-col items-center gap-3 cursor-default transition-all duration-300 hover:scale-110"
                >
                  <div className={`text-4xl md:text-5xl ${skill.color} filter drop-shadow-lg`}>
                     <SkillIcon name={skill.name} className="w-12 h-12 md:w-14 md:h-14" /> 
                  </div>
                  <span className="text-sm font-bold text-gray-400 group-hover:text-white transition-colors whitespace-nowrap">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-gray-600">
        <ChevronDown size={24} />
      </div>
    </div>
  );
};