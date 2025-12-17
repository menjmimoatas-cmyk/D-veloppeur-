import { Skill, BlogPost, Project } from './types';
import { 
  Code2, 
  Server, 
  Layout, 
  Database, 
  Cpu, 
  Globe 
} from 'lucide-react';

export const SKILLS: Skill[] = [
  { name: 'React', level: 95, icon: 'atom', color: 'text-blue-400' },
  { name: 'TypeScript', level: 90, icon: 'code', color: 'text-blue-600' },
  { name: 'Node.js', level: 85, icon: 'server', color: 'text-green-500' },
  { name: 'JavaScript', level: 98, icon: 'file-json', color: 'text-yellow-400' },
  { name: 'CSS / Tailwind', level: 92, icon: 'palette', color: 'text-cyan-400' },
  { name: 'HTML', level: 100, icon: 'layout', color: 'text-orange-500' },
  { name: 'APIs & REST', level: 90, icon: 'globe', color: 'text-purple-400' },
];

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'tadber-quran',
    title: 'تطبيق "تدبر القرآن"',
    description: 'مشروع متميز يهدف إلى تيسير تدبر آيات القرآن الكريم، وتوفير أدوات تقنية حديثة للمستخدمين لقراءة وتدوين خواطرهم حول الآيات، مع واجهة مستخدم بديهية وعصرية.',
    imageUrl: 'https://placehold.co/800x600/2dd4bf/ffffff?text=Tadber+Quran',
    tags: ['React', 'Node.js', 'MongoDB', 'Islamic Tech'],
    demoUrl: '#',
    githubUrl: 'https://github.com/Moatazmenj/Tadber-Quran-.git'
  },
  {
    id: '4k-wallpaper',
    title: 'تطبيق خلفيات 4K',
    description: 'تطبيق رائع لاستعراض وتحميل خلفيات عالية الدقة (4K). يتميز بتصميم عصري (Glassmorphism)، إمكانية البحث عن الصور، وتصنيفات متعددة لتناسب جميع الأذواق.',
    imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&q=80',
    tags: ['React', 'Unsplash API', 'CSS Grid', 'Download'],
    demoUrl: '#',
    githubUrl: 'https://github.com/Moatazmenj/4k-wallpaper-.git'
  },
  {
    id: '2',
    title: 'تطبيق "مهامي" لإدارة المشاريع',
    description: 'تطبيق إنتاجية تعاوني يسمح للفرق بتنظيم المهام، وتتبع الوقت، ومشاركة الملفات في الوقت الفعلي باستخدام تقنيات WebSockets.',
    imageUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&q=80',
    tags: ['TypeScript', 'Firebase', 'Tailwind', 'Real-time'],
    demoUrl: '#',
    githubUrl: '#'
  },
  {
    id: '3',
    title: 'لوحة تحكم "داتا فيز" الذكية',
    description: 'لوحة تحكم تفاعلية لتحليل البيانات الضخمة وعرضها بأسلوب بصري جذاب. تستخدم الذكاء الاصطناعي للتنبؤ بالاتجاهات المستقبلية للمبيعات.',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    tags: ['Next.js', 'Chart.js', 'Python API', 'AI'],
    demoUrl: '#',
    githubUrl: '#'
  }
];

export const INITIAL_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'لماذا يجب عليك تعلم TypeScript في 2024',
    excerpt: 'تعتبر TypeScript من أهم الأدوات التي يجب على كل مطور ويب معرفتها لتحسين جودة الكود وتجنب الأخطاء.',
    content: `
      تعتبر TypeScript واحدة من أكثر اللغات نمواً في عالم تطوير الويب. إنها تضيف ميزات الكتابة القوية (Static Typing) إلى JavaScript، مما يجعل الكود أكثر قابلية للقراءة والصيانة.
      
      ### الفوائد الرئيسية:
      1. **اكتشاف الأخطاء مبكراً**: تساعدك TS على اكتشاف الأخطاء أثناء كتابة الكود بدلاً من وقت التشغيل.
      2. **دعم المحررات الذكي**: توفر ميزات مثل الإكمال التلقائي والتوثيق المباشر.
      3. **سهولة التعامل مع المشاريع الكبيرة**: عندما يكبر حجم المشروع، تصبح TS منقذاً حقيقياً لتنظيم البيانات والواجهات.

      إذا كنت مطور React، فإن استخدام TypeScript سيجعل مكوناتك (Components) أكثر وضوحاً وأماناً.
    `,
    date: '2024-05-15',
    tags: ['TypeScript', 'JavaScript', 'Web Dev'],
    imageUrl: 'https://picsum.photos/800/400?random=1'
  },
  {
    id: '2',
    title: 'أسرار الأداء العالي في React',
    excerpt: 'كيف تقوم بتحسين أداء تطبيقات React الخاصة بك باستخدام الممارسات الصحيحة و Hooks.',
    content: `
      أداء التطبيق هو عامل حاسم لتجربة المستخدم. في React، هناك عدة طرق لتحسين الأداء:
      
      - استخدام **React.memo** لتجنب إعادة التصيير (Re-rendering) غير الضروري.
      - استخدام **useCallback** و **useMemo** للحفاظ على ثبات الدوال والقيم المحسوبة.
      - تحميل المكونات بشكل كسول (Lazy Loading) باستخدام **React.lazy**.
      
      تذكر دائماً أن التحسين الزائد (Premature Optimization) قد يكون مضراً، لذا قم بالقياس أولاً ثم حسن الأداء.
    `,
    date: '2024-06-02',
    tags: ['React', 'Performance', 'Hooks'],
    imageUrl: 'https://picsum.photos/800/400?random=2'
  },
  {
    id: '3',
    title: 'مقدمة في Node.js وبناء واجهات برمجة التطبيقات (APIs)',
    excerpt: 'دليل سريع للبدء في عالم الخلفية (Backend) باستخدام JavaScript وبيئة تشغيل Node.js.',
    content: `
      يتيح لك Node.js استخدام JavaScript خارج المتصفح، مما يعني أنه يمكنك بناء الخادم (Server) بنفس اللغة التي تستخدمها في الواجهة الأمامية.
      
      لبناء API سريع:
      1. قم بتثبيت Express.js.
      2. حدد المسارات (Routes) الخاصة بك.
      3. اربط التطبيق بقاعدة بيانات مثل MongoDB أو PostgreSQL.
      
      Node.js يتميز بنموذج الإدخال/الإخراج غير المحجوب (Non-blocking I/O) مما يجعله سريعاً جداً للتطبيقات التي تعتمد على البيانات الحقيقية.
    `,
    date: '2024-06-20',
    tags: ['Node.js', 'Backend', 'API'],
    imageUrl: 'https://picsum.photos/800/400?random=3'
  }
];

export const APP_NAME = "المبرمج المحترف";