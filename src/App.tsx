import React, { useState, useEffect, useMemo } from 'react';
import { AITool, ToolCategory, Language, SortBy } from './types';
import { INITIAL_TOOLS, formatUsersCount } from './data/toolsData';
import { safeGetStorage, safeSetStorage } from './utils/storage';
import { Header } from './components/Header';
import { CategoryFilter } from './components/CategoryFilter';
import { SortAndSearchControls } from './components/SortAndSearchControls';
import { ToolCard } from './components/ToolCard';
import { ToolDetailsModal } from './components/ToolDetailsModal';
import { CompareModal } from './components/CompareModal';
import { AddToolModal } from './components/AddToolModal';
import { Footer } from './components/Footer';
import { Sparkles, AlertCircle, RefreshCw, Info } from 'lucide-react';

export default function App() {
  // State
  const [language, setLanguage] = useState<Language>('ar');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<ToolCategory>('all');
  const [sortBy, setSortBy] = useState<SortBy>('rank');
  const [pricingFilter, setPricingFilter] = useState<string>('all');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Favorites & Custom Tools in localStorage
  const [favorites, setFavorites] = useState<string[]>(() =>
    safeGetStorage<string[]>('oceans_ai_favorites', [])
  );

  const [customTools, setCustomTools] = useState<AITool[]>(() =>
    safeGetStorage<AITool[]>('oceans_ai_custom_tools', [])
  );

  // Comparison list
  const [compareIds, setCompareIds] = useState<string[]>([]);

  // Modals
  const [activeDetailsTool, setActiveDetailsTool] = useState<AITool | null>(null);
  const [isCompareOpen, setIsCompareOpen] = useState<boolean>(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);

  // Pagination / Incremental loading state for 1000 tools performance
  const [visibleCount, setVisibleCount] = useState<number>(60);

  // Reset pagination on filter or category change
  useEffect(() => {
    setVisibleCount(60);
  }, [selectedCategory, searchQuery, pricingFilter, showFavoritesOnly, sortBy]);

  // Update HTML dir & lang attributes on language change
  useEffect(() => {
    document.documentElement.setAttribute('dir', language === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', language);
  }, [language]);

  // Save favorites to localStorage
  useEffect(() => {
    safeSetStorage('oceans_ai_favorites', favorites);
  }, [favorites]);

  // Save custom tools to localStorage
  useEffect(() => {
    safeSetStorage('oceans_ai_custom_tools', customTools);
  }, [customTools]);

  // Toast timer cleanup
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => setToastMessage(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  // Combined Tools list
  const allTools = useMemo(() => {
    const combined = [...INITIAL_TOOLS, ...customTools];
    // Re-rank combined list by users count descending
    return combined
      .sort((a, b) => b.usersCount - a.usersCount)
      .map((tool, index) => ({
        ...tool,
        rank: index + 1,
      }));
  }, [customTools]);

  // Toggle favorite
  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Toggle compare selection (Max 3 tools)
  const handleToggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 3) {
        setToastMessage(
          language === 'ar'
            ? 'يمكنك مقارنة 3 أدوات كحد أقصى في نفس الوقت.'
            : 'You can compare up to 3 tools at once.'
        );
        return prev;
      }
      return [...prev, id];
    });
  };

  // Add custom tool handler
  const handleAddTool = (newTool: AITool) => {
    setCustomTools((prev) => [newTool, ...prev]);
  };

  // Filter & Sort Logic
  const filteredTools = useMemo(() => {
    return allTools
      .filter((tool) => {
        // Category filter
        if (selectedCategory !== 'all' && tool.category !== selectedCategory) {
          return false;
        }

        // Favorites filter
        if (showFavoritesOnly && !favorites.includes(tool.id)) {
          return false;
        }

        // Pricing filter
        if (pricingFilter !== 'all' && tool.pricing !== pricingFilter) {
          return false;
        }

        // Search query filter
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          const nameMatch = tool.name.toLowerCase().includes(q);
          const descArMatch = tool.description.ar.toLowerCase().includes(q);
          const descEnMatch = tool.description.en.toLowerCase().includes(q);
          const catArMatch = tool.categoryLabel.ar.toLowerCase().includes(q);
          const catEnMatch = tool.categoryLabel.en.toLowerCase().includes(q);
          const tagMatch = tool.tags?.some((t) => t.toLowerCase().includes(q));

          if (
            !nameMatch &&
            !descArMatch &&
            !descEnMatch &&
            !catArMatch &&
            !catEnMatch &&
            !tagMatch
          ) {
            return false;
          }
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'users') return b.usersCount - a.usersCount;
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        // Default: Rank
        return a.rank - b.rank;
      });
  }, [allTools, selectedCategory, showFavoritesOnly, favorites, pricingFilter, searchQuery, sortBy]);

  // Category counts calculation
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: allTools.length };
    allTools.forEach((tool) => {
      counts[tool.category] = (counts[tool.category] || 0) + 1;
    });
    return counts;
  }, [allTools]);

  // Aggregate Users Total
  const totalUsersAggregate = useMemo(() => {
    const total = allTools.reduce((acc, curr) => acc + curr.usersCount, 0);
    return formatUsersCount(total);
  }, [allTools]);

  // Top tool name
  const topTool = allTools.find((t) => t.rank === 1) || allTools[0];

  const comparedTools = useMemo(() => {
    return allTools.filter((t) => compareIds.includes(t.id));
  }, [allTools, compareIds]);

  return (
    <div className="min-h-screen bg-[#0b0f1a] text-[#eaeef2] flex flex-col justify-between selection:bg-[#0072ff] selection:text-white">
      
      {/* Header */}
      <Header
        language={language}
        onLanguageToggle={() => setLanguage((prev) => (prev === 'ar' ? 'en' : 'ar'))}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        favoritesCount={favorites.length}
        showFavoritesOnly={showFavoritesOnly}
        onToggleFavoritesOnly={() => setShowFavoritesOnly((prev) => !prev)}
        compareCount={compareIds.length}
        onOpenCompare={() => setIsCompareOpen(true)}
        onOpenAddModal={() => setIsAddModalOpen(true)}
        totalToolsCount={allTools.length}
        totalUsersFormatted={totalUsersAggregate}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#1e2638] text-white border border-[#0072ff] px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 text-sm font-medium animate-bounce">
          <Info className="w-5 h-5 text-[#0072ff] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 flex-1 w-full">
        
        {/* Category Filter Tabs */}
        <CategoryFilter
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          language={language}
          categoryCounts={categoryCounts}
        />

        {/* Sort and Filter Controls */}
        <SortAndSearchControls
          sortBy={sortBy}
          onSortChange={setSortBy}
          language={language}
          pricingFilter={pricingFilter}
          onPricingFilterChange={setPricingFilter}
          activeToolsCount={filteredTools.length}
          totalToolsCount={allTools.length}
        />

        {/* Active Filters Bar if searching or filtering */}
        {(searchQuery || showFavoritesOnly || pricingFilter !== 'all' || selectedCategory !== 'all') && (
          <div className="flex flex-wrap items-center gap-2 mb-6 text-xs text-[#a0b6d9] bg-[#1e2638]/60 p-3 rounded-xl border border-[#283141]">
            <span>{language === 'ar' ? 'التصفية النشطة:' : 'Active Filters:'}</span>
            {searchQuery && (
              <span className="bg-[#0072ff]/20 text-[#0072ff] border border-[#0072ff]/30 px-2.5 py-1 rounded-lg">
                "{searchQuery}"
              </span>
            )}
            {showFavoritesOnly && (
              <span className="bg-[#ffd700]/20 text-[#ffd700] border border-[#ffd700]/30 px-2.5 py-1 rounded-lg">
                {language === 'ar' ? 'المفضلة فقط' : 'Favorites Only'}
              </span>
            )}
            {pricingFilter !== 'all' && (
              <span className="bg-[#1e2638] text-[#eaeef2] border border-[#283141] px-2.5 py-1 rounded-lg">
                {pricingFilter}
              </span>
            )}
            <button
              onClick={() => {
                setSearchQuery('');
                setShowFavoritesOnly(false);
                setPricingFilter('all');
                setSelectedCategory('all');
              }}
              className="text-[#0072ff] hover:underline font-semibold ml-auto flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" />
              <span>{language === 'ar' ? 'إعادة ضبط التصفية' : 'Reset Filters'}</span>
            </button>
          </div>
        )}

        {/* Tools Cards Grid - Responsive Grid with 22px gap specified */}
        {filteredTools.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-[22px]">
              {filteredTools.slice(0, visibleCount).map((tool) => (
                <ToolCard
                  key={tool.id}
                  tool={tool}
                  isFirst={tool.rank === 1 && selectedCategory === 'all' && !searchQuery}
                  language={language}
                  isFavorite={favorites.includes(tool.id)}
                  onToggleFavorite={handleToggleFavorite}
                  isCompared={compareIds.includes(tool.id)}
                  onToggleCompare={handleToggleCompare}
                  onOpenDetails={setActiveDetailsTool}
                />
              ))}
            </div>

            {/* Load More Button for 1000 Tools */}
            {visibleCount < filteredTools.length && (
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-10">
                <button
                  onClick={() => setVisibleCount((prev) => prev + 60)}
                  className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-[#0072ff] to-[#0052cc] text-white font-bold text-sm shadow-lg blue-glow hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>
                    {language === 'ar'
                      ? `عرض المزيد من الأدوات (متبقي ${filteredTools.length - visibleCount})`
                      : `Load More Tools (${filteredTools.length - visibleCount} remaining)`}
                  </span>
                </button>

                <button
                  onClick={() => setVisibleCount(filteredTools.length)}
                  className="px-6 py-3.5 rounded-2xl bg-[#1e2638] text-[#a0b6d9] hover:text-[#eaeef2] font-semibold text-xs border border-[#283141] hover:bg-[#283141] transition-all cursor-pointer"
                >
                  {language === 'ar'
                    ? `عرض الكل دفعة واحدة (${filteredTools.length} أداة)`
                    : `Show All (${filteredTools.length} tools)`}
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="py-16 text-center bg-[#141c2b] border border-[#283141] rounded-3xl p-8 my-8">
            <AlertCircle className="w-12 h-12 text-[#a0b6d9] mx-auto mb-3" />
            <h3 className="text-lg font-bold text-[#eaeef2]">
              {language === 'ar' ? 'لم يتم العثور على نتائج' : 'No tools found'}
            </h3>
            <p className="text-sm text-[#a0b6d9] mt-1 max-w-md mx-auto">
              {language === 'ar'
                ? 'جرب البحث بكلمات مختلفة أو تغيير التصفية الحالية'
                : 'Try searching with different terms or reset active filters'}
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setShowFavoritesOnly(false);
                setPricingFilter('all');
                setSelectedCategory('all');
              }}
              className="mt-4 px-5 py-2.5 rounded-xl bg-[#0072ff] text-white text-xs font-bold hover:bg-[#0052cc] transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>{language === 'ar' ? 'إظهار جميع الأدوات' : 'Show All Tools'}</span>
            </button>
          </div>
        )}

      </main>

      {/* Footer */}
      <Footer
        language={language}
        totalToolsCount={allTools.length}
        totalUsersFormatted={totalUsersAggregate}
        topToolName={topTool ? topTool.name : 'ChatGPT'}
      />

      {/* Details Modal */}
      {activeDetailsTool && (
        <ToolDetailsModal
          tool={activeDetailsTool}
          language={language}
          onClose={() => setActiveDetailsTool(null)}
          isFavorite={favorites.includes(activeDetailsTool.id)}
          onToggleFavorite={handleToggleFavorite}
        />
      )}

      {/* Compare Modal */}
      {isCompareOpen && (
        <CompareModal
          comparedTools={comparedTools}
          language={language}
          onClose={() => setIsCompareOpen(false)}
          onRemoveFromCompare={(id) => setCompareIds((prev) => prev.filter((item) => item !== id))}
          onClearCompare={() => setCompareIds([])}
        />
      )}

      {/* Add Tool Modal */}
      {isAddModalOpen && (
        <AddToolModal
          language={language}
          onClose={() => setIsAddModalOpen(false)}
          onAddTool={handleAddTool}
          currentToolsCount={allTools.length}
        />
      )}

    </div>
  );
}
