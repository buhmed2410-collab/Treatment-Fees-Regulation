/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { Search, ChevronDown, Check, Plus, AlertCircle, Sparkles, HeartPulse, SquareActivity } from 'lucide-react';
import { operationsData, specialtiesList, getOverallOperatingCost } from '../data/operationsData';
import { MedicalItem, CartItem } from '../types';
import { translations } from '../utils/translations';

interface SurgicalSearchProps {
  onAddToCalculator: (item: MedicalItem, type: 'operation') => void;
  cart: CartItem[];
  lang?: 'ar' | 'en';
}

export default function SurgicalSearch({ onAddToCalculator, cart, lang = 'ar' }: SurgicalSearchProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState(specialtiesList[0]);
  
  // State for interactive anesthesia modal/preview
  const [activeFocalOp, setActiveFocalOp] = useState<MedicalItem | null>(operationsData[0]);
  const [selectedAnesthesia, setSelectedAnesthesia] = useState<'general' | 'regional' | 'local'>('general');

  const t = translations[lang];

  // Filter operations based on name & specialty
  const filteredOps = useMemo(() => {
    return operationsData.filter(op => {
      const matchSpecialty = selectedSpecialty === specialtiesList[0] || op.specialty === selectedSpecialty;
      
      const term = searchTerm.toLowerCase().trim();
      const matchName = op.nameAr.toLowerCase().includes(term) || 
                        op.nameEn.toLowerCase().includes(term) ||
                        op.specialty?.toLowerCase().includes(term);
                        
      return matchSpecialty && matchName;
    });
  }, [searchTerm, selectedSpecialty]);

  const pricingBreakdown = useMemo(() => {
    if (!activeFocalOp) return null;
    return getOverallOperatingCost(activeFocalOp.price, selectedAnesthesia);
  }, [activeFocalOp, selectedAnesthesia]);

  return (
    <div className="space-y-8 text-slate-800" dir={t.dir}>
      {/* Page Title Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800 border border-teal-150">
          <HeartPulse className="h-3.5 w-3.5" />
          {t.surgicalBadge}
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
          {t.surgicalTitle}
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-2xl leading-relaxed">
          {t.surgicalSub}
        </p>
      </div>

      {/* Main Page Layout Grid (Search Engine left / Focal operations preview right) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Side: Search Panel & List (Col span 2) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex flex-col sm:flex-row gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className={`absolute ${lang === 'en' ? 'left-3.5' : 'right-3.5'} top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400`} />
              <input
                type="text"
                placeholder={t.surgicalPlaceholder}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 ${
                  lang === 'en' ? 'pl-11 pr-4 text-left' : 'pr-11 pl-4 text-right'
                } text-xs font-medium text-slate-900 outline-none hover:border-teal-500 focus:border-teal-500 focus:bg-white transition-all`}
              />
            </div>

            {/* Specialty Dropdown */}
            <div className="relative min-w-[180px]">
              <select
                value={selectedSpecialty}
                onChange={(e) => setSelectedSpecialty(e.target.value)}
                className={`w-full rounded-xl border border-slate-200 bg-white py-3 ${
                  lang === 'en' ? 'pl-4 pr-10' : 'pr-4 pl-10'
                } text-xs font-semibold text-slate-700 outline-none hover:border-teal-500 transition-all cursor-pointer appearance-none`}
              >
                {specialtiesList.map((spec, i) => (
                  <option key={i} value={spec}>
                    {spec === specialtiesList[0] ? t.surgicalAllSpecialties : spec}
                  </option>
                ))}
              </select>
              <ChevronDown className={`absolute ${lang === 'en' ? 'right-3.5' : 'left-3.5'} top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none`} />
            </div>
          </div>

          {/* Results List */}
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>{t.surgicalResultsHeaderPart1.replace('{count}', String(filteredOps.length))}</span>
              <span>{t.surgicalResultsHeaderPart2}</span>
            </div>

            {filteredOps.length === 0 ? (
              <div className="p-12 text-center space-y-4">
                <AlertCircle className="h-12 w-12 text-slate-350 mx-auto" />
                <div className="text-sm font-bold text-slate-750">{t.notMatched}</div>
                <p className="text-xs text-slate-400 max-w-sm mx-auto">
                  {t.checkSpell}
                </p>
                <button
                  onClick={() => { setSearchTerm(''); setSelectedSpecialty(specialtiesList[0]); }}
                  className="rounded-xl bg-slate-150 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
                >
                  {t.resetSearch}
                </button>
              </div>
            ) : (
              <div className="divide-y divide-slate-100 max-h-[500px] overflow-y-auto pr-1">
                {filteredOps.map((op) => {
                  const isFocal = activeFocalOp?.id === op.id;
                  const addedCount = cart.find(c => c.item.id === op.id)?.quantity || 0;

                  return (
                    <div
                      key={op.id}
                      onClick={() => setActiveFocalOp(op)}
                      className={`p-4 flex justify-between items-center gap-4 cursor-pointer transition-all hover:bg-slate-50/50 ${
                        isFocal ? `bg-teal-50/20 ${lang === 'en' ? 'border-l-4' : 'border-r-4'} border-teal-600` : ''
                      }`}
                    >
                      <div className={`space-y-1 max-w-[70%] ${lang === 'en' ? 'text-left' : 'text-right'}`}>
                        <div className="flex items-center gap-2">
                          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[9px] font-bold text-slate-500">
                            {op.specialty}
                          </span>
                          {isFocal && (
                            <span className="inline-flex h-2 w-2 rounded-full bg-teal-500 animate-pulse"></span>
                          )}
                        </div>
                        <h4 className="font-extrabold text-xs sm:text-sm text-slate-900 leading-snug">
                          {lang === 'ar' ? op.nameAr : op.nameEn}
                        </h4>
                        <p className="text-[10px] sm:text-xs text-slate-400 font-mono leading-none">
                          {lang === 'ar' ? op.nameEn : op.nameAr}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        {/* Price Display */}
                        <div className="text-left font-black text-slate-900 text-sm sm:text-base">
                          {op.price} {t.riyal}
                        </div>

                        {/* Add to Basket Button */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onAddToCalculator(op, 'operation');
                          }}
                          className={`rounded-xl p-2.5 flex items-center gap-1.5 transition-all outline-none cursor-pointer ${
                            addedCount > 0
                              ? 'bg-teal-600 text-white shadow-sm hover:bg-teal-700'
                              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                          }`}
                          title={t.makeFavorite}
                        >
                          {addedCount > 0 ? (
                            <>
                              <Check className="h-4 w-4" />
                              <span className="text-[10px] font-black">{addedCount}</span>
                            </>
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

        {/* Right Side: Interactive Anesthesia Estimator & Focal Preview (Col span 1) */}
        <div className="space-y-6">
          {activeFocalOp ? (
            <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm space-y-6 relative overflow-hidden">
              {/* Top ambient highlight */}
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-teal-500 to-emerald-500"></div>

              {/* Title & Category info */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-[10px] text-slate-400 font-semibold uppercase">
                  <span>{t.surgicalFocalHeader}</span>
                  <span className="text-teal-600 bg-teal-50 px-2 py-0.5 rounded-full font-bold">{t.surgicalFocalSub}</span>
                </div>
                <h3 className="font-extrabold text-sm text-slate-900 leading-snug">
                  {lang === 'ar' ? activeFocalOp.nameAr : activeFocalOp.nameEn}
                </h3>
                <p className="text-xs text-slate-400 leading-none pb-4 border-b border-slate-100">
                  {lang === 'ar' ? activeFocalOp.nameEn : activeFocalOp.nameAr}
                </p>
              </div>

              {/* Selector for Anesthesia */}
              <div className="space-y-3">
                <label className="text-xs font-bold text-slate-700 block">
                  {t.anesthesiaLabel}
                </label>
                <div className="grid grid-cols-3 gap-2 p-1 bg-slate-100 rounded-xl">
                  <button
                    onClick={() => setSelectedAnesthesia('general')}
                    className={`rounded-lg py-1.5 text-[10px] font-bold transition-all outline-none cursor-pointer ${
                      selectedAnesthesia === 'general'
                        ? 'bg-teal-600 text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    {t.generalAnesthesia}
                  </button>
                  <button
                    onClick={() => setSelectedAnesthesia('regional')}
                    className={`rounded-lg py-1.5 text-[10px] font-bold transition-all outline-none cursor-pointer ${
                      selectedAnesthesia === 'regional'
                        ? 'bg-teal-600 text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    {t.regionalAnesthesia}
                  </button>
                  <button
                    onClick={() => setSelectedAnesthesia('local')}
                    className={`rounded-lg py-1.5 text-[10px] font-bold transition-all outline-none cursor-pointer ${
                      selectedAnesthesia === 'local'
                        ? 'bg-teal-600 text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    {t.localAnesthesia}
                  </button>
                </div>
              </div>

              {/* Billing Simulator Card */}
              <div className="rounded-2xl bg-teal-50/50 p-4 border border-teal-100 space-y-3">
                <div className="flex items-center gap-1.5 text-teal-800 text-[10px] font-black">
                  <Sparkles className="h-3.5 w-3.5" />
                  {t.anesthesiaCalcHeader}
                </div>

                <div className="divide-y divide-teal-100/50 text-xs text-teal-950/80 space-y-2.5">
                  <div className="flex justify-between items-center pt-1">
                    <span>{t.anesthesiaBasePrice}</span>
                    <span className="font-bold text-slate-950">{pricingBreakdown?.operationPrice} {t.riyal}</span>
                  </div>
                  <div className="flex justify-between items-start pt-2">
                    <span>
                      {t.anesthesiaAddedPrice}
                      <div className="text-[9px] text-teal-600/80 font-normal mt-0.5">
                        {selectedAnesthesia === 'general' ? t.anesthesiaRule15 : 
                         selectedAnesthesia === 'regional' ? t.anesthesiaRule10 : 
                         t.anesthesiaRule5}
                      </div>
                    </span>
                    <span className="font-bold text-slate-950">{pricingBreakdown?.anesthesiaPrice} {t.riyal}</span>
                  </div>
                  <div className="flex justify-between items-center pt-2.5 text-sm font-extrabold text-teal-950">
                    <span>{t.anesthesiaTotalEstimate}</span>
                    <span className="font-black text-teal-600">{pricingBreakdown?.total} {t.riyal}</span>
                  </div>
                </div>
              </div>

              {/* Action notice */}
              <div className="rounded-xl bg-amber-50/50 p-3 border border-amber-100 flex gap-2 items-start text-[10px] text-amber-800">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-amber-600" />
                <p className="leading-relaxed">
                  <span className="font-bold">{t.anesthesiaNoticeTitle}</span> {t.anesthesiaNoticeDesc}
                </p>
              </div>

              {/* Directly add from details to cart */}
              <button
                onClick={() => onAddToCalculator(activeFocalOp, 'operation')}
                className="w-full rounded-2xl bg-teal-600 text-white font-extrabold py-3 text-xs shadow-md shadow-teal-600/20 hover:bg-teal-700 transition-all flex items-center justify-center gap-2 cursor-pointer outline-none"
              >
                <Plus className="h-4 w-4" />
                {t.insertOperationButton}
              </button>
            </div>
          ) : (
            <div className="rounded-3xl border-2 border-dashed border-slate-200 bg-slate-50/50 p-8 text-center space-y-3">
              <SquareActivity className="h-10 w-10 text-slate-350 mx-auto" />
              <div className="text-xs font-bold text-slate-600">{t.selectOpToExplore}</div>
              <p className="text-[10px] text-slate-400">
                {t.selectOpToExploreDesc}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
