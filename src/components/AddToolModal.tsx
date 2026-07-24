import React, { useState } from 'react';
import { AITool, ToolCategory, Language } from '../types';
import { X, Plus, Sparkles } from 'lucide-react';

interface AddToolModalProps {
  language: Language;
  onClose: () => void;
  onAddTool: (newTool: AITool) => void;
  currentToolsCount: number;
}

export const AddToolModal: React.FC<AddToolModalProps> = ({
  language,
  onClose,
  onAddTool,
  currentToolsCount,
}) => {
  const isAr = language === 'ar';

  const [name, setName] = useState('');
  const [descAr, setDescAr] = useState('');
  const [descEn, setDescEn] = useState('');
  const [category, setCategory] = useState<ToolCategory>('chatbot');
  const [url, setUrl] = useState('');
  const [icon, setIcon] = useState('✨');
  const [usersCount, setUsersCount] = useState(500000);
  const [pricing, setPricing] = useState<'Free' | 'Freemium' | 'Paid'>('Freemium');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !url) return;

    let usersFormatted = `${(usersCount / 1000).toFixed(0)}K`;
    if (usersCount >= 1000000) {
      usersFormatted = `${(usersCount / 1000000).toFixed(1)}M`;
    }

    const categoryLabels: Record<ToolCategory, { ar: string; en: string }> = {
      all: { ar: 'عام', en: 'General' },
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

    const newTool: AITool = {
      id: `custom-${Date.now()}`,
      name,
      description: {
        ar: descAr || name,
        en: descEn || descAr || name,
      },
      category,
      categoryLabel: categoryLabels[category] || { ar: 'عام', en: 'General' },
      usersCount,
      usersFormatted,
      url: url.startsWith('http') ? url : `https://${url}`,
      icon: icon || '✨',
      rank: currentToolsCount + 1,
      rating: 4.5,
      pricing,
      isCustom: true,
      tags: ['Community', category],
    };

    onAddTool(newTool);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div 
        className="relative w-full max-w-lg bg-[#141c2b] border border-[#283141] rounded-3xl p-6 shadow-2xl text-[#eaeef2]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#283141]">
          <h2 className="text-xl font-extrabold flex items-center gap-2">
            <Plus className="w-5 h-5 text-[#0072ff]" />
            <span>{isAr ? 'إضافة أداة ذكاء اصطناعي جديدة' : 'Add New AI Tool'}</span>
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-[#1e2638] text-[#a0b6d9] hover:text-[#eaeef2] border border-[#283141]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
          <div>
            <label className="block text-[#a0b6d9] font-medium mb-1">
              {isAr ? 'اسم الأداة *' : 'Tool Name *'}
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Claude 3.5 Sonnet"
              className="w-full bg-[#1e2638] border border-[#283141] rounded-xl px-3.5 py-2.5 text-[#eaeef2] focus:outline-none focus:border-[#0072ff]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[#a0b6d9] font-medium mb-1">
                {isAr ? 'رابط الموقع الرسمي *' : 'Official Website URL *'}
              </label>
              <input
                type="url"
                required
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://example.ai"
                className="w-full bg-[#1e2638] border border-[#283141] rounded-xl px-3.5 py-2.5 text-[#eaeef2] focus:outline-none focus:border-[#0072ff]"
              />
            </div>

            <div>
              <label className="block text-[#a0b6d9] font-medium mb-1">
                {isAr ? 'الأيقونة (تعبير تعبيري)' : 'Emoji Icon'}
              </label>
              <input
                type="text"
                value={icon}
                onChange={(e) => setIcon(e.target.value)}
                placeholder="🚀"
                className="w-full bg-[#1e2638] border border-[#283141] rounded-xl px-3.5 py-2.5 text-[#eaeef2] focus:outline-none focus:border-[#0072ff]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[#a0b6d9] font-medium mb-1">
                {isAr ? 'التصنيف' : 'Category'}
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ToolCategory)}
                className="w-full bg-[#1e2638] border border-[#283141] rounded-xl px-3.5 py-2.5 text-[#eaeef2] focus:outline-none focus:border-[#0072ff]"
              >
                <option value="chatbot">{isAr ? 'شات بوت' : 'Chatbot'}</option>
                <option value="images_video">{isAr ? 'صور وتصميم' : 'Images & Design'}</option>
                <option value="video">{isAr ? 'فيديو' : 'Video'}</option>
                <option value="audio_music">{isAr ? 'صوت وموسيقى' : 'Audio & Music'}</option>
                <option value="writing">{isAr ? 'كتابة وSEO' : 'Writing & SEO'}</option>
                <option value="coding">{isAr ? 'برمجة وتطوير' : 'Coding & Dev'}</option>
                <option value="productivity">{isAr ? 'إنتاجية' : 'Productivity'}</option>
                <option value="marketing">{isAr ? 'تسويق' : 'Marketing'}</option>
                <option value="automation">{isAr ? 'أتمتة ووكلاء' : 'Automation'}</option>
                <option value="research">{isAr ? 'بحث وتحليل' : 'Research'}</option>
                <option value="website">{isAr ? 'بناء مواقع' : 'Websites'}</option>
                <option value="3d_design">{isAr ? 'تصميم 3D' : '3D Design'}</option>
                <option value="education">{isAr ? 'تعليم' : 'Education'}</option>
                <option value="business_finance">{isAr ? 'أعمال ومالية' : 'Business'}</option>
              </select>
            </div>

            <div>
              <label className="block text-[#a0b6d9] font-medium mb-1">
                {isAr ? 'نوع الاشتراك' : 'Pricing'}
              </label>
              <select
                value={pricing}
                onChange={(e) => setPricing(e.target.value as 'Free' | 'Freemium' | 'Paid')}
                className="w-full bg-[#1e2638] border border-[#283141] rounded-xl px-3.5 py-2.5 text-[#eaeef2] focus:outline-none focus:border-[#0072ff]"
              >
                <option value="Free">{isAr ? 'مجاني (Free)' : 'Free'}</option>
                <option value="Freemium">{isAr ? 'جزئياً (Freemium)' : 'Freemium'}</option>
                <option value="Paid">{isAr ? 'مدفوع (Paid)' : 'Paid'}</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[#a0b6d9] font-medium mb-1">
              {isAr ? 'عدد المستخدمين التقريبي' : 'Estimated Users Count'}
            </label>
            <input
              type="number"
              value={usersCount}
              onChange={(e) => setUsersCount(Number(e.target.value))}
              className="w-full bg-[#1e2638] border border-[#283141] rounded-xl px-3.5 py-2.5 text-[#eaeef2] focus:outline-none focus:border-[#0072ff]"
            />
          </div>

          <div>
            <label className="block text-[#a0b6d9] font-medium mb-1">
              {isAr ? 'وصف مختصر (بالعربية)' : 'Short Description (Arabic)'}
            </label>
            <textarea
              rows={2}
              value={descAr}
              onChange={(e) => setDescAr(e.target.value)}
              placeholder={isAr ? 'وصف أداة الذكاء الاصطناعي...' : 'Tool description in Arabic...'}
              className="w-full bg-[#1e2638] border border-[#283141] rounded-xl px-3.5 py-2 text-[#eaeef2] focus:outline-none focus:border-[#0072ff]"
            />
          </div>

          <div className="pt-3 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-[#1e2638] text-[#a0b6d9] hover:text-[#eaeef2] border border-[#283141]"
            >
              {isAr ? 'إلغاء' : 'Cancel'}
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-[#0072ff] text-white font-bold hover:bg-[#0052cc] transition-colors"
            >
              {isAr ? 'حفظ وإضافة' : 'Save & Add'}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
