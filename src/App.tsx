/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { 
  Search, 
  ChevronRight, 
  Info, 
  Eye, 
  Layers, 
  Sun, 
  Moon,
  Glasses, 
  Settings, 
  Plus, 
  X,
  Calculator,
  Printer,
  FileText
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { LENS_DATA, Category, PriceItem } from './data';
import { EducationalMaterials } from './components/EducationalMaterials';
import { OptiCalc } from './components/OptiCalc';

interface CategorySectionProps {
  category: Category;
}

const CategorySection = ({ category }: any) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <h3 className="text-sm font-bold uppercase tracking-widest text-[#78716C] dark:text-[#A8A29E]">{category.title}</h3>
        <div className="flex-1 h-px bg-[#E7E5E4] dark:bg-[#292524]" />
      </div>
      <div className="rainbow-border rounded-xl">
        <div className="bg-white dark:bg-[#1C1917] rounded-xl border border-[#E7E5E4] dark:border-[#292524] overflow-hidden shadow-sm">
          <div className="divide-y divide-[#E7E5E4] dark:divide-[#292524]">
            {category.items.map((item: any, idx: number) => (
              <div 
                key={idx} 
                className="grid grid-cols-[1fr_120px] items-center px-5 py-4 hover:bg-[#FAFAF9] dark:hover:bg-[#292524]/50 transition-colors"
              >
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-medium text-[#1C1917] dark:text-[#F5F5F4]">{item.name}</span>
                  {item.description && (
                    <span className="text-xs text-[#78716C] dark:text-[#A8A29E] leading-normal max-w-md">{item.description}</span>
                  )}
                </div>
                <span className="text-sm font-mono text-right font-semibold text-[#1C1917] dark:text-[#F5F5F4]">{item.price}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<string>(LENS_DATA[0].id);
  const [searchQuery, setSearchQuery] = useState("");
  const [showOptiCalc, setShowOptiCalc] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('darkMode');
      if (saved !== null) return saved === 'true';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      document.body.classList.add('dark');
      localStorage.setItem('darkMode', 'true');
    } else {
      root.classList.remove('dark');
      document.body.classList.remove('dark');
      localStorage.setItem('darkMode', 'false');
    }
  }, [isDarkMode]);

  const filteredData = useMemo<Category[]>(() => {
    if (!searchQuery) return LENS_DATA;
    return LENS_DATA.map(cat => ({
      ...cat,
      items: cat.items.filter(item => 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cat.title.toLowerCase().includes(searchQuery.toLowerCase())
      )
    })).filter(cat => cat.items.length > 0);
  }, [searchQuery]);

  const currentCategory = LENS_DATA.find(c => c.id === activeCategory) || LENS_DATA[0];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className={isDarkMode ? 'dark' : 'light'}>
      <div className="min-h-screen bg-white dark:bg-[#0C0A09] text-black dark:text-[#F5F5F4] font-sans selection:bg-[#E7E5E4] dark:selection:bg-[#292524] transition-colors duration-500">
        {/* Header */}
      <header className="sticky top-0 z-30 bg-white dark:bg-[#1C1917] border-b border-[#E7E5E4] dark:border-[#292524] px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="rainbow-border rounded-lg overflow-hidden">
            <div className="w-10 h-10 bg-black dark:bg-[#F5F5F4] flex items-center justify-center overflow-hidden">
              <video 
                src="/palpricelist.mp4" 
                autoPlay 
                loop 
                muted 
                playsInline 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight uppercase">PAL Optical</h1>
            <p className="text-[10px] text-gray-500 dark:text-[#A8A29E] font-mono uppercase tracking-widest">Price List • Updated 10/14/25</p>
          </div>
        </div>

        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A8A29E]" size={18} />
          <input 
            type="text"
            placeholder="Search lenses, materials, or brands..."
            className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-[#292524] border-none rounded-full text-sm focus:ring-2 focus:ring-black dark:focus:ring-[#F5F5F4] transition-all outline-none"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-3 bg-gray-100 dark:bg-[#292524] p-1 rounded-full border border-gray-200 dark:border-[#3F3A36] transition-all duration-300">
            <button 
              onClick={() => setIsDarkMode(false)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-300 ${!isDarkMode ? 'bg-white text-black shadow-md scale-105' : 'text-gray-400 hover:text-gray-600'}`}
              title="Light Mode"
            >
              <Sun size={14} className={!isDarkMode ? 'text-orange-500' : ''} />
              <span className={!isDarkMode ? 'opacity-100' : 'opacity-0 w-0 overflow-hidden'}>Light</span>
            </button>
            <button 
              onClick={() => setIsDarkMode(true)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-300 ${isDarkMode ? 'bg-[#1C1917] text-[#F5F5F4] shadow-md scale-105' : 'text-gray-400 hover:text-gray-300'}`}
              title="Dark Mode"
            >
              <Moon size={14} className={isDarkMode ? 'text-blue-400' : ''} />
              <span className={isDarkMode ? 'opacity-100' : 'opacity-0 w-0 overflow-hidden'}>Dark</span>
            </button>
          </div>
          <button 
            onClick={() => setShowOptiCalc(!showOptiCalc)}
            className="flex items-center gap-2 px-4 py-2 bg-black dark:bg-[#F5F5F4] text-white dark:text-[#1C1917] rounded-full text-sm font-medium hover:bg-gray-800 dark:hover:bg-[#D6D3D1] transition-colors"
          >
            <Calculator size={16} />
            <span>OptiCalc</span>
          </button>
          <button 
            onClick={handlePrint}
            className="p-2 text-gray-500 dark:text-[#A8A29E] hover:text-black dark:hover:text-[#F5F5F4] transition-colors"
            title="Print Price List"
          >
            <Printer size={20} />
          </button>
        </div>
      </header>

      <main className="flex flex-col lg:flex-row h-[calc(100vh-81px)] overflow-hidden">
        {/* Sidebar Navigation */}
        <nav className="w-full lg:w-72 bg-white dark:bg-[#1C1917] border-r border-[#E7E5E4] dark:border-[#292524] overflow-y-auto p-4 hidden lg:block">
          <div className="space-y-1">
            <p className="px-3 py-2 text-[10px] font-bold text-gray-400 dark:text-[#78716C] uppercase tracking-widest">Categories</p>
            {LENS_DATA.map((cat) => (
              <div key={cat.id} className={`${activeCategory === cat.id ? 'rainbow-border' : ''} rounded-lg mb-1 transition-all duration-300`}>
                <button
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setSearchQuery("");
                  }}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition-all flex items-center justify-between group ${
                    activeCategory === cat.id 
                      ? 'bg-gray-100 dark:bg-[#292524] font-semibold text-black dark:text-[#F5F5F4]' 
                      : 'bg-white dark:bg-[#1C1917] text-gray-500 dark:text-[#A8A29E] hover:bg-gray-50 dark:hover:bg-[#292524] hover:text-black dark:hover:text-[#F5F5F4]'
                  }`}
                >
                  <span className="truncate">{cat.title}</span>
                  <ChevronRight size={14} className={`transition-transform ${activeCategory === cat.id ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0 group-hover:opacity-50 group-hover:translate-x-0'}`} />
                </button>
              </div>
            ))}

            <div className="pt-6">
              <p className="px-3 py-2 text-[10px] font-bold text-gray-400 dark:text-[#78716C] uppercase tracking-widest">Education</p>
              <div className={`${activeCategory === 'educational-materials' ? 'rainbow-border' : ''} rounded-lg transition-all duration-300`}>
                <button
                  onClick={() => {
                    setActiveCategory("educational-materials");
                    setSearchQuery("");
                  }}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition-all flex items-center justify-between group ${
                    activeCategory === "educational-materials" 
                      ? 'bg-black dark:bg-[#F5F5F4] font-semibold text-white dark:text-[#1C1917]' 
                      : 'bg-white dark:bg-[#1C1917] text-gray-500 dark:text-[#A8A29E] hover:bg-gray-50 dark:hover:bg-[#292524] hover:text-black dark:hover:text-[#F5F5F4]'
                  }`}
                >
                  <span className="truncate">Educational Materials</span>
                  <ChevronRight size={14} className={`transition-transform ${activeCategory === "educational-materials" ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0 group-hover:opacity-50 group-hover:translate-x-0'}`} />
                </button>
              </div>
            </div>
          </div>
        </nav>

        {/* Mobile Category Selector */}
        <div className="lg:hidden p-4 bg-white dark:bg-[#1C1917] border-b border-gray-200 dark:border-[#292524] overflow-x-auto flex gap-2 no-scrollbar">
          {LENS_DATA.map((cat) => (
            <div key={cat.id} className={`${activeCategory === cat.id ? 'rainbow-border' : ''} rounded-full shrink-0 transition-all duration-300`}>
              <button
                onClick={() => setActiveCategory(cat.id)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-medium transition-all ${
                  activeCategory === cat.id 
                    ? 'bg-black dark:bg-[#F5F5F4] text-white dark:text-[#1C1917]' 
                    : 'bg-white dark:bg-[#1C1917] text-gray-500 dark:text-[#A8A29E]'
                }`}
              >
                {cat.title}
              </button>
            </div>
          ))}
          <div className={`${activeCategory === 'educational-materials' ? 'rainbow-border' : ''} rounded-full shrink-0 transition-all duration-300`}>
            <button
              onClick={() => setActiveCategory("educational-materials")}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-medium transition-all ${
                activeCategory === "educational-materials" 
                  ? 'bg-black dark:bg-[#F5F5F4] text-white dark:text-[#1C1917]' 
                  : 'bg-white dark:bg-[#1C1917] text-gray-500 dark:text-[#A8A29E]'
              }`}
            >
              Educational Materials
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto bg-white dark:bg-[#0C0A09] p-6 lg:p-10">
          <div className="max-w-4xl mx-auto">
            {activeCategory === "educational-materials" ? (
              <EducationalMaterials />
            ) : searchQuery ? (
              <div className="space-y-12">
                <div className="flex items-center justify-between pb-4 rainbow-border-bottom">
                  <h2 className="text-2xl font-bold tracking-tight">Search Results for "{searchQuery}"</h2>
                  <button 
                    onClick={() => setSearchQuery("")}
                    className="text-sm text-gray-500 dark:text-[#A8A29E] hover:text-black dark:hover:text-[#F5F5F4] flex items-center gap-1"
                  >
                    <X size={14} /> Clear Search
                  </button>
                </div>
                {filteredData.map((cat) => (
                  <CategorySection 
                    key={cat.id} 
                    category={cat} 
                  />
                ))}
                {filteredData.length === 0 && (
                  <div className="text-center py-20">
                    <div className="w-16 h-16 bg-white dark:bg-[#1C1917] rounded-full flex items-center justify-center mx-auto mb-4 text-[#A8A29E] dark:text-[#78716C]">
                      <Search size={32} />
                    </div>
                    <h3 className="text-lg font-semibold">No results found</h3>
                    <p className="text-[#78716C] dark:text-[#A8A29E]">Try searching for a different lens type or material.</p>
                  </div>
                )}
              </div>
            ) : (
              <motion.div 
                key={activeCategory}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-8"
              >
                <div className="rainbow-border rounded-2xl">
                  <div className="bg-white dark:bg-[#1C1917] p-8 rounded-2xl border border-gray-200 dark:border-[#292524] shadow-sm">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-[#D97706]">
                          <Info size={16} />
                          <span className="text-[10px] font-bold uppercase tracking-widest">Material Info</span>
                        </div>
                        <h2 className="text-3xl font-bold tracking-tight text-black dark:text-[#F5F5F4]">{currentCategory.title}</h2>
                        <p className="text-gray-500 dark:text-[#A8A29E] leading-relaxed max-w-2xl">{currentCategory.description}</p>
                      </div>
                      <div className="flex gap-2">
                        {getCategoryIcons(currentCategory.id).map((Icon, i) => (
                          <div key={i} className="w-12 h-12 bg-gray-50 dark:bg-[#292524] rounded-xl flex items-center justify-center text-black dark:text-[#F5F5F4]">
                            <Icon size={24} />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rainbow-border rounded-2xl">
                  <div className="bg-white dark:bg-[#1C1917] rounded-2xl border border-gray-200 dark:border-[#292524] shadow-sm overflow-hidden">
                    <div className="grid grid-cols-[1fr_120px] px-6 py-4 bg-gray-50 dark:bg-[#1C1917] border-b border-gray-200 dark:border-[#292524] text-[10px] font-bold text-gray-400 dark:text-[#78716C] uppercase tracking-widest">
                      <span>Lens Description</span>
                      <span className="text-right">Price</span>
                    </div>
                    <div className="divide-y divide-gray-100 dark:divide-[#292524]">
                      {currentCategory.items.map((item, idx) => (
                        <div 
                          key={idx} 
                          className="grid grid-cols-[1fr_120px] items-center px-6 py-4 hover:bg-gray-50 dark:hover:bg-[#292524] transition-colors group"
                        >
                          <div className="flex flex-col gap-0.5">
                            <span className="text-sm font-medium text-black dark:text-[#F5F5F4]">{item.name}</span>
                            {item.description && (
                              <span className="text-xs text-gray-500 dark:text-[#A8A29E] leading-normal max-w-md">{item.description}</span>
                            )}
                          </div>
                          <span className="text-sm font-mono text-right font-semibold text-black dark:text-[#F5F5F4]">{item.price}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </main>

      {/* OptiCalc Drawer */}
      <AnimatePresence>
        {showOptiCalc && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowOptiCalc(false)}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-full max-w-md bg-white dark:bg-[#1C1917] shadow-2xl z-50 flex flex-col rainbow-border-left"
            >
              <div className="flex flex-col h-full bg-white dark:bg-[#1C1917]">
                <div className="flex-1 overflow-hidden">
                  <OptiCalc isDarkMode={isDarkMode} />
                </div>
                <div className="p-4 border-t border-gray-200 dark:border-[#292524] bg-gray-50 dark:bg-[#1C1917]">
                  <button 
                    onClick={() => setShowOptiCalc(false)}
                    className="w-full py-3 bg-black dark:bg-[#F5F5F4] text-white dark:text-[#1C1917] rounded-xl text-sm font-bold uppercase tracking-widest"
                  >
                    Close Calculator
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      </div>
    </div>
  );
}


function getCategoryIcons(id: string) {
  if (id.includes('transitions')) return [Sun, Layers];
  if (id.includes('polarized')) return [Sun, Glasses];
  if (id.includes('ray-ban')) return [Glasses, FileText];
  if (id.includes('high-index')) return [Layers, Info];
  if (id.includes('office')) return [Settings, FileText];
  if (id.includes('glass')) return [Layers, Info];
  return [Layers, Eye];
}
