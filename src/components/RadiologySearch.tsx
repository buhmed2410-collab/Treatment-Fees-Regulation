/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { Search, Check, Plus, AlertCircle, Compass, ShieldAlert } from 'lucide-react';
import { radiologyData, radiologyCategories } from '../data/radioLabData';
import { MedicalItem, CartItem } from '../types';
import { translations } from '../utils/translations';

interface RadiologySearchProps {
  onAddToCalculator: (item: MedicalItem, type: 'radiology') => void;
  cart: CartItem[];
  lang?: 'ar' | 'en';
}

function getRadiologyCategoryLabel(cat: string, lang: 'ar' | 'en'): string {
  if (cat === 'الكل') return lang === 'ar' ? 'جميع أنواع التصوير' : 'All Scans';
  if (lang === 'en') {
    if (cat.includes('مقطعية')) return 'CT Scan';
    if (cat.includes('رنين')) return 'MRI Scan';
    if (cat.includes('صوتية') || cat.includes('فوق صوتية') || cat.includes('تلفزيونية')) return 'Ultrasound';
    if (cat.includes('بسيطة') || cat.includes('سينية') || cat.includes('عامة')) return 'X-Ray Imaging';
    if (cat.includes('تداخلية')) return 'Interventional';
    return cat;
  }
  return cat;
}

export default function RadiologySearch({ onAddToCalculator, cart, lang = 'ar' }: RadiologySearchProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('الكل');

  const t = translations[lang];

  // Filter based on query & category
  const filteredRadiology = useMemo(() => {
    return radiologyData.filter(rad => {
      const matchCategory = selectedCategory === 'الكل' || rad.category === selectedCategory;
      
      const term = searchTerm.toLowerCase().trim();
      const matchName = rad.nameAr.toLowerCase().includes(term) || 
                        rad.nameEn.toLowerCase().includes(term);
                        
      return matchCategory && matchName;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div className="space-y-8 text-slate-800" dir={t.dir}>
      {/* Title Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800 border border-teal-150">
          <Compass className="h-3.5 w-3.5" />
          {t.radiologyBadge}
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
          {t.radiologyTitle}
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-2xl leading-relaxed">
          {t.radiologySub}
        </p>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-2 pb-2">
        {radiologyCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`rounded-full px-4 py-2 text-xs font-bold transition-all outline-none cursor-pointer ${
              selectedCategory === cat
                ? 'bg-teal-600 text-white shadow-sm'
                : 'bg-white border border-slate-200 text-slate-600 hover:border-teal-500 hover:text-slate-900'
            }`}
          >
            {getRadiologyCategoryLabel(cat, lang)}
          </button>
        ))}
      </div>

      {/* Search Bar */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
          <div className="relative flex-1">
            <Search className={`absolute ${lang === 'en' ? 'left-3.5' : 'right-3.5'} top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400`} />
            <input
              type="text"
              placeholder={t.radiologyPlaceholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 ${
                lang === 'en' ? 'pl-11 pr-4 text-left' : 'pr-11 pl-4 text-right'
              } text-xs font-medium text-slate-900 outline-none hover:border-teal-500 focus:border-teal-500 focus:bg-white transition-all`}
            />
          </div>
        </div>

        {/* Radiology Result Grid */}
        {filteredRadiology.length === 0 ? (
          <div className="bg-white rounded-3xl border border-slate-100 p-12 text-center space-y-4 shadow-sm">
            <AlertCircle className="h-12 w-12 text-slate-350 mx-auto" />
            <div className="text-sm font-bold text-slate-700">{t.radiologyNoMatch}</div>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              {t.checkSpell}
            </p>
            <button
              onClick={() => { setSearchTerm(''); setSelectedCategory('الكل'); }}
              className="rounded-xl bg-slate-150 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
            >
              {t.resetSearch}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredRadiology.map((rad) => {
              const addedCount = cart.find(c => c.item.id === rad.id)?.quantity || 0;

              return (
                <div
                  key={rad.id}
                  className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-4 group relative overflow-hidden"
                >
                  <div className={`space-y-2 ${lang === 'en' ? 'text-left' : 'text-right'}`}>
                    <span className="inline-flex rounded-md bg-teal-50 text-teal-800 text-[9px] font-bold px-2 py-0.5 border border-teal-100/50">
                      {getRadiologyCategoryLabel(rad.category || '', lang)}
                    </span>
                    <h3 className="font-extrabold text-xs sm:text-sm text-slate-900 group-hover:text-teal-700 transition-colors leading-snug">
                      {lang === 'ar' ? rad.nameAr : rad.nameEn}
                    </h3>
                    <p className="text-[10px] sm:text-xs text-slate-400 font-mono leading-none">
                      {lang === 'ar' ? rad.nameEn : rad.nameAr}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-50 pt-4 mt-1">
                    <div className={`space-y-0.5 ${lang === 'en' ? 'text-left' : 'text-right'}`}>
                      <span className="text-[10px] text-slate-400 block font-medium">{t.radiologyFeeLabel}</span>
                      <span className="font-black text-slate-950 text-sm sm:text-base">
                        {rad.price} {t.riyal}
                      </span>
                    </div>

                    <button
                      onClick={() => onAddToCalculator(rad, 'radiology')}
                      className={`rounded-xl px-3 py-2 flex items-center gap-1.5 transition-all outline-none cursor-pointer ${
                        addedCount > 0
                          ? 'bg-teal-600 text-white hover:bg-teal-700 shadow-sm'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {addedCount > 0 ? (
                        <>
                          <Check className="h-4 w-4" />
                          <span className="text-xs font-black">{addedCount}</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-4 w-4" />
                          <span className="text-xs font-bold">{t.insert}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Quick Security Rules reference for Radiology */}
      <div className="rounded-2xl bg-slate-50 p-4 border border-slate-200/60 flex gap-3 items-start text-xs text-slate-600">
        <ShieldAlert className="h-5 w-5 shrink-0 text-slate-500 mt-0.5" />
        <div className={`space-y-1 ${lang === 'en' ? 'text-left' : 'text-right'}`}>
          <h4 className="font-bold text-slate-800">{t.radiologyNoticeTitle}</h4>
          <p className="leading-relaxed text-xs">
            {t.radiologyNoticeDesc}
          </p>
        </div>
      </div>
    </div>
  );
}
