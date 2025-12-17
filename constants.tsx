import { Skill, BlogPost, Project } from './types';

export const SKILLS: Skill[] = [
  { name: 'React', level: 95, color: 'text-blue-400' },
  { name: 'TypeScript', level: 90, color: 'text-blue-600' },
  { name: 'Node.js', level: 85, color: 'text-green-500' },
  { name: 'JavaScript', level: 98, color: 'text-yellow-400' },
  { name: 'CSS / Tailwind', level: 92, color: 'text-cyan-400' },
  { name: 'HTML', level: 100, color: 'text-orange-500' },
  { name: 'APIs & REST', level: 90, color: 'text-purple-400' },
];

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'tadber-quran',
    title: '"Tadabbur Al-Quran" Application',
    description: 'A unique project aimed at facilitating the contemplation of Quranic verses and providing modern technical tools for users to read and record their thoughts on the verses, with an intuitive and modern user interface.',
    imageUrl: 'https://placehold.co/800x600/2dd4bf/ffffff?text=Tadber+Quran',
    tags: ['React', 'Node.js', 'MongoDB', 'Islamic Tech'],
    demoUrl: '#',
    githubUrl: 'https://github.com/Moatazmenj/Tadber-Quran-.git'
  },
  {
    id: '4k-wallpaper',
    title: '4K Wallpapers App',
    description: 'A wonderful application for browsing and downloading high-resolution (4K) wallpapers. It features a modern design (Glassmorphism), the ability to search for images, and multiple categories to suit all tastes.',
    imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&q=80',
    tags: ['React', 'Unsplash API', 'CSS Grid', 'Download'],
    demoUrl: '#',
    githubUrl: 'https://github.com/Moatazmenj/4k-wallpaper-.git'
  },
  {
    id: '2',
    title: '"My Tasks" Project Management App',
    description: 'A collaborative productivity application that allows teams to organize tasks, track time, and share files in real-time using WebSocket technologies.',
    imageUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&q=80',
    tags: ['TypeScript', 'Firebase', 'Tailwind', 'Real-time'],
    demoUrl: '#',
    githubUrl: '#'
  },
  {
    id: '3',
    title: '"DataViz" Smart Dashboard',
    description: 'An interactive dashboard for analyzing and visualizing big data in an attractive visual style. It uses artificial intelligence to predict future sales trends.',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    tags: ['Next.js', 'Chart.js', 'Python API', 'AI'],
    demoUrl: '#',
    githubUrl: '#'
  }
];

export const INITIAL_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'Why you should learn TypeScript in 2024',
    excerpt: 'TypeScript is one of the most important tools every web developer should know to improve code quality and prevent errors.',
    content: `
      TypeScript is one of the fastest-growing languages in the world of web development. It adds strong typing features (Static Typing) to JavaScript, making the code more readable and maintainable.
      
      ### Key benefits:
      1. **Early error detection**: TS helps you find errors while writing code, not at runtime.
      2. **Smart editor support**: Provides features like autocomplete and live documentation.
      3. **Ease of handling large projects**: As the project size grows, TS becomes a real savior for organizing data and interfaces.

      If you are a React developer, using TypeScript will make your Components clearer and more secure.
    `,
    date: '2024-05-15',
    tags: ['TypeScript', 'JavaScript', 'Web Dev'],
    imageUrl: 'https://picsum.photos/800/400?random=1'
  },
  {
    id: '2',
    title: 'Secrets of High Performance in React',
    excerpt: 'How to improve the performance of your React applications using best practices and Hooks.',
    content: `
      Application performance is a critical factor for user experience. In React, there are several ways to improve performance:
      
      - Using **React.memo** to avoid unnecessary re-renders.
      - Using **useCallback** and **useMemo** to maintain the stability of functions and computed values.
      - Lazy loading components with **React.lazy**.
      
      Always remember that premature optimization can be harmful, so measure first, then improve performance.
    `,
    date: '2024-06-02',
    tags: ['React', 'Performance', 'Hooks'],
    imageUrl: 'https://picsum.photos/800/400?random=2'
  },
  {
    id: '3',
    title: 'Introduction to Node.js and Building APIs',
    excerpt: 'A quick guide to getting started in the backend world using JavaScript and the Node.js runtime environment.',
    content: `
      Node.js allows you to use JavaScript outside of the browser, meaning you can build the server with the same language you use on the front end.
      
      To build a fast API:
      1. Install Express.js.
      2. Define your routes.
      3. Connect the application to a database like MongoDB or PostgreSQL.
      
      Node.js features a non-blocking I/O model, making it very fast for applications that rely on real-time data.
    `,
    date: '2024-06-20',
    tags: ['Node.js', 'Backend', 'API'],
    imageUrl: 'https://picsum.photos/800/400?random=3'
  }
];

export const APP_NAME = "The Professional Programmer";