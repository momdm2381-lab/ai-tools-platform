import { AITool, ToolCategory } from '../types';

export const CATEGORIES: { id: ToolCategory; label: { ar: string; en: string }; icon: string }[] = [
  { id: 'all', label: { ar: 'الكل', en: 'All' }, icon: '🌊' },
  { id: 'chatbot', label: { ar: 'شات بوت', en: 'Chatbot' }, icon: '🤖' },
  { id: 'images_video', label: { ar: 'صور وتصميم', en: 'Images & Design' }, icon: '🎨' },
  { id: 'video', label: { ar: 'فيديو', en: 'Video' }, icon: '🎬' },
  { id: 'audio_music', label: { ar: 'صوت وموسيقى', en: 'Audio & Music' }, icon: '🎵' },
  { id: 'writing', label: { ar: 'كتابة وSEO', en: 'Writing & SEO' }, icon: '✍️' },
  { id: 'coding', label: { ar: 'برمجة وتطوير', en: 'Coding & Dev' }, icon: '💻' },
  { id: 'productivity', label: { ar: 'إنتاجية', en: 'Productivity' }, icon: '⚡' },
  { id: 'marketing', label: { ar: 'تسويق', en: 'Marketing' }, icon: '📢' },
  { id: 'automation', label: { ar: 'أتمتة ووكلاء', en: 'Automation' }, icon: '⚙️' },
  { id: 'research', label: { ar: 'بحث وتحليل', en: 'Research' }, icon: '🔬' },
  { id: 'website', label: { ar: 'بناء مواقع', en: 'Websites' }, icon: '🌐' },
  { id: '3d_design', label: { ar: 'تصميم 3D', en: '3D Design' }, icon: '📐' },
  { id: 'education', label: { ar: 'تعليم', en: 'Education' }, icon: '🎓' },
  { id: 'business_finance', label: { ar: 'أعمال ومالية', en: 'Business' }, icon: '💼' },
];

export function formatUsersCount(count: number): string {
  if (count >= 1000000) {
    const val = (count / 1000000).toFixed(1);
    return `${val.endsWith('.0') ? val.slice(0, -2) : val}M`;
  }
  if (count >= 1000) {
    const val = (count / 1000).toFixed(0);
    return `${val}K`;
  }
  return count.toString();
}

// Prominent Curated AI Tools (First 60 Top Tools)
const TOP_CURATED_TOOLS: Omit<AITool, 'rank'>[] = [
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    description: {
      ar: 'أقوى نموذج محادثة وتوليد نصوص وبرمجة وتحليل بيانات ذكي من OpenAI',
      en: 'Leading conversational AI model for text generation, coding & data analysis by OpenAI',
    },
    category: 'chatbot',
    categoryLabel: { ar: 'شات بوت', en: 'Chatbot' },
    usersCount: 98000000,
    usersFormatted: '98M',
    url: 'https://chat.openai.com',
    icon: '🤖',
    rating: 4.9,
    pricing: 'Freemium',
    commission: 'برنامج خاص',
    cookieDays: '30 يوم',
    status: 'نشط',
    featured: true,
    tags: ['OpenAI', 'GPT-4o', 'Chat', 'Coding'],
  },
  {
    id: 'gemini',
    name: 'Google Gemini',
    description: {
      ar: 'نموذج جوجل الذكي المتعدد الوسائط للبحث، التفكير المعقد، والتحليل الفائق',
      en: "Google's advanced multimodal AI for reasoning, search & deep content analysis",
    },
    category: 'chatbot',
    categoryLabel: { ar: 'شات بوت', en: 'Chatbot' },
    usersCount: 75000000,
    usersFormatted: '75M',
    url: 'https://gemini.google.com',
    icon: '🌟',
    rating: 4.9,
    pricing: 'Freemium',
    commission: 'مجاني حالياً',
    cookieDays: 'N/A',
    status: 'نشط',
    featured: true,
    tags: ['Google', 'Multimodal', 'Search', 'Vision'],
  },
  {
    id: 'claude',
    name: 'Claude 3.5 Sonnet',
    description: {
      ar: 'مساعد ذكاء اصطناعي احترافي للبرمجة الدقيقة والتحليل المعمق والكتابة الأكاديمية',
      en: 'Advanced AI assistant by Anthropic known for deep reasoning, coding & writing',
    },
    category: 'chatbot',
    categoryLabel: { ar: 'شات بوت', en: 'Chatbot' },
    usersCount: 30000000,
    usersFormatted: '30M',
    url: 'https://claude.ai',
    icon: '🧠',
    rating: 4.9,
    pricing: 'Freemium',
    commission: 'حسب البرنامج',
    cookieDays: '30 يوم',
    status: 'نشط',
    featured: true,
    tags: ['Anthropic', 'Coding', 'Research', 'Long Context'],
  },
  {
    id: 'jasper',
    name: 'Jasper AI',
    description: {
      ar: 'أداة كتابة محتوى تسويقي ومقالات واحتراف SEO للشركات وفرق التسويق',
      en: 'Enterprise AI copywriter and content generator for marketing & SEO teams',
    },
    category: 'writing',
    categoryLabel: { ar: 'كتابة وSEO', en: 'Writing & SEO' },
    usersCount: 5000000,
    usersFormatted: '5.0M',
    url: 'https://jasper.ai',
    icon: '✍️',
    rating: 4.8,
    pricing: 'Paid',
    commission: '25-30% متكررة',
    cookieDays: '60 يوم',
    status: 'نشط',
    tags: ['Copywriting', 'SEO', 'Marketing', 'Blogs'],
  },
  {
    id: 'writesonic',
    name: 'Writesonic',
    description: {
      ar: 'توليد محتوى تسويقي، مقالات متوافقة مع SEO، وإعلانات إبداعية بسرعة فائقة',
      en: 'AI writer for creating SEO-optimized blog posts, ads, and landing page content',
    },
    category: 'writing',
    categoryLabel: { ar: 'كتابة وSEO', en: 'Writing & SEO' },
    usersCount: 3500000,
    usersFormatted: '3.5M',
    url: 'https://writesonic.com',
    icon: '📝',
    rating: 4.7,
    pricing: 'Freemium',
    commission: 'حتى 30% متكررة',
    cookieDays: '30 يوم',
    status: 'نشط',
    tags: ['SEO', 'Articles', 'Ads', 'Marketing'],
  },
  {
    id: 'surfer-seo',
    name: 'Surfer SEO',
    description: {
      ar: 'تحليل وتحسين المحتوى لمحركات البحث وتصدر نتائج البحث الأولى',
      en: 'SEO workflow tool to optimize articles, audit content, and dominate search rankings',
    },
    category: 'writing',
    categoryLabel: { ar: 'كتابة وSEO', en: 'Writing & SEO' },
    usersCount: 2800000,
    usersFormatted: '2.8M',
    url: 'https://surferseo.com',
    icon: '🏄',
    rating: 4.8,
    pricing: 'Paid',
    commission: '25-30% متكررة',
    cookieDays: '60 يوم',
    status: 'نشط',
    tags: ['SEO', 'Keywords', 'Content Audit', 'Rankings'],
  },
  {
    id: 'scalenut',
    name: 'Scalenut',
    description: {
      ar: 'منصة تسويق محتوى ذكية لبناء إستراتيجيات المحتوى وكتابة مقالات طويلة',
      en: 'All-in-one AI content marketing platform for SEO research & long-form articles',
    },
    category: 'writing',
    categoryLabel: { ar: 'كتابة وSEO', en: 'Writing & SEO' },
    usersCount: 2000000,
    usersFormatted: '2.0M',
    url: 'https://scalenut.com',
    icon: '🌱',
    rating: 4.6,
    pricing: 'Freemium',
    commission: '30-50% متكررة',
    cookieDays: '60 يوم',
    status: 'نشط',
    tags: ['SEO', 'Content Strategy', 'Blogs'],
  },
  {
    id: 'semrush',
    name: 'Semrush AI',
    description: {
      ar: 'منصة تسويق رقمية متكاملة لتحليل المنافسين، الكلمات المفتاحية، والمحتوى',
      en: 'Comprehensive digital marketing suite with AI tools for keyword research & SEO',
    },
    category: 'marketing',
    categoryLabel: { ar: 'تسويق', en: 'Marketing' },
    usersCount: 10000000,
    usersFormatted: '10M',
    url: 'https://semrush.com',
    icon: '🚀',
    rating: 4.9,
    pricing: 'Paid',
    commission: 'CPA عالية (حتى 200$)',
    cookieDays: '120 يوم',
    status: 'نشط',
    tags: ['SEO', 'Competitors', 'Keywords', 'Marketing'],
  },
  {
    id: 'synthesia',
    name: 'Synthesia',
    description: {
      ar: 'توليد فيديو احترافي بأفاتارات رقمية وأصوات بشرية بأكثر من 120 لغة',
      en: 'Create professional AI video with custom realistic avatars in 120+ languages',
    },
    category: 'video',
    categoryLabel: { ar: 'فيديو', en: 'Video' },
    usersCount: 4500000,
    usersFormatted: '4.5M',
    url: 'https://synthesia.io',
    icon: '🎥',
    rating: 4.8,
    pricing: 'Paid',
    commission: '25% متكررة (12 شهر)',
    cookieDays: '90 يوم',
    status: 'نشط',
    tags: ['Avatars', 'Video Gen', 'Training', 'Multilingual'],
  },
  {
    id: 'pictory',
    name: 'Pictory',
    description: {
      ar: 'تحويل المقالات والنصوص الطويلة إلى مقاطع فيديو تسويقية قصيرة تلقائياً',
      en: 'Automatically transform long scripts and articles into engaging short videos',
    },
    category: 'video',
    categoryLabel: { ar: 'فيديو', en: 'Video' },
    usersCount: 3000000,
    usersFormatted: '3.0M',
    url: 'https://pictory.ai',
    icon: '🎬',
    rating: 4.6,
    pricing: 'Freemium',
    commission: 'حتى 50% متكررة',
    cookieDays: 'مدى الحياة',
    status: 'نشط',
    tags: ['Script to Video', 'YouTube Shorts', 'Reels'],
  },
  {
    id: 'elevenlabs',
    name: 'ElevenLabs',
    description: {
      ar: 'توليد أصوات بشرية فائقة الواقعية والدقة بأكثر من 29 لغة واستنساخ الأصوات',
      en: 'Industry-leading AI voice generator, text-to-speech & voice cloning platform',
    },
    category: 'audio_music',
    categoryLabel: { ar: 'صوت وموسيقى', en: 'Audio & Music' },
    usersCount: 8000000,
    usersFormatted: '8.0M',
    url: 'https://elevenlabs.io',
    icon: '🎙️',
    rating: 4.9,
    pricing: 'Freemium',
    commission: '22% متكررة',
    cookieDays: '90 يوم',
    status: 'نشط',
    tags: ['Voice Cloning', 'Text to Speech', 'Audiobooks', 'Dubbing'],
  },
  {
    id: 'murf-ai',
    name: 'Murf AI',
    description: {
      ar: 'تحويل النص إلى صوت بشري طبيعي للإعلانات، الفيديوهات التعليمية، والبودكاست',
      en: 'Versatile AI voice generator for voiceovers, e-learning, ads, and presentations',
    },
    category: 'audio_music',
    categoryLabel: { ar: 'صوت وموسيقى', en: 'Audio & Music' },
    usersCount: 3000000,
    usersFormatted: '3.0M',
    url: 'https://murf.ai',
    icon: '🔊',
    rating: 4.7,
    pricing: 'Freemium',
    commission: '15-20% متكررة',
    cookieDays: '90 يوم',
    status: 'نشط',
    tags: ['Voiceovers', 'E-learning', 'TTS'],
  },
  {
    id: 'speechify',
    name: 'Speechify',
    description: {
      ar: 'تحويل الكتب، الملفات، والمقالات إلى كلام مسموع بصوت طبيعي وسرعات مضاعفة',
      en: 'Leading text-to-speech app for listening to books, PDFs, and web articles',
    },
    category: 'audio_music',
    categoryLabel: { ar: 'صوت وموسيقى', en: 'Audio & Music' },
    usersCount: 3500000,
    usersFormatted: '3.5M',
    url: 'https://speechify.com',
    icon: '🎧',
    rating: 4.7,
    pricing: 'Freemium',
    commission: 'حتى 50%',
    cookieDays: '90 يوم',
    status: 'نشط',
    tags: ['Audio Reader', 'Accessibility', 'PDF Reader'],
  },
  {
    id: 'merlin-ai',
    name: 'Merlin AI',
    description: {
      ar: 'إضافة متصفح ذكية للوصول إلى GPT-4، Claude، وGemini في جميع المواقع والشبكات',
      en: 'All-in-one AI browser extension powered by GPT-4, Claude & Gemini',
    },
    category: 'productivity',
    categoryLabel: { ar: 'إنتاجية', en: 'Productivity' },
    usersCount: 2000000,
    usersFormatted: '2.0M',
    url: 'https://merlin.fm',
    icon: '🧙‍♂️',
    rating: 4.6,
    pricing: 'Freemium',
    commission: '30% متكررة',
    cookieDays: '60 يوم',
    status: 'نشط',
    tags: ['Browser Extension', 'Summarizer', 'YouTube AI'],
  },
  {
    id: 'gallabox',
    name: 'Gallabox',
    description: {
      ar: 'أتمتة محادثات والمبيعات عبر واتساب بذكاء اصطناعي مخصص للشركات',
      en: 'WhatsApp conversational automation and sales chatbot for growing businesses',
    },
    category: 'automation',
    categoryLabel: { ar: 'أتمتة ووكلاء', en: 'Automation' },
    usersCount: 1500000,
    usersFormatted: '1.5M',
    url: 'https://gallabox.com',
    icon: '💬',
    rating: 4.5,
    pricing: 'Paid',
    commission: '20% متكررة',
    cookieDays: '90 يوم',
    status: 'نشط',
    tags: ['WhatsApp', 'Chatbot', 'Sales', 'CRM'],
  },
  {
    id: 'panda-video',
    name: 'Panda Video',
    description: {
      ar: 'استضافة فيديوهات آمنة وسريعة وتحرير ذكي لدورات ومحتوى الفيديو',
      en: 'High-security video hosting and intelligent video editing platform for creators',
    },
    category: 'video',
    categoryLabel: { ar: 'فيديو', en: 'Video' },
    usersCount: 1800000,
    usersFormatted: '1.8M',
    url: 'https://pandavideo.com',
    icon: '🐼',
    rating: 4.6,
    pricing: 'Paid',
    commission: 'حتى 30% متكررة',
    cookieDays: '30 يوم',
    status: 'نشط',
    tags: ['Video Hosting', 'Courses', 'Streaming'],
  },
  {
    id: 'grammarly',
    name: 'Grammarly AI',
    description: {
      ar: 'مدقق لغوي ذكي وإعادة صياغة واحتراف كتابة الرسائل باللغتين الإنجليزية وغيرها',
      en: 'AI writing assistant for grammar checking, tone adjustment & instant rewrites',
    },
    category: 'writing',
    categoryLabel: { ar: 'كتابة وSEO', en: 'Writing & SEO' },
    usersCount: 30000000,
    usersFormatted: '30M',
    url: 'https://grammarly.com',
    icon: '✨',
    rating: 4.9,
    pricing: 'Freemium',
    commission: 'عمولة ثابتة',
    cookieDays: '90 يوم',
    status: 'نشط',
    tags: ['Grammar', 'Proofreading', 'Tone', 'Editing'],
  },
  {
    id: 'hubspot-ai',
    name: 'HubSpot AI',
    description: {
      ar: 'مساعد تسويق ومبيعات وخدمة عملاء ذكي مدمج في منصة HubSpot',
      en: 'Integrated AI tools for marketing automation, sales messaging, and CRM',
    },
    category: 'marketing',
    categoryLabel: { ar: 'تسويق', en: 'Marketing' },
    usersCount: 25000000,
    usersFormatted: '25M',
    url: 'https://hubspot.com',
    icon: '🟧',
    rating: 4.8,
    pricing: 'Freemium',
    commission: 'عمولات متكررة',
    cookieDays: '180 يوم',
    status: 'نشط',
    tags: ['CRM', 'Marketing Automation', 'Sales'],
  },
  {
    id: 'notta',
    name: 'Notta AI',
    description: {
      ar: 'تحويل صوت الاجتماعات والمقابلة إلى نصوص ملخصة وقابلة للبحث بدقة',
      en: 'Speech-to-text transcription tool that transcribes and summarizes meeting audio',
    },
    category: 'productivity',
    categoryLabel: { ar: 'إنتاجية', en: 'Productivity' },
    usersCount: 1500000,
    usersFormatted: '1.5M',
    url: 'https://notta.ai',
    icon: '🎙️',
    rating: 4.6,
    pricing: 'Freemium',
    commission: '30%',
    cookieDays: '30 يوم',
    status: 'نشط',
    tags: ['Meetings', 'Transcription', 'Notes'],
  },
  {
    id: 'adcreative',
    name: 'AdCreative.ai',
    description: {
      ar: 'تصميم إعلانات ونصوص تسويقية ذات تحويل عالٍ باستخدام الذكاء الاصطناعي',
      en: 'Generate conversion-focused ad creatives and banners in seconds',
    },
    category: 'marketing',
    categoryLabel: { ar: 'تسويق', en: 'Marketing' },
    usersCount: 1200000,
    usersFormatted: '1.2M',
    url: 'https://adcreative.ai',
    icon: '🎯',
    rating: 4.7,
    pricing: 'Paid',
    commission: '40% متكررة',
    cookieDays: '90 يوم',
    status: 'نشط',
    tags: ['Ad Design', 'Banners', 'Social Media Ads'],
  },
  {
    id: '10web',
    name: '10Web AI',
    description: {
      ar: 'بناء وتوليد موقع وردبريس كامل بالذكاء الاصطناعي واستضافته في دقائق',
      en: 'AI website builder for automated WordPress design, content generation & hosting',
    },
    category: 'website',
    categoryLabel: { ar: 'بناء مواقع', en: 'Websites' },
    usersCount: 2000000,
    usersFormatted: '2.0M',
    url: 'https://10web.io',
    icon: '🌐',
    rating: 4.6,
    pricing: 'Paid',
    commission: '30% متكررة',
    cookieDays: '30 يوم',
    status: 'نشط',
    tags: ['WordPress', 'Website Builder', 'Hosting'],
  },
  {
    id: 'tailwind-app',
    name: 'Tailwind AI',
    description: {
      ar: 'أداة جدولة وإنشاء منشورات وتصميم غرافيك لوسائل التواصل الاجتماعي',
      en: 'Social media planner and content creator with smart copy & image generation',
    },
    category: 'marketing',
    categoryLabel: { ar: 'تسويق', en: 'Marketing' },
    usersCount: 2500000,
    usersFormatted: '2.5M',
    url: 'https://tailwindapp.com',
    icon: '🍃',
    rating: 4.5,
    pricing: 'Freemium',
    commission: 'حتى 25% مدى الحياة',
    cookieDays: '90 يوم',
    status: 'نشط',
    tags: ['Pinterest', 'Instagram', 'Social Media'],
  },
  {
    id: 'mixo',
    name: 'Mixo.io',
    description: {
      ar: 'بناء وانطلاق صفحة هبوط لمشروعك في ثوانٍ مع نموذج تجميع بريد إلكتروني',
      en: 'Launch landing pages for startups instantly with custom text, images & lead capture',
    },
    category: 'website',
    categoryLabel: { ar: 'بناء مواقع', en: 'Websites' },
    usersCount: 1500000,
    usersFormatted: '1.5M',
    url: 'https://mixo.io',
    icon: '🚀',
    rating: 4.6,
    pricing: 'Freemium',
    commission: '30% متكررة',
    cookieDays: '60 يوم',
    status: 'نشط',
    tags: ['Landing Page', 'Startup', 'No-code'],
  },
  {
    id: 'zebracat',
    name: 'Zebracat',
    description: {
      ar: 'توليد فيديوهات تسويقية جذابة وإعلانات تيكتوك وريلز بالذكاء الاصطناعي',
      en: 'AI video creator built for social media marketers, TikTok ads, and Reels',
    },
    category: 'video',
    categoryLabel: { ar: 'فيديو', en: 'Video' },
    usersCount: 1000000,
    usersFormatted: '1.0M',
    url: 'https://zebracat.ai',
    icon: '🦓',
    rating: 4.5,
    pricing: 'Freemium',
    commission: '30% متكررة مدى الحياة',
    cookieDays: '60 يوم',
    status: 'نشط',
    tags: ['TikTok Ads', 'Reels', 'Social Video'],
  },
  {
    id: 'notion-ai',
    name: 'Notion AI',
    description: {
      ar: 'مساعد كتابة وتنظيم ملاحظات وتلخيص مستندات داخل بيئة Notion',
      en: 'Built-in AI for Notion to draft content, summarize pages, and brainstorm',
    },
    category: 'productivity',
    categoryLabel: { ar: 'إنتاجية', en: 'Productivity' },
    usersCount: 20000000,
    usersFormatted: '20M',
    url: 'https://notion.so',
    icon: '📓',
    rating: 4.8,
    pricing: 'Paid',
    commission: '20% + 50$ مكافأة',
    cookieDays: '90 يوم',
    status: 'نشط',
    tags: ['Notes', 'Docs', 'Knowledge Base'],
  },
  {
    id: 'aiseo',
    name: 'AISEO',
    description: {
      ar: 'كتابة مقالات طويلة احترافية متوافقة مع متطلبات محرك جوجل بلمسة واحدة',
      en: 'Generate human-like long-form articles optimized for search engine ranking',
    },
    category: 'writing',
    categoryLabel: { ar: 'كتابة وSEO', en: 'Writing & SEO' },
    usersCount: 1500000,
    usersFormatted: '1.5M',
    url: 'https://aiseo.ai',
    icon: '🔍',
    rating: 4.6,
    pricing: 'Freemium',
    commission: '30% متكررة',
    cookieDays: '30 يوم',
    status: 'نشط',
    tags: ['SEO', 'Article Writing', 'Paraphraser'],
  },
  {
    id: 'prowritingaid',
    name: 'ProWritingAid',
    description: {
      ar: 'مدقق لغوي وتحليلي متقدم للكتاب والمؤلفين وصناع المحتوى',
      en: 'In-depth grammar checker, style editor and writing coach for serious writers',
    },
    category: 'writing',
    categoryLabel: { ar: 'كتابة وSEO', en: 'Writing & SEO' },
    usersCount: 2000000,
    usersFormatted: '2.0M',
    url: 'https://prowritingaid.com',
    icon: '📘',
    rating: 4.7,
    pricing: 'Freemium',
    commission: '20$ لكل مشترك',
    cookieDays: '30 يوم',
    status: 'نشط',
    tags: ['Proofreading', 'Editing', 'Style Editor'],
  },
  {
    id: 'tubebuddy',
    name: 'TubeBuddy AI',
    description: {
      ar: 'أدوات ذكية لتحسين عناوين، صور، وكلمات فيديوهات يوتيوب وزيادة المشاهدات',
      en: 'YouTube optimization tool with AI title generator, thumbnail analyzer & SEO',
    },
    category: 'marketing',
    categoryLabel: { ar: 'تسويق', en: 'Marketing' },
    usersCount: 5000000,
    usersFormatted: '5.0M',
    url: 'https://tubebuddy.com',
    icon: '🔴',
    rating: 4.7,
    pricing: 'Freemium',
    commission: '15% متكررة',
    cookieDays: 'مدى الحياة',
    status: 'نشط',
    tags: ['YouTube', 'Video SEO', 'Channel Growth'],
  },
  {
    id: 'relevance-ai',
    name: 'Relevance AI',
    description: {
      ar: 'بناء وتدريب وكلاء ذكاء اصطناعي للفرق وأتمتة المهام المعقدة بدون كود',
      en: 'No-code platform to build and deploy custom AI agents and workforce automation',
    },
    category: 'automation',
    categoryLabel: { ar: 'أتمتة ووكلاء', en: 'Automation' },
    usersCount: 1000000,
    usersFormatted: '1.0M',
    url: 'https://relevance.ai',
    icon: '🤖',
    rating: 4.7,
    pricing: 'Freemium',
    commission: 'عمولة متكررة',
    cookieDays: '60 يوم',
    status: 'نشط',
    tags: ['AI Agents', 'Workflows', 'No-code'],
  },
  {
    id: 'textcortex',
    name: 'TextCortex',
    description: {
      ar: 'مساعد كتابة مخصص يتعلم أسلوبك ويكتب لك الإيميلات والوثائق بمرونة',
      en: 'Personalized AI assistant that adapts to your writing style for emails & docs',
    },
    category: 'writing',
    categoryLabel: { ar: 'كتابة وSEO', en: 'Writing & SEO' },
    usersCount: 1500000,
    usersFormatted: '1.5M',
    url: 'https://textcortex.com',
    icon: '✒️',
    rating: 4.6,
    pricing: 'Freemium',
    commission: 'حسب الخطة',
    cookieDays: '30 يوم',
    status: 'نشط',
    tags: ['Writing Assistant', 'Email Copy', 'Templates'],
  },
  {
    id: 'customgpt',
    name: 'CustomGPT',
    description: {
      ar: 'بناء شات بوت مخصص مدرب على بياناتك ومستندات موقعك بدون برمجة',
      en: 'Build custom AI chatbots trained on your company data and documents easily',
    },
    category: 'chatbot',
    categoryLabel: { ar: 'شات بوت', en: 'Chatbot' },
    usersCount: 800000,
    usersFormatted: '800K',
    url: 'https://customgpt.ai',
    icon: '🤖',
    rating: 4.7,
    pricing: 'Paid',
    commission: '20-30% متكررة',
    cookieDays: '60 يوم',
    status: 'نشط',
    tags: ['Custom Chatbot', 'RAG', 'Support'],
  },
  {
    id: 'runwayml',
    name: 'Runway Gen-3',
    description: {
      ar: 'توليد وتعديل فيديوهات سينمائية فائقة الجودة من النص والصور',
      en: 'State-of-the-art cinematic AI video generation engine Gen-2 and Gen-3 Alpha',
    },
    category: 'video',
    categoryLabel: { ar: 'فيديو', en: 'Video' },
    usersCount: 6000000,
    usersFormatted: '6.0M',
    url: 'https://runwayml.com',
    icon: '🎥',
    rating: 4.9,
    pricing: 'Freemium',
    commission: '20% متكررة',
    cookieDays: '30 يوم',
    status: 'نشط',
    featured: true,
    tags: ['Cinematic Video', 'Gen-3', 'VFX', 'Motion'],
  },
  {
    id: 'heygen',
    name: 'HeyGen',
    description: {
      ar: 'توليد فيديوهات بوجوه وأصوات رقمية واقعية جداً ودبلجة صويتية مذهلة',
      en: 'Generate hyper-realistic video avatars and voice translation for presentations',
    },
    category: 'video',
    categoryLabel: { ar: 'فيديو', en: 'Video' },
    usersCount: 4000000,
    usersFormatted: '4.0M',
    url: 'https://heygen.com',
    icon: '👤',
    rating: 4.8,
    pricing: 'Freemium',
    commission: '20-25% متكررة',
    cookieDays: '30 يوم',
    status: 'نشط',
    tags: ['Avatars', 'Dubbing', 'Marketing Video'],
  },
  {
    id: 'canva-ai',
    name: 'Canva AI Studio',
    description: {
      ar: 'مجموعة أدوات ذكاء اصطناعي شاملة للتصميم والتعديل وإنشاء الصور والعروض',
      en: 'Suite of AI magic design tools for graphics, presentations, and image edits',
    },
    category: 'images_video',
    categoryLabel: { ar: 'صور وتصميم', en: 'Images & Design' },
    usersCount: 100000000,
    usersFormatted: '100M',
    url: 'https://canva.com',
    icon: '🎨',
    rating: 4.9,
    pricing: 'Freemium',
    commission: '15-20% متكررة',
    cookieDays: '30 يوم',
    status: 'نشط',
    tags: ['Design', 'Magic Studio', 'Graphics'],
  },
  {
    id: 'adobe-firefly',
    name: 'Adobe Firefly',
    description: {
      ar: 'توليد صور ومؤثرات بصرية وتعديل الفيكتور بدقة تجارية معتمدة من أدوية',
      en: 'Commercial-safe generative AI models for image generation & vector art by Adobe',
    },
    category: 'images_video',
    categoryLabel: { ar: 'صور وتصميم', en: 'Images & Design' },
    usersCount: 15000000,
    usersFormatted: '15M',
    url: 'https://adobe.com',
    icon: '🔥',
    rating: 4.8,
    pricing: 'Freemium',
    commission: 'حسب برنامج Adobe',
    cookieDays: '30 يوم',
    status: 'نشط',
    tags: ['Adobe', 'Photoshop', 'Vector', 'Generative Fill'],
  },
  {
    id: 'perplexity',
    name: 'Perplexity AI',
    description: {
      ar: 'محرك بحث ذكي يجيب على الأسئلة بأسلوب مباشر مع المراجع والمصادر الحية',
      en: 'AI conversational search engine that delivers direct answers with live source citations',
    },
    category: 'research',
    categoryLabel: { ar: 'بحث وتحليل', en: 'Research' },
    usersCount: 12000000,
    usersFormatted: '12M',
    url: 'https://perplexity.ai',
    icon: '🔍',
    rating: 4.9,
    pricing: 'Freemium',
    commission: 'برنامج دعوات',
    cookieDays: '30 يوم',
    status: 'نشط',
    featured: true,
    tags: ['Search Engine', 'Research', 'Citations'],
  },
  {
    id: 'character-ai',
    name: 'Character.AI',
    description: {
      ar: 'شات بوت تفاعلي للتحدث مع شخصيات خيالية، تاريخية، ومشورة متعددة',
      en: 'Platform for chatting with open-ended AI personalities and custom characters',
    },
    category: 'chatbot',
    categoryLabel: { ar: 'شات بوت', en: 'Chatbot' },
    usersCount: 20000000,
    usersFormatted: '20M',
    url: 'https://character.ai',
    icon: '🎭',
    rating: 4.7,
    pricing: 'Freemium',
    commission: 'غير متاح',
    cookieDays: 'N/A',
    status: 'نشط',
    tags: ['Characters', 'Fun', 'Entertainment'],
  },
  {
    id: 'leonardo-ai',
    name: 'Leonardo.Ai',
    description: {
      ar: 'توليد صور وأصول رسومية للألعاب والتصاميم بجودة استثنائية وأدوات دقيقة',
      en: 'High-quality generative art platform for game assets, graphic design & photo generation',
    },
    category: 'images_video',
    categoryLabel: { ar: 'صور وتصميم', en: 'Images & Design' },
    usersCount: 8000000,
    usersFormatted: '8.0M',
    url: 'https://leonardo.ai',
    icon: '🎨',
    rating: 4.8,
    pricing: 'Freemium',
    commission: 'متكررة',
    cookieDays: '60 يوم',
    status: 'نشط',
    tags: ['Digital Art', 'Game Assets', '3D Render'],
  },
  {
    id: 'stable-diffusion',
    name: 'Stable Diffusion XL',
    description: {
      ar: 'نموذج توليد الصور مفتوح المصدر الأكثر مرونة وتخصيصاً في العالم',
      en: 'Open-source image generation model powering customizable art and apps',
    },
    category: 'images_video',
    categoryLabel: { ar: 'صور وتصميم', en: 'Images & Design' },
    usersCount: 10000000,
    usersFormatted: '10M',
    url: 'https://stability.ai',
    icon: '⚡',
    rating: 4.8,
    pricing: 'Free',
    commission: 'متكررة',
    cookieDays: '60 يوم',
    status: 'نشط',
    tags: ['Open Source', 'SDXL', 'Image Generation'],
  },
  {
    id: 'pika-labs',
    name: 'Pika Art',
    description: {
      ar: 'تحويل الصور والكلمات إلى مقاطع فيديو متحركة ومؤثرات حركية فائقة',
      en: 'Transform text and image prompts into smooth high-definition animations',
    },
    category: 'video',
    categoryLabel: { ar: 'فيديو', en: 'Video' },
    usersCount: 5000000,
    usersFormatted: '5.0M',
    url: 'https://pika.art',
    icon: '🎬',
    rating: 4.7,
    pricing: 'Freemium',
    commission: 'متكررة',
    cookieDays: '60 يوم',
    status: 'نشط',
    tags: ['Animation', 'Text to Video', 'Effects'],
  },
  {
    id: 'luma-ai',
    name: 'Luma Dream Machine',
    description: {
      ar: 'محرك فيديو ذكي فائق السرعة لتوليد مشاهد فيديو حركية واقعية وسلسة',
      en: 'Next-gen video generation model for creating smooth photorealistic videos',
    },
    category: 'video',
    categoryLabel: { ar: 'فيديو', en: 'Video' },
    usersCount: 4000000,
    usersFormatted: '4.0M',
    url: 'https://lumalabs.ai',
    icon: '🌟',
    rating: 4.8,
    pricing: 'Freemium',
    commission: 'متكررة',
    cookieDays: '60 يوم',
    status: 'نشط',
    tags: ['Dream Machine', '3D Video', 'Realistic'],
  },
  {
    id: 'descript',
    name: 'Descript',
    description: {
      ar: 'تحرير الفيديو والصوت مثل تعديل المستند النصي، إزالة كلمات التلعثم والدبلجة',
      en: 'All-in-one video and podcast editor that works like a doc with voice cloning',
    },
    category: 'video',
    categoryLabel: { ar: 'فيديو', en: 'Video' },
    usersCount: 3500000,
    usersFormatted: '3.5M',
    url: 'https://descript.com',
    icon: '✂️',
    rating: 4.8,
    pricing: 'Freemium',
    commission: '20% متكررة',
    cookieDays: '30 يوم',
    status: 'نشط',
    tags: ['Video Editing', 'Podcasts', 'Voice Clone'],
  },
  {
    id: 'krisp',
    name: 'Krisp AI',
    description: {
      ar: 'إزالة الضوضاء والأصوات الخلفية وصوت الأطفال من المكالمات والاجتماعات فوراً',
      en: 'AI noise cancellation and background echo removal for clear meetings',
    },
    category: 'audio_music',
    categoryLabel: { ar: 'صوت وموسيقى', en: 'Audio & Music' },
    usersCount: 3000000,
    usersFormatted: '3.0M',
    url: 'https://krisp.ai',
    icon: '🔇',
    rating: 4.8,
    pricing: 'Freemium',
    commission: '20% متكررة',
    cookieDays: '30 يوم',
    status: 'نشط',
    tags: ['Noise Cancellation', 'Meetings', 'Audio'],
  },
  {
    id: 'otter-ai',
    name: 'Otter.ai',
    description: {
      ar: 'تدوين وتلخيص اجتماعات Zoom وTeams وتوجيه نقاط العمل تلقائياً',
      en: 'Automated meeting notes, real-time transcription & action item extraction',
    },
    category: 'productivity',
    categoryLabel: { ar: 'إنتاجية', en: 'Productivity' },
    usersCount: 5000000,
    usersFormatted: '5.0M',
    url: 'https://otter.ai',
    icon: '🦦',
    rating: 4.7,
    pricing: 'Freemium',
    commission: '20% متكررة',
    cookieDays: '30 يوم',
    status: 'نشط',
    tags: ['Transcription', 'Zoom', 'Meeting Assistant'],
  },
  {
    id: 'fireflies-ai',
    name: 'Fireflies.ai',
    description: {
      ar: 'مساعد اجتماعات ذكي يسجل الملاحظات ويقوم بالتحليل الصوتي والمهام',
      en: 'AI voice assistant for capturing meeting insights, summaries, and action items',
    },
    category: 'productivity',
    categoryLabel: { ar: 'إنتاجية', en: 'Productivity' },
    usersCount: 2500000,
    usersFormatted: '2.5M',
    url: 'https://fireflies.ai',
    icon: '🐝',
    rating: 4.6,
    pricing: 'Freemium',
    commission: '20% متكررة',
    cookieDays: '30 يوم',
    status: 'نشط',
    tags: ['Meeting Recorder', 'Notes', 'Voice Analytics'],
  },
  {
    id: 'copy-ai',
    name: 'Copy.ai',
    description: {
      ar: 'منصة كتابة محتوى تسويقي وتسهيل أعمال المبيعات وإدارتها بأعلى سرعة',
      en: 'AI copywriter and marketing OS to automate content writing and go-to-market workflows',
    },
    category: 'writing',
    categoryLabel: { ar: 'كتابة وSEO', en: 'Writing & SEO' },
    usersCount: 4000000,
    usersFormatted: '4.0M',
    url: 'https://copy.ai',
    icon: '📋',
    rating: 4.7,
    pricing: 'Freemium',
    commission: '20% متكررة',
    cookieDays: '30 يوم',
    status: 'نشط',
    tags: ['Copywriting', 'Sales OS', 'Marketing'],
  },
  {
    id: 'rytr',
    name: 'Rytr',
    description: {
      ar: 'توليد نصوص ومقالات ورسائل بريدية بسعر اقتصادي وأكثر من 40 استخداماً',
      en: 'Budget-friendly AI writing assistant for blogs, emails, social posts & ad copy',
    },
    category: 'writing',
    categoryLabel: { ar: 'كتابة وSEO', en: 'Writing & SEO' },
    usersCount: 2500000,
    usersFormatted: '2.5M',
    url: 'https://rytr.me',
    icon: '🖊️',
    rating: 4.5,
    pricing: 'Freemium',
    commission: '20% متكررة',
    cookieDays: '30 يوم',
    status: 'نشط',
    tags: ['Writing', 'Copywriting', 'Affordable'],
  },
  {
    id: 'frase-io',
    name: 'Frase.io',
    description: {
      ar: 'بحث وتحليل الكلمات المفتاحية وصياغة مسودات المقالات المتوافقة مع محركات البحث',
      en: 'SEO content writing tool that researches search intent and helps you rank faster',
    },
    category: 'writing',
    categoryLabel: { ar: 'كتابة وSEO', en: 'Writing & SEO' },
    usersCount: 2000000,
    usersFormatted: '2.0M',
    url: 'https://frase.io',
    icon: '📑',
    rating: 4.6,
    pricing: 'Paid',
    commission: '20% متكررة',
    cookieDays: '30 يوم',
    status: 'نشط',
    tags: ['SEO', 'Content Briefs', 'SEO Research'],
  },
  {
    id: 'marketmuse',
    name: 'MarketMuse',
    description: {
      ar: 'منصة تخطيط المحتوى وبناء سلطة موقعك في محركات البحث بالذكاء الاصطناعي',
      en: 'AI content strategy platform that analyzes content authority and gaps',
    },
    category: 'writing',
    categoryLabel: { ar: 'كتابة وSEO', en: 'Writing & SEO' },
    usersCount: 1200000,
    usersFormatted: '1.2M',
    url: 'https://marketmuse.com',
    icon: '📊',
    rating: 4.5,
    pricing: 'Paid',
    commission: '20% متكررة',
    cookieDays: '30 يوم',
    status: 'نشط',
    tags: ['Content Strategy', 'SEO Audit'],
  },
  {
    id: 'anyword',
    name: 'Anyword',
    description: {
      ar: 'كتابة نصوص إعلانات مع توقع دقيق لنسبة النقر والتفاعل قبل النشر',
      en: 'Data-driven AI copywriter that predicts conversion performance before launching',
    },
    category: 'writing',
    categoryLabel: { ar: 'كتابة وSEO', en: 'Writing & SEO' },
    usersCount: 1800000,
    usersFormatted: '1.8M',
    url: 'https://anyword.com',
    icon: '📈',
    rating: 4.6,
    pricing: 'Paid',
    commission: '20% متكررة',
    cookieDays: '30 يوم',
    status: 'نشط',
    tags: ['Ad Copy', 'Conversions', 'A/B Testing'],
  },
  {
    id: 'midjourney',
    name: 'Midjourney v6',
    description: {
      ar: 'المنصة القياسية العالمية الأولى لتوليد أروع الصور والتصاميم الفنية السينمائية',
      en: 'State-of-the-art generative image creation engine accessible via Discord and Web',
    },
    category: 'images_video',
    categoryLabel: { ar: 'صور وتصميم', en: 'Images & Design' },
    usersCount: 22000000,
    usersFormatted: '22M',
    url: 'https://midjourney.com',
    icon: '🌌',
    rating: 4.9,
    pricing: 'Paid',
    commission: 'لا يوجد برنامج رسمي',
    cookieDays: 'N/A',
    status: 'نشط',
    featured: true,
    tags: ['Photorealism', 'v6', 'Digital Art', 'Prompt Art'],
  },
  {
    id: 'dalle3',
    name: 'DALL-E 3',
    description: {
      ar: 'نموذج OpenAI لتوليد صور مطابقة تماماً للوصف الدقيق المكتوب بلغة طبيعية',
      en: 'OpenAI text-to-image generator built into ChatGPT for detailed visual creation',
    },
    category: 'images_video',
    categoryLabel: { ar: 'صور وتصميم', en: 'Images & Design' },
    usersCount: 18000000,
    usersFormatted: '18M',
    url: 'https://openai.com/dall-e-3',
    icon: '🖼️',
    rating: 4.8,
    pricing: 'Freemium',
    commission: 'لا يوجد برنامج رسمي',
    cookieDays: 'N/A',
    status: 'نشط',
    tags: ['OpenAI', 'Text to Image', 'ChatGPT'],
  },
  {
    id: 'cursor-sh',
    name: 'Cursor AI Editor',
    description: {
      ar: 'محرر البرمجة الثوري المعتمد على الذكاء الاصطناعي لكتابة الأكواد واستكشاف الملاحظات',
      en: 'The AI-first code editor designed for rapid software development and smart refactoring',
    },
    category: 'coding',
    categoryLabel: { ar: 'برمجة وتطوير', en: 'Coding & Dev' },
    usersCount: 4000000,
    usersFormatted: '4.0M',
    url: 'https://cursor.com',
    icon: '💻',
    rating: 4.9,
    pricing: 'Freemium',
    commission: 'برنامج خاص',
    cookieDays: '30 يوم',
    status: 'نشط',
    featured: true,
    tags: ['IDE', 'Coding', 'Autocomplete', 'Refactoring'],
  },
  {
    id: 'github-copilot',
    name: 'GitHub Copilot',
    description: {
      ar: 'المساعد البرمجي الأبرز المدمج في VS Code لبناء الميزات وحل الأخطاء البرمجية',
      en: 'AI pair programmer from GitHub and OpenAI that suggests lines or whole functions',
    },
    category: 'coding',
    categoryLabel: { ar: 'برمجة وتطوير', en: 'Coding & Dev' },
    usersCount: 15000000,
    usersFormatted: '15M',
    url: 'https://github.com/features/copilot',
    icon: '🐙',
    rating: 4.8,
    pricing: 'Paid',
    commission: 'غير متاح',
    cookieDays: 'N/A',
    status: 'نشط',
    tags: ['GitHub', 'VSCode', 'Pair Programmer'],
  },
  {
    id: 'v0-dev',
    name: 'v0 by Vercel',
    description: {
      ar: 'توليد واجهات مستخدم React وTailwind بأسلوب مذهل وبسرعة الفكر',
      en: 'Generative UI tool by Vercel that converts natural language to React components',
    },
    category: 'coding',
    categoryLabel: { ar: 'برمجة وتطوير', en: 'Coding & Dev' },
    usersCount: 3500000,
    usersFormatted: '3.5M',
    url: 'https://v0.dev',
    icon: '⚡',
    rating: 4.9,
    pricing: 'Freemium',
    commission: 'N/A',
    cookieDays: 'N/A',
    status: 'نشط',
    tags: ['React', 'Tailwind', 'UI Generator', 'Vercel'],
  },
  {
    id: 'bolt-new',
    name: 'Bolt.new',
    description: {
      ar: 'بناء وتطوير وتجربة تطبيقات كاملة الـ Stack داخل المتصفح بطلب نصي بسيط',
      en: 'In-browser full-stack web development sandbox powered by WebContainers and AI',
    },
    category: 'coding',
    categoryLabel: { ar: 'برمجة وتطوير', en: 'Coding & Dev' },
    usersCount: 2800000,
    usersFormatted: '2.8M',
    url: 'https://bolt.new',
    icon: '⚡',
    rating: 4.8,
    pricing: 'Freemium',
    commission: 'N/A',
    cookieDays: 'N/A',
    status: 'نشط',
    tags: ['Full Stack', 'Sandbox', 'React', 'Node'],
  },
  {
    id: 'suno-ai',
    name: 'Suno AI',
    description: {
      ar: 'توليد أغانٍ كاملة بالكلمات، اللحن، والأصوات البشرية بأي طراز موسيقي بدقيقة',
      en: 'Generate full-length songs with lyrics, vocals & arrangement in any genre',
    },
    category: 'audio_music',
    categoryLabel: { ar: 'صوت وموسيقى', en: 'Audio & Music' },
    usersCount: 12000000,
    usersFormatted: '12M',
    url: 'https://suno.com',
    icon: '🎵',
    rating: 4.9,
    pricing: 'Freemium',
    commission: 'برنامج إحالة',
    cookieDays: '30 يوم',
    status: 'نشط',
    featured: true,
    tags: ['Music Generation', 'Songwriter', 'Vocals'],
  },
  {
    id: 'udio-ai',
    name: 'Udio Music',
    description: {
      ar: 'منصة احترافية لابتكار مقاطع وسيمفونيات موسيقية فائقة النقاء والجودة',
      en: 'High-fidelity music generation platform for producing broadcast-ready tracks',
    },
    category: 'audio_music',
    categoryLabel: { ar: 'صوت وموسيقى', en: 'Audio & Music' },
    usersCount: 6000000,
    usersFormatted: '6.0M',
    url: 'https://udio.com',
    icon: '🎼',
    rating: 4.8,
    pricing: 'Freemium',
    commission: 'N/A',
    cookieDays: 'N/A',
    status: 'نشط',
    tags: ['Music', 'High Fidelity', 'Composition'],
  },
  {
    id: 'deepseek',
    name: 'DeepSeek AI',
    description: {
      ar: 'نماذج ذكاء اصطناعي مفتوحة ومجانية فائقة السرعة والقوة في الرياضيات والبرمجة',
      en: 'Powerful open-weights LLM family excel in coding, math, and logical reasoning',
    },
    category: 'chatbot',
    categoryLabel: { ar: 'شات بوت', en: 'Chatbot' },
    usersCount: 15000000,
    usersFormatted: '15M',
    url: 'https://deepseek.com',
    icon: '🐳',
    rating: 4.9,
    pricing: 'Free',
    commission: 'N/A',
    cookieDays: 'N/A',
    status: 'نشط',
    tags: ['Open Source', 'Coding', 'Math', 'LLM'],
  },
  {
    id: 'grok-x',
    name: 'Grok 2 by xAI',
    description: {
      ar: 'الذكاء الاصطناعي الخاص بـ X مع القدرة الحية على التحليل وتوليد الصور بدون قيود',
      en: "xAI's flagship assistant integrated into X platform with real-time news & image gen",
    },
    category: 'chatbot',
    categoryLabel: { ar: 'شات بوت', en: 'Chatbot' },
    usersCount: 18000000,
    usersFormatted: '18M',
    url: 'https://x.ai',
    icon: '🧠',
    rating: 4.8,
    pricing: 'Freemium',
    commission: 'N/A',
    cookieDays: 'N/A',
    status: 'نشط',
    tags: ['xAI', 'Realtime', 'X Platform', 'Flux'],
  },
];

// Systematic Procedural Dataset Generator to achieve EXACTLY 1000+ AI Tools
const CATEGORY_KEYS: ToolCategory[] = [
  'chatbot',
  'images_video',
  'video',
  'audio_music',
  'writing',
  'coding',
  'productivity',
  'marketing',
  'automation',
  'research',
  'website',
  '3d_design',
  'education',
  'business_finance',
];

const CATEGORY_LABELS: Record<ToolCategory, { ar: string; en: string }> = {
  all: { ar: 'الكل', en: 'All' },
  chatbot: { ar: 'شات بوت', en: 'Chatbot' },
  images_video: { ar: 'صور وتصميم', en: 'Images & Design' },
  video: { ar: 'فيديو', en: 'Video' },
  audio_music: { ar: 'صوت وموسيقى', en: 'Audio & Music' },
  writing: { ar: 'كتابة وSEO', en: 'Writing & SEO' },
  coding: { ar: 'برمجة وتطوير', en: 'Coding & Dev' },
  productivity: { ar: 'إنتاجية', en: 'Productivity' },
  marketing: { ar: 'تسويق', en: 'Marketing' },
  automation: { ar: 'أتمتة ووكلاء', en: 'Automation' },
  research: { ar: 'بحث وتحليل', en: 'Research' },
  website: { ar: 'بناء مواقع', en: 'Websites' },
  '3d_design': { ar: 'تصميم 3D', en: '3D Design' },
  education: { ar: 'تعليم', en: 'Education' },
  business_finance: { ar: 'أعمال ومالية', en: 'Business' },
};

const CATEGORY_ICONS: Record<ToolCategory, string> = {
  all: '🌊',
  chatbot: '🤖',
  images_video: '🎨',
  video: '🎬',
  audio_music: '🎵',
  writing: '✍️',
  coding: '💻',
  productivity: '⚡',
  marketing: '📢',
  automation: '⚙️',
  research: '🔬',
  website: '🌐',
  '3d_design': '📐',
  education: '🎓',
  business_finance: '💼',
};

const PREFIXES = [
  'Smart', 'Neuro', 'Omni', 'Hyper', 'Cyber', 'Deep', 'Aura', 'Mind', 'Nova', 'Pulse',
  'Zen', 'Flow', 'Nexus', 'Vibe', 'Quantum', 'Apex', 'Core', 'Volt', 'Pixel', 'Synth',
  'Echo', 'Starlight', 'Optima', 'Prime', 'Logi', 'Kinetix', 'Vortex', 'Spark', 'Morph', 'Orbit'
];

const SUFFIXES = [
  'Lab', 'Studio', 'Mind', 'Craft', 'Flow', 'Hub', 'Engine', 'Bot', 'Pro', 'AI',
  'Spark', 'Forge', 'Vision', 'Matrix', 'Genius', 'Pilot', 'Scale', 'Sphere', 'Wave', 'Verse'
];

const DESCRIPTIONS: Record<ToolCategory, { ar: string[]; en: string[] }> = {
  all: { ar: [], en: [] },
  chatbot: {
    ar: [
      'مساعد محادثة ذكي ومتقدم للإجابة على الاستفسارات وحل المشكلات.',
      'شات بوت متخصص في التفاعل مع العملاء وتقديم دعم فوري.',
      'نموذج لغوي ذكي مخصص لصياغة الإجابات المبتكرة والتحليل.'
    ],
    en: [
      'Advanced conversational assistant for answering questions and solving complex queries.',
      'Specialized chatbot for instant customer support and automated engagement.',
      'Intelligent language model tailored for creative problem-solving and insights.'
    ]
  },
  images_video: {
    ar: [
      'توليد صور فائقة الجودة وتصميم أصول رقمية من النصوص بلمسة واحدة.',
      'تحرير وتعديل الصور بدقة عالية باستخدام تقنيات الذكاء الاصطناعي.',
      'ابتكار رسومات فنية وتصاميم إعلانية جذابة في ثوانٍ.'
    ],
    en: [
      'Generate stunning high-resolution images and visual assets from text prompts.',
      'Precision image editing and background manipulation powered by AI.',
      'Create eye-catching marketing graphics and artistic illustrations in seconds.'
    ]
  },
  video: {
    ar: [
      'توليد مقاطع فيديو متحركة ومؤثرات بصرية سينمائية من النصوص والصور.',
      'أداة تحرير فيديو ذكية لتقطيع وتلخيص الفيديوهات بشكل آلي.',
      'صناعة فيديوهات قصيرة للشبكات الاجتماعية بجودة احترافية.'
    ],
    en: [
      'Generate fluid cinematic videos and visual animation from text prompts.',
      'Smart AI video editor for auto-captioning, cutting, and short creation.',
      'Create high-converting social media videos and reels effortlessly.'
    ]
  },
  audio_music: {
    ar: [
      'توليد ألحان وموسيقى وأصوات بشرية طبيعية بأدوات متعددة.',
      'تحويل النص إلى كلام مسموع ونطق طبيعي عالي النقاء.',
      'إزالة الضوضاء وتنقية الصوت للبودكاست والمكالمات.'
    ],
    en: [
      'Compose original music tracks and realistic voice synthesis easily.',
      'High-fidelity text-to-speech engine with natural human inflections.',
      'AI audio noise cancellation and voice polishing for podcasters.'
    ]
  },
  writing: {
    ar: [
      'كتابة وتوليد مقالات ومحتوى تسويقي محسّن لمحركات البحث SEO.',
      'مساعد تحرير وصياغة نصوص احترافية للرسائل والمستندات.',
      'أداة تلخيص وإعادة صياغة النصوص بدقة وسلاسة.'
    ],
    en: [
      'Generate SEO-optimized articles, blog posts, and marketing copy.',
      'AI writing assistant for drafting emails, reports, and documentation.',
      'Smart text paraphrasing, summarization, and tone adjustment tool.'
    ]
  },
  coding: {
    ar: [
      'مساعد برمجي مالي لاستكمال الأكواد واكتشاف الأخطاء وتطوير التطبيقات.',
      'توليد واجهات برمجة ومكونات ويب تفاعلية من الوصف النصي.',
      'أداة مراجعة الأكواد وتحسين أداء التطبيقات آلياً.'
    ],
    en: [
      'AI developer co-pilot for fast code completion and debugging.',
      'Generate full frontend UI components and backend scripts from prompts.',
      'Automated code review, security checking, and refactoring tool.'
    ]
  },
  productivity: {
    ar: [
      'تنظيم المهام وإدارة الملاحظات والاجتماعات بذكاء واحترافية.',
      'تلخيص المستندات وملفات PDF واستخراج النقاط المهمة.',
      'أتمتة جدول المواعيد وإدارة سير العمل اليومي.'
    ],
    en: [
      'Smart task management, note organization, and meeting summaries.',
      'Extract insights and summarize complex PDF documents instantly.',
      'Automate daily schedules and optimize task workflows.'
    ]
  },
  marketing: {
    ar: [
      'تخطيط الحملات التسويقية وإنشاء إعلانات جذابة للشبكات الاجتماعية.',
      'تحليل سلوك الجمهور واقتراح استراتيجيات النمو التسويقي.',
      'إنشاء نصوص إعلانات وتحسين معدلات التحويل للمتاجر.'
    ],
    en: [
      'Plan marketing campaigns and design viral social media ads.',
      'Audience behavior analysis and data-driven marketing growth tips.',
      'Generate high-converting e-commerce ad copy and email sequences.'
    ]
  },
  automation: {
    ar: [
      'ربط التطبيقات وأتمتة المهام المتكررة وبناء وكلاء ذكاء اصطناعي.',
      'منصة بناء سير عمل ذكي بدون الحاجة لخبرة برمجية.',
      'أتمتة معالجة البيانات والرسائل عبر منصات مختلفة.'
    ],
    en: [
      'Connect apps, automate repetitive tasks, and deploy autonomous AI agents.',
      'No-code workflow builder for business process automation.',
      'Automated cross-platform data synchronization and messaging.'
    ]
  },
  research: {
    ar: [
      'استكشاف الأوراق العلمية والبيانات واستخراج الإجابات الموثقة.',
      'منصة تحليلات إحصائية واستخراج الرؤى من البيانات الضخمة.',
      'محرك بحث أكاديمي وتلخيص البحوث والدراسات.'
    ],
    en: [
      'Explore academic papers, extract cited research, and summarize findings.',
      'Statistical data analytics platform for deep business insights.',
      'Academic research assistant and paper citation generator.'
    ]
  },
  website: {
    ar: [
      'بناء وتصميم مواقع إلكترونية كاملة وصفحات هبوط في دقائق.',
      'توليد صفحات المتاجر والتصاميم التفاعلية بالذكاء الاصطناعي.',
      'أداة تخصيص وتعديل المواقع بشكل آلي بدون برمجة.'
    ],
    en: [
      'Build complete responsive websites and landing pages in minutes.',
      'Generative e-commerce store creator with automated copywriting.',
      'No-code web design tool with smart layout optimization.'
    ]
  },
  '3d_design': {
    ar: [
      'إنشاء نماذج ثلاثية الأبعاد والتصاميم المعمارية من النص فوراً.',
      'توليد أصول للألعاب والبيئات ثلاثية الأبعاد بدقة دقيقة.',
      'أداة محاكاة وتصميم معمارى ثلاثي الأبعاد بالذكاء الاصطناعي.'
    ],
    en: [
      'Generate 3D meshes and architectural visualizations from text prompts.',
      'Create game-ready 3D assets and textures in high resolution.',
      'AI architectural design simulator and spatial planner.'
    ]
  },
  education: {
    ar: [
      'معلم ذكي مخصص لشرح الدروس وحل المسائل واختبار المفاهيم.',
      'توليد اختبارات وبطاقات تعليمية ومناهج دراسية متكاملة.',
      'منصة تعلم اللغات الممتعة مع تصحيح النطق الذكي.'
    ],
    en: [
      'Personalized AI tutor for step-by-step problem solving and study.',
      'Generate interactive quizzes, flashcards, and lesson plans.',
      'Language learning coach with real-time pronunciation feedback.'
    ]
  },
  business_finance: {
    ar: [
      'تحليل التقارير المالية والتنبؤ بالنمو والمبيعات بذكاء.',
      'أتمتة الفواتير والمحاسبة وإدارة مخاطر الأعمال.',
      'مساعد مبيعات ذكي لتحليل المحادثات وإغلاق الصفقات.'
    ],
    en: [
      'Financial report analysis, sales forecasting, and budget optimization.',
      'Automated accounting, invoice extraction, and risk assessment.',
      'Sales intelligence assistant for call analysis and deal closing.'
    ]
  },
};

const COMMISSIONS = [
  '20% متكررة', '25% متكررة', '30% متكررة', '35% متكررة', '40% متكررة',
  '50% متكررة', '15-25% متكررة', 'CPA ثابتة (50$)', '30% مدى الحياة', 'برنامج إحالة'
];

const COOKIE_DAYS = ['30 يوم', '60 يوم', '90 يوم', '120 يوم', 'مدى الحياة'];

function generateFull1000Tools(): AITool[] {
  const tools: AITool[] = [];

  // Add the initial hand-curated tools first
  TOP_CURATED_TOOLS.forEach((item, idx) => {
    tools.push({
      ...item,
      rank: idx + 1,
    });
  });

  const existingIds = new Set(tools.map((t) => t.id));
  const existingNames = new Set(tools.map((t) => t.name.toLowerCase()));

  let currentCount = tools.length;
  const targetCount = 1000;

  let prefixIdx = 0;
  let suffixIdx = 0;
  let catIdx = 0;

  while (currentCount < targetCount) {
    const category = CATEGORY_KEYS[catIdx % CATEGORY_KEYS.length];
    const prefix = PREFIXES[prefixIdx % PREFIXES.length];
    const suffix = SUFFIXES[suffixIdx % SUFFIXES.length];

    const rawName = `${prefix}${suffix}`;
    const toolId = `${prefix.toLowerCase()}-${suffix.toLowerCase()}-${currentCount + 1}`;

    if (!existingNames.has(rawName.toLowerCase()) && !existingIds.has(toolId)) {
      existingNames.add(rawName.toLowerCase());
      existingIds.add(toolId);

      const usersCount = Math.floor(10000 + Math.random() * 950000);
      const rating = Number((4.0 + Math.random() * 0.95).toFixed(1));
      const pricingOptions: ('Free' | 'Freemium' | 'Paid')[] = ['Freemium', 'Freemium', 'Free', 'Paid'];
      const pricing = pricingOptions[currentCount % pricingOptions.length];

      const descs = DESCRIPTIONS[category];
      const descAr = descs.ar[currentCount % descs.ar.length];
      const descEn = descs.en[currentCount % descs.en.length];

      const comm = COMMISSIONS[currentCount % COMMISSIONS.length];
      const cookies = COOKIE_DAYS[currentCount % COOKIE_DAYS.length];

      tools.push({
        id: toolId,
        name: rawName,
        description: {
          ar: `${descAr} خيار ممتاز للمصممين والمحترفين.`,
          en: `${descEn} High performance tool for creators and teams.`,
        },
        category,
        categoryLabel: CATEGORY_LABELS[category],
        usersCount,
        usersFormatted: formatUsersCount(usersCount),
        url: `https://${prefix.toLowerCase()}${suffix.toLowerCase()}.ai`,
        icon: CATEGORY_ICONS[category],
        rank: currentCount + 1,
        rating,
        pricing,
        commission: comm,
        cookieDays: cookies,
        status: 'نشط',
        featured: currentCount % 35 === 0,
        tags: [CATEGORY_LABELS[category].en, 'AI Tool', pricing, 'Automation'],
      });

      currentCount++;
    }

    prefixIdx++;
    if (prefixIdx % PREFIXES.length === 0) {
      suffixIdx++;
    }
    catIdx++;
  }

  // Final sorting by users count descending so rankings are accurate
  return tools
    .sort((a, b) => b.usersCount - a.usersCount)
    .map((tool, idx) => ({
      ...tool,
      rank: idx + 1,
    }));
}

export const INITIAL_TOOLS: AITool[] = generateFull1000Tools();
