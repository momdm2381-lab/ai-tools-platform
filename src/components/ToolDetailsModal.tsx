import React, { useState } from 'react';
import { AITool, Language } from '../types';
import { X, ExternalLink, Star, Users, Award, CheckCircle, Copy, Check, Sparkles, Globe, Tag } from 'lucide-react';

interface ToolDetailsModalProps {
  tool: AITool | null;
  language: Language;
  onClose: () => void;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}

export const ToolDetailsModal: React.FC<ToolDetailsModalProps> = ({
  tool,
  language,
  onClose,
  isFavorite,
  onToggleFavorite,
}) => {
  if (!tool) return null;

  const isAr = language === 'ar';
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(tool.url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div 
        className="relative w-full max-w-2xl bg-[#141c2b] border border-[#283141] rounded-3xl p-6 shadow-2xl text-[#eaeef2] overflow-hidden max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Background Glow */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#0072ff] via-[#ffd700] to-[#0072ff]"></div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 left-4 p-2 rounded-xl bg-[#1e2638] text-[#a0b6d9] hover:text-[#eaeef2] border border-[#283141] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Tool Header */}
        <div className="flex items-start gap-4 mt-2 mb-6">
          <div className="w-16 h-16 rounded-2xl bg-[#1e2638] border border-[#283141] flex items-center justify-center text-4xl shadow-md">
            {tool.icon}
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-2xl font-extrabold text-[#eaeef2]">{tool.name}</h2>
              {tool.rank === 1 && <span className="text-xl">👑</span>}
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#ffd700]/20 text-[#ffd700] border border-[#ffd700]/40">
                #{tool.rank} {isAr ? 'في الترتيب العام' : 'Overall Rank'}
              </span>
            </div>
            <p className="text-sm text-[#a0b6d9] mt-1 flex items-center gap-2">
              <Tag className="w-3.5 h-3.5 text-[#0072ff]" />
              <span>{tool.categoryLabel[language]}</span>
              <span>•</span>
              <span className="text-[#ffd700] font-semibold">{tool.pricing || 'Freemium'}</span>
            </p>
          </div>
        </div>

        {/* Main Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 my-6">
          <div className="bg-[#1e2638] p-3.5 rounded-2xl border border-[#283141]">
            <p className="text-xs text-[#a0b6d9] mb-1 flex items-center gap-1">
              <Users className="w-3.5 h-3.5 text-[#0072ff]" />
              {isAr ? 'عدد المستخدمين' : 'Active Users'}
            </p>
            <p className="text-lg font-bold text-[#eaeef2]">{tool.usersFormatted}</p>
          </div>

          <div className="bg-[#1e2638] p-3.5 rounded-2xl border border-[#283141]">
            <p className="text-xs text-[#a0b6d9] mb-1 flex items-center gap-1">
              <Star className="w-3.5 h-3.5 text-[#ffd700]" />
              {isAr ? 'التقييم' : 'User Rating'}
            </p>
            <p className="text-lg font-bold text-[#ffd700] flex items-center gap-1">
              {tool.rating} <span className="text-xs text-[#a0b6d9]">/ 5.0</span>
            </p>
          </div>

          <div className="bg-[#1e2638] p-3.5 rounded-2xl border border-[#283141] col-span-2 sm:col-span-1">
            <p className="text-xs text-[#a0b6d9] mb-1 flex items-center gap-1">
              <Award className="w-3.5 h-3.5 text-[#0072ff]" />
              {isAr ? 'حالة الاعتماد' : 'Verification'}
            </p>
            <p className="text-xs font-semibold text-emerald-400 flex items-center gap-1 mt-1">
              <CheckCircle className="w-3.5 h-3.5" />
              {isAr ? 'موقع رسمي موثوق' : 'Verified Official'}
            </p>
          </div>
        </div>

        {/* Affiliate & Program Info if available */}
        {(tool.commission || tool.cookieDays) && (
          <div className="bg-[#1e2638]/80 p-4 rounded-2xl border border-[#0072ff]/30 mb-6 flex flex-wrap items-center justify-between gap-3 text-xs">
            {tool.commission && (
              <div>
                <span className="text-[#a0b6d9] block font-medium">{isAr ? 'عمولة التسويق / الشراكة:' : 'Affiliate Commission:'}</span>
                <span className="text-emerald-400 font-bold text-sm">{tool.commission}</span>
              </div>
            )}
            {tool.cookieDays && (
              <div>
                <span className="text-[#a0b6d9] block font-medium">{isAr ? 'مدة الكوكي (Cookie):' : 'Cookie Duration:'}</span>
                <span className="text-[#ffd700] font-bold text-sm">{tool.cookieDays}</span>
              </div>
            )}
            {tool.status && (
              <div>
                <span className="text-[#a0b6d9] block font-medium">{isAr ? 'الحالة:' : 'Status:'}</span>
                <span className="text-sky-400 font-bold text-sm">{tool.status}</span>
              </div>
            )}
          </div>
        )}

        {/* Full Description */}
        <div className="my-6">
          <h3 className="text-sm font-bold text-[#a0b6d9] mb-2 uppercase tracking-wider">
            {isAr ? 'عن الأداة' : 'About Tool'}
          </h3>
          <p className="text-base text-[#eaeef2] bg-[#1e2638]/50 p-4 rounded-2xl border border-[#283141] leading-relaxed">
            {tool.description[language]}
          </p>
        </div>

        {/* Tags */}
        {tool.tags && tool.tags.length > 0 && (
          <div className="mb-6">
            <h3 className="text-xs font-bold text-[#a0b6d9] mb-2">
              {isAr ? 'الكلمات المفتاحية:' : 'Tags:'}
            </h3>
            <div className="flex flex-wrap gap-2">
              {tool.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-xl bg-[#1e2638] text-[#a0b6d9] text-xs border border-[#283141]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Actions Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-[#283141]">
          
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => onToggleFavorite(tool.id)}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-3 rounded-2xl text-xs sm:text-sm font-semibold border transition-all ${
                isFavorite
                  ? 'bg-[#ffd700]/20 text-[#ffd700] border-[#ffd700]'
                  : 'bg-[#1e2638] text-[#a0b6d9] border-[#283141] hover:text-[#eaeef2]'
              }`}
            >
              <Star className={`w-4 h-4 ${isFavorite ? 'fill-[#ffd700]' : ''}`} />
              <span>{isFavorite ? (isAr ? 'مُفضلة' : 'Favorited') : (isAr ? 'إضافة للمفضلة' : 'Add Favorite')}</span>
            </button>

            <button
              onClick={handleCopyLink}
              className="flex items-center justify-center gap-2 px-4 py-3 rounded-2xl text-xs sm:text-sm font-semibold bg-[#1e2638] text-[#a0b6d9] border border-[#283141] hover:text-[#eaeef2] transition-colors"
              title={isAr ? 'نسخ رابط الأداة' : 'Copy link'}
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? (isAr ? 'تم النسخ!' : 'Copied!') : (isAr ? 'نسخ الرابط' : 'Copy Link')}</span>
            </button>
          </div>

          <a
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-2xl text-sm font-bold bg-gradient-to-r from-[#0072ff] to-[#0052cc] text-white shadow-lg blue-glow hover:scale-[1.02] active:scale-95 transition-all"
          >
            <span>{isAr ? 'زيارة الموقع الرسمي' : 'Visit Official Website'}</span>
            <ExternalLink className="w-4 h-4" />
          </a>

        </div>

      </div>
    </div>
  );
};
