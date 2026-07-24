import React from 'react';
import { Language } from '../types';
import { Waves, Sparkles, Layers, Users, Trophy, Heart } from 'lucide-react';

interface FooterProps {
  language: Language;
  totalToolsCount: number;
  totalUsersFormatted: string;
  topToolName: string;
}

export const Footer: React.FC<FooterProps> = ({
  language,
  totalToolsCount,
  totalUsersFormatted,
  topToolName,
}) => {
  const isAr = language === 'ar';

  return (
    <footer className="w-full bg-[#0b0f1a] border-t border-[#283141] mt-16 pt-12 pb-8 text-[#a0b6d9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Banner Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10 p-6 rounded-3xl bg-[#141c2b] border border-[#283141]">
          
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#1e2638] text-[#0072ff] border border-[#283141] flex items-center justify-center">
              <Layers className="w-6 h-6 text-[#0072ff]" />
            </div>
            <div>
              <p className="text-xs text-[#a0b6d9] uppercase tracking-wider">
                {isAr ? 'إجمالي عدد الأدوات' : 'Total Tools'}
              </p>
              <p className="text-xl font-extrabold text-[#eaeef2]">
                {totalToolsCount} {isAr ? 'أداة ذكية' : 'AI Tools'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#1e2638] text-[#0072ff] border border-[#283141] flex items-center justify-center">
              <Users className="w-6 h-6 text-[#0072ff]" />
            </div>
            <div>
              <p className="text-xs text-[#a0b6d9] uppercase tracking-wider">
                {isAr ? 'إجمالي عدد المستخدمين' : 'Total Active Users'}
              </p>
              <p className="text-xl font-extrabold text-[#eaeef2]">
                {totalUsersFormatted} {isAr ? 'مستخدم' : 'Users'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#1e2638] text-[#ffd700] border border-[#ffd700]/30 flex items-center justify-center">
              <Trophy className="w-6 h-6 text-[#ffd700]" />
            </div>
            <div>
              <p className="text-xs text-[#a0b6d9] uppercase tracking-wider">
                {isAr ? 'الأداة الأكثر استخداماً' : 'Most Popular Tool'}
              </p>
              <p className="text-xl font-extrabold text-[#ffd700] flex items-center gap-1.5">
                <span>{topToolName}</span>
                <span className="text-sm">👑</span>
              </p>
            </div>
          </div>

        </div>

        {/* Footer Brand Tagline */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-8 border-b border-[#283141]">
          <div className="flex items-center gap-3 text-center sm:text-right">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#0072ff] text-white">
              <Waves className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#eaeef2]">
                {isAr ? 'Oceans of AI — محيطات الذكاء الاصطناعي' : 'Oceans of AI'}
              </h2>
              <p className="text-xs text-[#a0b6d9]">
                {isAr
                  ? 'جميع أدوات الذكاء الاصطناعي في مكان واحد'
                  : 'All AI tools and applications in one single place'}
              </p>
            </div>
          </div>

          <div className="text-center sm:text-left text-xs text-[#a0b6d9]">
            <p className="mb-1">
              {isAr
                ? 'مرتبة أسبوعياً حسب إحصائيات الاستخدام والقوة'
                : 'Ranked weekly by global active user statistics'}
            </p>
            <p className="text-[#a0b6d9]/60">
              © {new Date().getFullYear()} Oceans of AI. {isAr ? 'جميع الحقوق محفوظة' : 'All rights reserved.'}
            </p>
          </div>
        </div>

        {/* Bottom Note */}
        <div className="mt-6 text-center text-xs text-[#a0b6d9]/70 flex items-center justify-center gap-1.5">
          <span>{isAr ? 'تم التصميم والتطوير بـ' : 'Crafted with precision for'}</span>
          <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />
          <span>Oceans of AI Directory</span>
        </div>

      </div>
    </footer>
  );
};
