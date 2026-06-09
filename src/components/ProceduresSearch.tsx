/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { Search, ChevronDown, Check, Plus, AlertCircle, HeartPulse, Activity } from 'lucide-react';
import { medicalProceduresData } from '../data/radioLabData';
import { MedicalItem, CartItem } from '../types';
import { translations } from '../utils/translations';

interface ProceduresSearchProps {
  onAddToCalculator: (item: MedicalItem, type: 'procedure') => void;
  cart: CartItem[];
  lang?: 'ar' | 'en';
}

const specialtyFilters = [
  'الكل',
  'الطب الباطني والطوارئ',
  'النساء والولادة',
  'الأنف والأذن والحنجرة',
  'العيون',
  'التمريض والخدمات اليومية',
  'التأهيل والفيزيوتيرابي'
];

function getSpecialtyLabel(spec: string, lang: 'ar' | 'en'): string {
  if (spec === 'الكل') return lang === 'ar' ? 'جميع التصنيفات' : 'All Categories';
  if (spec === 'الطب الباطني والطوارئ') return lang === 'ar' ? 'الطب الباطني والطوارئ' : 'Internal Med & ER';
  if (spec === 'النساء والولادة') return lang === 'ar' ? 'النساء والولادة' : 'OB-GYN & Deliveries';
  if (spec === 'الأنف والأذن والحنجرة') return lang === 'ar' ? 'الأنف والأذن والحنجرة' : 'ENT Clinic';
  if (spec === 'العيون') return lang === 'ar' ? 'العيون' : 'Ophthalmology';
  if (spec === 'التمريض والخدمات اليومية') return lang === 'ar' ? 'التمريض والخدمات اليومية' : 'Nursing & Care';
  if (spec === 'التأهيل والفيزيوتيرابي') return lang === 'ar' ? 'التأهيل والفيزيوتيرابي' : 'Rehab & Physiotherapy';
  return spec;
}

export default function ProceduresSearch({ onAddToCalculator, cart, lang = 'ar' }: ProceduresSearchProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('الكل');

  const t = translations[lang];

  // Filter procedures based on search query or specialty
  const filteredProcedures = useMemo(() => {
    return medicalProceduresData.filter(proc => {
      const matchSpecialty = selectedSpecialty === 'الكل' || proc.specialty === selectedSpecialty;
      
      const term = searchTerm.toLowerCase().trim();
      const matchName = proc.nameAr.toLowerCase().includes(term) || 
                        proc.nameEn.toLowerCase().includes(term);
                        
      return matchSpecialty && matchName;
    });
  }, [searchTerm, selectedSpecialty]);

  return (
    <div className="space-y-8 text-slate-800" dir={t.dir}>
      {/* Page Title Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800 border border-teal-150">
          <Activity className="h-3.5 w-3.5" />
          {t.proceduresBadge}
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
          {t.proceduresTitle}
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-2xl leading-relaxed">
          {t.proceduresSub}
        </p>
      </div>

      {/* Specialty Filter Pill Toggles */}
      <div className="flex flex-wrap gap-2 pb-2">
        {specialtyFilters.map((spec) => (
          <button
            key={spec}
            onClick={() => setSelectedSpecialty(spec)}
            className={`rounded-full px-4 py-2 text-xs font-bold transition-all outline-none cursor-pointer ${
              selectedSpecialty === spec
                ? 'bg-teal-600 text-white shadow-sm'
                : 'bg-white border border-slate-200 text-slate-600 hover:border-teal-500 hover:text-slate-900'
            }`}
          >
            {getSpecialtyLabel(spec, lang)}
          </button>
        ))}
      </div>

      {/* Main Container */}
      <div className="space-y-4">
        {/* Search bar inside list */}
        <div className="flex flex-col sm:flex-row gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
          <div className="relative flex-1">
            <Search className={`absolute ${lang === 'en' ? 'left-3.5' : 'right-3.5'} top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400`} />
            <input
              type="text"
              placeholder={t.proceduresPlaceholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 ${
                lang === 'en' ? 'pl-11 pr-4 text-left' : 'pr-11 pl-4 text-right'
              } text-xs font-medium text-slate-900 outline-none hover:border-teal-500 focus:border-teal-500 focus:bg-white transition-all`}
            />
          </div>
        </div>

        {/* Results Grid - Interactive Cards */}
        {filteredProcedures.length === 0 ? (
          <div className="bg-white rounded-3xl border border-slate-100 p-12 text-center space-y-4 shadow-sm">
            <AlertCircle className="h-12 w-12 text-slate-350 mx-auto" />
            <div className="text-sm font-bold text-slate-700">{t.proceduresNoMatch}</div>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              {t.checkSpell}
            </p>
            <button
              onClick={() => { setSearchTerm(''); setSelectedSpecialty('الكل'); }}
              className="rounded-xl bg-slate-150 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
            >
              {t.resetSearch}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredProcedures.map((proc) => {
              const addedCount = cart.find(c => c.item.id === proc.id)?.quantity || 0;

              return (
                <div
                  key={proc.id}
                  className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm hover:shadow-md transition-all flex justify-between items-center gap-4 group"
                >
                  <div className={`space-y-1.5 max-w-[70%] ${lang === 'en' ? 'text-left' : 'text-right'}`}>
                    <div className="inline-flex rounded-full bg-slate-50 border border-slate-150 px-2 py-0.5 text-[9px] font-bold text-slate-500">
                      {getSpecialtyLabel(proc.specialty || '', lang)}
                    </div>
                    <h3 className="font-extrabold text-xs sm:text-sm text-slate-900 group-hover:text-teal-700 transition-colors">
                      {lang === 'ar' ? proc.nameAr : proc.nameEn}
                    </h3>
                    <p className="text-[10px] sm:text-xs text-slate-400 font-mono leading-none">
                      {lang === 'ar' ? proc.nameEn : proc.nameAr}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    {/* Price with label */}
                    <div className="text-left font-black text-slate-950 text-sm sm:text-base">
                      {proc.price === 0 ? t.free : `${proc.price} ${t.riyal}`}
                    </div>

                    {/* Add to Basket Action */}
                    <button
                      onClick={() => onAddToCalculator(proc, 'procedure')}
                      className={`rounded-xl p-3 flex items-center justify-center transition-all outline-none cursor-pointer ${
                        addedCount > 0
                          ? 'bg-teal-600 text-white hover:bg-teal-700 shadow-sm'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                      title={t.makeFavorite}
                    >
                      {addedCount > 0 ? (
                        <div className="flex items-center gap-1">
                          <Check className="h-4 w-4" />
                          <span className="text-[10px] font-black">{addedCount}</span>
                        </div>
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
