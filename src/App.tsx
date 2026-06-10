/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  HeartPulse, 
  Activity, 
  Compass, 
  FlaskConical, 
  Calculator,
  Receipt,
  Menu,
  X,
  ShieldCheck,
  Heart,
  Languages,
  BookOpen,
  Sun,
  Moon
} from 'lucide-react';

import DashboardOverview from './components/DashboardOverview';
import AnnexVisualGrid from './components/AnnexVisualGrid';
import SurgicalSearch from './components/SurgicalSearch';
import ProceduresSearch from './components/ProceduresSearch';
import RadiologySearch from './components/RadiologySearch';
import LaboratorySearch from './components/LaboratorySearch';
import CostCalculator from './components/CostCalculator';

import { MedicalItem, CartItem, PatientEligibility, HospitalLevel } from './types';
import { translations } from './utils/translations';

type ActivePage = 'overview' | 'annexes' | 'operations' | 'procedures' | 'radiology' | 'laboratory' | 'calculator';

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Consolidated states shared across subpanels
  const [cart, setCart] = useState<CartItem[]>([]);
  const [eligibility, setEligibility] = useState<PatientEligibility>('eligible');
  const [hospitalLevel, setHospitalLevel] = useState<HospitalLevel>('tertiary');

  // Language state: defaults to Arabic, cached in localStorage
  const [lang, setLang] = useState<'ar' | 'en'>(
    () => (localStorage.getItem('lang') as 'ar' | 'en') || 'ar'
  );

  // Theme state: defaults to 'light', cached in localStorage
  const [theme, setTheme] = useState<'light' | 'dark'>(
    () => (localStorage.getItem('theme') as 'light' | 'dark') || 'light'
  );

  const t = translations[lang];

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    localStorage.setItem('theme', nextTheme);
  };

  // Multi-cart handlers
  const handleAddToCart = (item: MedicalItem, type: 'operation' | 'procedure' | 'radiology' | 'laboratory') => {
    setCart(prev => {
      const exists = prev.find(c => c.item.id === item.id);
      if (exists) {
        return prev.map(c => c.item.id === item.id ? { ...c, quantity: c.quantity + 1 } : c);
      }
      return [...prev, { item, quantity: 1, type }];
    });
  };

  const handleRemoveFromCart = (itemId: string) => {
    setCart(prev => prev.filter(c => c.item.id !== itemId));
  };

  const handleUpdateQuantity = (itemId: string, qty: number) => {
    setCart(prev => prev.map(c => c.item.id === itemId ? { ...c, quantity: qty } : c));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const toggleLanguage = () => {
    const nextLang = lang === 'ar' ? 'en' : 'ar';
    setLang(nextLang);
    localStorage.setItem('lang', nextLang);
  };

  // Nav definition
  const sidebarItems = [
    { id: 'overview' as ActivePage, label: t.overviewTab, labelEn: 'Overview & Registration', icon: LayoutDashboard },
    { id: 'annexes' as ActivePage, label: t.annexesTab, labelEn: 'Twelve Annexes Explorer', icon: BookOpen },
    { id: 'operations' as ActivePage, label: t.operationsTab, labelEn: 'Surgical Operations', icon: HeartPulse },
    { id: 'procedures' as ActivePage, label: t.proceduresTab, labelEn: 'Clinical Procedures', icon: Activity },
    { id: 'radiology' as ActivePage, label: t.radiologyTab, labelEn: 'Radiology & Imaging', icon: Compass },
    { id: 'laboratory' as ActivePage, label: t.laboratoryTab, labelEn: 'Laboratory & Pathology', icon: FlaskConical },
    { id: 'calculator' as ActivePage, label: t.calculatorTab, labelEn: 'Interactive Invoice Calculator', icon: Calculator, badge: cart.length },
  ];

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors duration-300 ${theme === 'dark' ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-50/50 text-slate-800'}`} dir={t.dir}>
      
      {/* Top Navigation Bar / Header - Fixed */}
      <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md print:hidden">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-teal-600 p-2 text-white shadow-md shadow-teal-600/20">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-black text-slate-900 dark:text-white leading-none flex items-center gap-1.5">
                {t.brand}
              </div>
              <div className="text-[10px] text-slate-400 dark:text-slate-400 font-bold mt-1">{t.brandSub}</div>
            </div>
          </div>

          {/* Quick Stats or Cart Badge on Top right for Mobile & Desktop */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-teal-500 hover:text-teal-600 transition-all shadow-sm outline-none cursor-pointer"
            >
              <Languages className="h-4 w-4 text-teal-600" />
              <span>{t.langName}</span>
            </button>

            <button
              onClick={toggleTheme}
              className="flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-teal-500 hover:text-teal-650 transition-all shadow-sm outline-none cursor-pointer"
              title={theme === 'light' ? t.themeToggleDark : t.themeToggleLight}
            >
              {theme === 'light' ? (
                <>
                  <Moon className="h-4 w-4 text-slate-500" />
                  <span className="hidden sm:inline">{t.themeToggleDark}</span>
                </>
              ) : (
                <>
                  <Sun className="h-4 w-4 text-amber-500" />
                  <span className="hidden sm:inline">{t.themeToggleLight}</span>
                </>
              )}
            </button>

            <button
              onClick={() => setActivePage('calculator')}
              className="relative rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-2.5 hover:border-teal-500 hover:text-teal-600 dark:hover:border-teal-500 dark:hover:text-teal-450 transition-all outline-none md:hidden"
            >
              <Calculator className="h-4.5 w-4.5" />
              {cart.length > 0 && (
                <span className="absolute -top-1.5 -left-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-teal-600 text-[10px] font-black text-white shadow-sm animate-pulse">
                  {cart.length}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-2.5 hover:border-teal-500 hover:text-teal-600 dark:hover:border-teal-500 dark:hover:text-teal-450 transition-all outline-none md:hidden"
            >
              {mobileMenuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Layout Body */}
      <div className="flex-1 max-w-7xl w-full mx-auto flex flex-col md:flex-row gap-6 p-6 sm:p-8">
        
        {/* Sidebar Navigation - Left on LTR, Right on LTR but here we are RTL */}
        <aside className="hidden md:block w-72 shrink-0 space-y-2 print:hidden">
          <div className="sticky top-24 rounded-3xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm space-y-1">
            <div className={`px-3 py-2 text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest border-b border-slate-50 dark:border-slate-800 pb-2 mb-2 ${lang === 'en' ? 'text-left' : 'text-right'}`}>
              {t.sidebarTitle}
            </div>
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActivePage(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full rounded-2xl px-4 py-3 flex items-center justify-between transition-all outline-none ${lang === 'en' ? 'text-left' : 'text-right'} ${
                    isActive
                      ? 'bg-teal-600 text-white font-extrabold shadow-md shadow-teal-600/10'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white font-semibold'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`h-4.5 w-4.5 shrink-0 ${isActive ? 'text-white' : 'text-slate-400 dark:text-slate-500'}`} />
                    <div className="leading-tight">
                      <div className="text-xs">{item.label}</div>
                      <div className={`text-[9px] font-mono leading-none mt-0.5 ${isActive ? 'text-teal-100' : 'text-slate-400 dark:text-slate-500'}`}>
                        {itemEnShort(item.labelEn)}
                      </div>
                    </div>
                  </div>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-black ${
                      isActive ? 'bg-white text-teal-700' : 'bg-teal-600 text-white shadow-sm'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Mobile Dropdown Nav Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="md:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-850 p-4 space-y-1 shadow-md fixed top-16 left-0 w-full z-30"
            >
              {sidebarItems.map((item) => {
                const Icon = item.icon;
                const isActive = activePage === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActivePage(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full rounded-xl px-4 py-2.5 flex items-center justify-between transition-colors outline-none ${lang === 'en' ? 'text-left' : 'text-right'} ${
                      isActive
                        ? 'bg-teal-600 text-white font-extrabold'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="h-4.5 w-4.5 text-slate-400 dark:text-slate-500" />
                      <div className="text-xs">{item.label}</div>
                    </div>
                    {item.badge !== undefined && item.badge > 0 && (
                      <span className="bg-rose-500 rounded-full text-white text-[10px] px-2 py-0.5 font-bold">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Active Content Window */}
        <main className="flex-1 min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.18 }}
              className="w-full"
            >
              {activePage === 'overview' && <DashboardOverview lang={lang} />}

              {activePage === 'annexes' && <AnnexVisualGrid lang={lang} />}
              
              {activePage === 'operations' && (
                <SurgicalSearch 
                  onAddToCalculator={handleAddToCart} 
                  cart={cart} 
                  lang={lang}
                />
              )}
              
              {activePage === 'procedures' && (
                <ProceduresSearch 
                  onAddToCalculator={handleAddToCart} 
                  cart={cart} 
                  lang={lang}
                />
              )}
              
              {activePage === 'radiology' && (
                <RadiologySearch 
                  onAddToCalculator={handleAddToCart} 
                  cart={cart} 
                  lang={lang}
                />
              )}
              
              {activePage === 'laboratory' && (
                <LaboratorySearch 
                  onAddToCalculator={handleAddToCart} 
                  cart={cart} 
                  lang={lang}
                />
              )}
              
              {activePage === 'calculator' && (
                <CostCalculator 
                  cart={cart}
                  onRemoveFromCart={handleRemoveFromCart}
                  onClearCart={handleClearCart}
                  onUpdateQuantity={handleUpdateQuantity}
                  eligibility={eligibility}
                  setEligibility={setEligibility}
                  hospitalLevel={hospitalLevel}
                  setHospitalLevel={setHospitalLevel}
                  lang={lang}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

      </div>

      {/* Footer Line */}
      <footer className="w-full border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/60 py-6 mt-12 text-center text-xs text-slate-400 dark:text-slate-500 print:hidden transition-colors">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>{t.generalApp}</p>
          <p className="flex items-center gap-1 font-semibold text-slate-500 dark:text-slate-400">
            {t.madeWithLove}
            <Heart className="h-3.5 w-3.5 text-rose-500 fill-rose-500" />
          </p>
        </div>
      </footer>
    </div>
  );
}

// Helpers
function itemEnShort(label: string): string {
  if (label.length > 28) {
    return label.substring(0, 26) + '...';
  }
  return label;
}
