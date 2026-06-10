/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { Search, Check, Plus, AlertCircle, FlaskConical, Scale } from 'lucide-react';
import { laboratoryTestsData, laboratoryCategories } from '../data/radioLabData';
import { MedicalItem, CartItem } from '../types';
import { translations } from '../utils/translations';

interface LaboratorySearchProps {
  onAddToCalculator: (item: MedicalItem, type: 'laboratory') => void;
  cart: CartItem[];
  lang?: 'ar' | 'en';
}

function getLaboratoryCategoryLabel(cat: string, lang: 'ar' | 'en'): string {
  if (cat === 'الكل') return lang === 'ar' ? 'جميع أنواع التحاليل' : 'All Test Types';
  if (lang === 'en') {
    if (cat.includes('كيمياء')) return 'Biochemistry';
    if (cat.includes('سيرولوجي') || cat.includes('مصل') || cat.includes('فيروس')) return 'Serology & Virology';
    if (cat.includes('مزارع') || cat.includes('أحياء') || cat.includes('بكتير')) return 'Microbiology';
    if (cat.includes('دم') || cat.includes('هيماتولوجي')) return 'Hematology';
    if (cat.includes('مناعة')) return 'Immunology';
    if (cat.includes('تخثر') || cat.includes('سيولة')) return 'Coagulation';
    if (cat.includes('أنسجة') || cat.includes('خلايا')) return 'Histopathology';
    if (cat.includes('هرمون')) return 'Hormone Assay';
    if (cat.includes('بول') || cat.includes('براز')) return 'Urine & Stool';
    return cat;
  }
  return cat;
}

export default function LaboratorySearch({ onAddToCalculator, cart, lang = 'ar' }: LaboratorySearchProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('الكل');

  const t = translations[lang];

  // Filter based on query & category
  const filteredLaboratory = useMemo(() => {
    return laboratoryTestsData.filter(lab => {
      // Category selection match
      const matchCategory = selectedCategory === 'الكل' || lab.category === selectedCategory;
      
      const term = searchTerm.toLowerCase().trim();
      if (!term) return matchCategory;
      
      const catAr = lab.category || '';
      const catEn = getLaboratoryCategoryLabel(catAr, 'en');
      const catArDisplay = getLaboratoryCategoryLabel(catAr, 'ar');
      
      // Match query in test names OR test types (category labels)
      const matchNameOrType = lab.nameAr.toLowerCase().includes(term) || 
                              lab.nameEn.toLowerCase().includes(term) ||
                              catAr.toLowerCase().includes(term) ||
                              catEn.toLowerCase().includes(term) ||
                              catArDisplay.toLowerCase().includes(term);
                        
      return matchCategory && matchNameOrType;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div className="space-y-8 text-slate-800" dir={t.dir}>
      {/* Title Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800 border border-teal-150">
          <FlaskConical className="h-3.5 w-3.5" />
          {t.laboratoryBadge}
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
          {t.laboratoryTitle}
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-2xl leading-relaxed">
          {t.laboratorySub}
        </p>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-2 pb-2">
        {laboratoryCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`rounded-full px-4 py-2 text-xs font-bold transition-all outline-none cursor-pointer ${
              selectedCategory === cat
                ? 'bg-teal-600 text-white shadow-sm'
                : 'bg-white border border-slate-200 text-slate-600 hover:border-teal-500 hover:text-slate-900'
            }`}
          >
            {getLaboratoryCategoryLabel(cat, lang)}
          </button>
        ))}
      </div>

      {/* Search Bar */}
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row gap-4 bg-white p-4 rounded-2xl border border-slate-150 shadow-sm">
          {/* Search text input */}
          <div className="relative flex-1">
            <Search className={`absolute ${lang === 'en' ? 'left-3.5' : 'right-3.5'} top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400`} />
            <input
              type="text"
              placeholder={t.laboratoryPlaceholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 ${
                lang === 'en' ? 'pl-11 pr-4 text-left' : 'pr-11 pl-4 text-right'
              } text-xs font-semibold text-slate-900 outline-none hover:border-teal-500 focus:border-teal-500 focus:bg-white transition-all`}
            />
          </div>

          {/* Test Type Select Filter */}
          <div className="w-full md:w-72 relative">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className={`w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 text-xs font-bold text-slate-700 outline-none hover:border-teal-500 focus:border-teal-500 focus:bg-white transition-all appearance-none cursor-pointer ${
                lang === 'en' ? 'pl-4 pr-10 text-left' : 'pr-4 pl-10 text-right'
              }`}
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2364748b' stroke-width='2'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M19.5 8.25l-7.5 7.5-7.5-7.5' /%3E%3C/svg%3E")`,
                backgroundSize: '16px',
                backgroundRepeat: 'no-repeat',
                backgroundPosition: lang === 'en' ? 'right 12px center' : 'left 12px center',
              }}
            >
              {laboratoryCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {getLaboratoryCategoryLabel(cat, lang)}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Lab Results Table/Layout */}
        {filteredLaboratory.length === 0 ? (
          <div className="bg-white rounded-3xl border border-slate-100 p-12 text-center space-y-4 shadow-sm">
            <AlertCircle className="h-12 w-12 text-slate-350 mx-auto" />
            <div className="text-sm font-bold text-slate-700">{t.laboratoryNoMatch}</div>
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
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            {/* Desktop Table View */}
            <div className="hidden sm:block overflow-x-auto">
              <table className={`w-full text-xs ${lang === 'en' ? 'text-left' : 'text-right'}`}>
                <thead>
                  <tr className="border-b border-slate-150 bg-slate-50 text-slate-600 font-semibold">
                    <th className="p-4">{t.labTableTestHeader}</th>
                    <th className="p-4 text-center">{t.labTableMOHHeader}</th>
                    <th className="p-4 text-center">{t.labTableActionHeader}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredLaboratory.map((lab) => {
                    const addedCount = cart.find(c => c.item.id === lab.id)?.quantity || 0;
                    const mohPrice = lab.price;

                    return (
                      <tr key={lab.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="p-4 font-semibold text-slate-900 space-y-1">
                          <div className={`flex items-center gap-2 ${lang === 'en' ? 'justify-start' : 'justify-end'}`}>
                            <span className="rounded bg-slate-100 text-slate-600 px-1.5 py-0.5 text-[9px] font-bold">
                              {getLaboratoryCategoryLabel(lab.category || '', lang)}
                            </span>
                          </div>
                          <div className="font-extrabold text-xs sm:text-sm text-slate-900 leading-snug">
                            {lang === 'ar' ? lab.nameAr : lab.nameEn}
                          </div>
                          <div className="text-[10px] sm:text-xs text-slate-400 font-mono font-medium leading-none">
                            {lang === 'ar' ? lab.nameEn : lab.nameAr}
                          </div>
                        </td>
                        
                        <td className="p-4 text-center font-black text-slate-900 text-sm whitespace-nowrap">
                          {mohPrice} {t.riyal}
                        </td>

                        <td className="p-4 text-center">
                          <button
                            onClick={() => onAddToCalculator(lab, 'laboratory')}
                            className={`rounded-lg px-2.5 py-1.5 flex items-center justify-center gap-1.5 transition-all outline-none mx-auto cursor-pointer ${
                              addedCount > 0
                                ? 'bg-teal-600 text-white hover:bg-teal-700 shadow-sm'
                                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                            }`}
                          >
                            {addedCount > 0 ? (
                              <>
                                <Check className="h-3.5 w-3.5" />
                                <span className="text-[10px] font-black">{addedCount}</span>
                              </>
                            ) : (
                              <>
                                <Plus className="h-3.5 w-3.5" />
                                <span className="text-[10px] font-bold">{t.insert}</span>
                              </>
                            )}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards View */}
            <div className="sm:hidden divide-y divide-slate-100 bg-white">
              {filteredLaboratory.map((lab) => {
                const addedCount = cart.find(c => c.item.id === lab.id)?.quantity || 0;
                const mohPrice = lab.price;

                return (
                  <div key={lab.id} className="p-4 flex flex-col gap-3">
                    <div className="flex justify-between items-start gap-2">
                      <div className={`space-y-1 ${lang === 'en' ? 'text-left' : 'text-right'}`}>
                        <div className={`flex items-center gap-1.5 ${lang === 'en' ? 'justify-start' : 'justify-end'}`}>
                          <span className="rounded bg-slate-100 text-slate-600 px-1.5 py-0.5 text-[9px] font-bold">
                            {getLaboratoryCategoryLabel(lab.category || '', lang)}
                          </span>
                        </div>
                        <h4 className="font-extrabold text-xs sm:text-sm text-slate-900 leading-snug">
                          {lang === 'ar' ? lab.nameAr : lab.nameEn}
                        </h4>
                        <p className="text-[10px] text-slate-400 font-mono leading-none">
                          {lang === 'ar' ? lab.nameEn : lab.nameAr}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                      <div className={`space-y-0.5 ${lang === 'en' ? 'text-left' : 'text-right'}`}>
                        <span className="text-[9px] text-slate-400 block font-medium">{lang === 'ar' ? 'سعر الخدمة لغير المستحقين' : 'Non-eligible fee'}</span>
                        <span className="font-black text-slate-950 text-xs sm:text-sm">
                          {mohPrice} {t.riyal}
                        </span>
                      </div>

                      <button
                        onClick={() => onAddToCalculator(lab, 'laboratory')}
                        className={`rounded-xl px-4 py-2 flex items-center justify-center gap-1.5 transition-all outline-none cursor-pointer ${
                          addedCount > 0
                            ? 'bg-teal-600 text-white hover:bg-teal-700 shadow-sm shadow-teal-600/10'
                            : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {addedCount > 0 ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span className="text-xs font-black">{addedCount}</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5" />
                            <span className="text-xs font-bold">{t.insert}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Lab quality control & standards guide text */}
      <div className="rounded-2xl bg-slate-50 p-4 border border-slate-200/60 flex gap-3 items-start text-xs text-slate-600">
        <Scale className="h-5 w-5 shrink-0 text-slate-500 mt-0.5" />
        <div className={`space-y-1 ${lang === 'en' ? 'text-left' : 'text-right'}`}>
          <h4 className="font-bold text-slate-800">{t.labGuidelinesTitle}</h4>
          <p className="leading-relaxed text-xs">
            {t.labGuidelinesDesc}
          </p>
        </div>
      </div>
    </div>
  );
}
