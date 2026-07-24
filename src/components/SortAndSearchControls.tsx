import React from 'react';
import { SortBy, Language } from '../types';
import { ArrowUpDown, Filter, Sparkles, Trophy } from 'lucide-react';

interface SortAndSearchControlsProps {
  sortBy: SortBy;
  onSortChange: (sort: SortBy) => void;
  language: Language;
  pricingFilter: string;
  onPricingFilterChange: (p: string) => void;
  activeToolsCount: number;
  totalToolsCount: number;
}

export const SortAndSearchControls: React.FC<SortAndSearchControlsProps> = ({
  sortBy,
  onSortChange,
  language,
  pricingFilter,
  onPricingFilterChange,
  activeToolsCount,
  totalToolsCount,
}) => {
  const isAr = language === 'ar';

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-[#141c2b] p-3 sm:p-4 rounded-2xl border border-[#283141] my-4">
      
      {/* Popularity Badge & Results Count */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#1e2638] text-[#ffd700] border border-[#ffd700]/30 font-bold text-xs sm:text-sm">
          <Trophy className="w-4 h-4 text-[#ffd700]" />
          <span>{isAr ? 'الأكثر شهرة (POPULAR)' : 'POPULAR RANKING'}</span>
        </div>
        <span className="text-xs sm:text-sm text-[#a0b6d9]">
          {isAr
            ? `عرض ${activeToolsCount} من أصل ${totalToolsCount} أداة`
            : `Showing ${activeToolsCount} of ${totalToolsCount} tools`}
        </span>
      </div>

      {/* Sorting & Pricing Filters */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-3 w-full sm:w-auto justify-end">
        
        {/* Pricing Filter */}
        <div className="flex items-center gap-1.5 bg-[#1e2638] px-2.5 py-1.5 rounded-xl border border-[#283141] text-xs">
          <Filter className="w-3.5 h-3.5 text-[#a0b6d9]" />
          <select
            value={pricingFilter}
            onChange={(e) => onPricingFilterChange(e.target.value)}
            className="bg-transparent text-[#eaeef2] focus:outline-none cursor-pointer pr-1"
          >
            <option value="all" className="bg-[#1e2638] text-[#eaeef2]">
              {isAr ? 'جميع الخطط' : 'All Pricing'}
            </option>
            <option value="Free" className="bg-[#1e2638] text-[#eaeef2]">
              {isAr ? 'مجاني بالكامل (Free)' : 'Free'}
            </option>
            <option value="Freemium" className="bg-[#1e2638] text-[#eaeef2]">
              {isAr ? 'مجاني جزئياً (Freemium)' : 'Freemium'}
            </option>
          </select>
        </div>

        {/* Sort Dropdown */}
        <div className="flex items-center gap-1.5 bg-[#1e2638] px-2.5 py-1.5 rounded-xl border border-[#283141] text-xs">
          <ArrowUpDown className="w-3.5 h-3.5 text-[#a0b6d9]" />
          <span className="text-[#a0b6d9] hidden sm:inline">{isAr ? 'الترتيب:' : 'Sort:'}</span>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortBy)}
            className="bg-transparent text-[#eaeef2] font-semibold focus:outline-none cursor-pointer"
          >
            <option value="rank" className="bg-[#1e2638] text-[#eaeef2]">
              {isAr ? 'الأعلى استخداماً (الترتيب)' : 'Most Used (Rank)'}
            </option>
            <option value="users" className="bg-[#1e2638] text-[#eaeef2]">
              {isAr ? 'عدد المستخدمين' : 'Users Count'}
            </option>
            <option value="rating" className="bg-[#1e2638] text-[#eaeef2]">
              {isAr ? 'الأعلى تقييماً' : 'Highest Rated'}
            </option>
            <option value="name" className="bg-[#1e2638] text-[#eaeef2]">
              {isAr ? 'الاسم (أبجدياً)' : 'Name (A-Z)'}
            </option>
          </select>
        </div>

      </div>
    </div>
  );
};
