/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Building2, 
  UserCheck, 
  FileText, 
  Info, 
  Calculator, 
  Bed, 
  TrendingUp,
  Receipt,
  ShieldCheck,
  HeartPulse,
  Scale, 
  BookOpen, 
  CheckCircle2, 
  Users, 
  Activity, 
  Heart, 
  Baby, 
  ClipboardCheck,
  Award,
  Truck
} from 'lucide-react';
import { 
  registrationRates, 
  consultationFees, 
  admissionStayRates, 
  admissionDownpayments,
  additionalServiceFees
} from '../data/registrationData';
import { HospitalLevel } from '../types';
import { translations } from '../utils/translations';
import { exemptionCategories } from '../data/exemptionData';

const getExemptionIcon = (id: string) => {
  switch (id) {
    case 'social_security':
      return <Users className="h-5 w-5" />;
    case 'acute_emergency':
      return <Activity className="h-5 w-5" />;
    case 'organ_donors':
      return <Award className="h-5 w-5" />;
    case 'maternity_child':
      return <Heart className="h-5 w-5" />;
    case 'premature_infants':
      return <Baby className="h-5 w-5" />;
    case 'chronic_kidney':
      return <ClipboardCheck className="h-5 w-5" />;
    default:
      return <Scale className="h-5 w-5" />;
  }
};

interface DashboardOverviewProps {
  lang?: 'ar' | 'en';
}

export default function DashboardOverview({ lang = 'ar' }: DashboardOverviewProps) {
  const [selectedHospitalLevel, setSelectedHospitalLevel] = useState<HospitalLevel>('tertiary');
  const [selectedEligibility, setSelectedEligibility] = useState<'eligible' | 'non_eligible'>('eligible');
  const [selectedExemptionId, setSelectedExemptionId] = useState<string>('social_security');
  const t = translations[lang];

  return (
    <div className="space-y-8 text-slate-800" dir={t.dir}>
      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-teal-900 via-teal-800 to-slate-900 p-8 text-white shadow-xl">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 h-64 w-64 rounded-full bg-teal-700/20 blur-2xl"></div>
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 h-48 w-48 rounded-full bg-emerald-500/10 blur-xl"></div>
        
        <div className="relative z-10 space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-teal-700/50 px-3 py-1 text-xs font-semibold text-teal-200 backdrop-blur-md">
            <ShieldCheck className="h-4 w-4" />
            {t.welcomeBadge}
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            {t.welcomeTitle}
          </h1>
          <p className="text-teal-100 text-sm sm:text-base leading-relaxed font-light">
            {t.welcomeSub}
          </p>
        </div>
      </div>

      {/* Quick Access Info Notice Card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm flex gap-4 items-start">
          <div className="rounded-xl bg-teal-50 p-3 text-teal-600 shrink-0">
            <UserCheck className="h-6 w-6" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-base">{t.stat1Title}</h3>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              {t.stat1Desc}
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm flex gap-4 items-start">
          <div className="rounded-xl bg-teal-50 p-3 text-teal-600 shrink-0">
            <Bed className="h-6 w-6" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-base">{t.stat2Title}</h3>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              {t.stat2Desc}
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm flex gap-4 items-start">
          <div className="rounded-xl bg-teal-50 p-3 text-teal-600 shrink-0">
            <Receipt className="h-6 w-6" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-base">{t.stat3Title}</h3>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              {t.stat3Desc}
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Regulatory Exemption Assistant Tool */}
      <div id="exemption-helper" className="rounded-3xl border border-teal-100 bg-white p-6 sm:p-8 shadow-sm space-y-6">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-[10px] font-bold text-amber-800 tracking-wide">
            <Scale className="h-3 w-3 text-amber-600" />
            {lang === 'ar' ? 'المواد (7، 8، 9) - اللائحة المعتمدة' : 'Articles (7, 8, 9) - Official Regulation'}
          </div>
          <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
            <Scale className="text-teal-600 h-5 w-5" />
            {t.exemptionHelperTitle}
          </h2>
          <p className="text-xs text-slate-550 leading-relaxed font-semibold">
            {t.exemptionHelperSub}
          </p>
        </div>

        {/* Quick-action category buttons/tabs */}
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
          {exemptionCategories.map((cat) => {
            const isActive = selectedExemptionId === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedExemptionId(cat.id)}
                className={`flex flex-col items-center justify-center text-center p-4 rounded-2xl border transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-teal-600 border-teal-600 text-white shadow-md scale-[1.02]'
                    : 'bg-slate-50/50 border-slate-150 text-slate-700 hover:border-teal-300 hover:bg-teal-50/20'
                }`}
              >
                <div className={`p-2 rounded-xl mb-3 shrink-0 ${isActive ? 'bg-teal-500 text-white' : 'bg-teal-100 text-teal-700 font-bold'}`}>
                  {getExemptionIcon(cat.id)}
                </div>
                <span className="text-xs text-slate-900 font-bold leading-snug">
                  <span className={isActive ? 'text-white' : 'text-slate-800'}>
                    {lang === 'ar' ? cat.titleAr : cat.titleEn}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Exemption Detail Panel */}
        {(() => {
          const activeCat = exemptionCategories.find(c => c.id === selectedExemptionId);
          if (!activeCat) return null;

          return (
            <div className="rounded-2xl border border-slate-150 bg-slate-50/40 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left Column: Legal text & parameters */}
              <div className="lg:col-span-5 space-y-6">
                <div className="space-y-4">
                  {/* Article & Level Tags */}
                  <div className="flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-teal-50 border border-teal-200 px-3 py-1.5 text-xs font-bold text-teal-800">
                      <BookOpen className="h-3.5 w-3.5 text-teal-600" />
                      {t.exemptionLegalArticle} {' '}
                      <span className="font-extrabold text-teal-950">{lang === 'ar' ? activeCat.articleAr : activeCat.articleEn}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-1.5 text-xs font-bold text-emerald-800">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                      {t.exemptionLevelLabel} {' '}
                      <span className="font-extrabold text-emerald-950">{lang === 'ar' ? activeCat.levelAr : activeCat.levelEn}</span>
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400">
                      {t.exemptionLawDescLabel}
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed bg-white border border-slate-150 p-5 rounded-xl shadow-sm text-justify font-medium">
                      {lang === 'ar' ? activeCat.lawTextAr : activeCat.lawTextEn}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column: Covered services checklist */}
              <div className="lg:col-span-7 space-y-4">
                <h4 className="font-extrabold text-sm text-teal-950 flex items-center gap-2">
                  <span className="p-1 rounded-md bg-teal-100 text-teal-800">✓</span>
                  {t.exemptionCoveredTitle}
                </h4>
                <div className="grid grid-cols-1 gap-3">
                  {(lang === 'ar' ? activeCat.coveredServicesAr : activeCat.coveredServicesEn).map((service, idx) => (
                    <div key={idx} className="flex gap-3 items-start bg-white border border-slate-150 p-4 rounded-xl shadow-sm hover:border-teal-200 transition-all">
                      <span className="rounded-full bg-emerald-50 p-1 text-emerald-600 shrink-0 mt-0.5">
                        <CheckCircle2 className="h-4 w-4" />
                      </span>
                      <p className="text-xs text-slate-700 font-semibold leading-relaxed">
                        {service}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })()}

        {/* Legal Disclaimer notice */}
        <div className="flex gap-3 items-start text-[11px] text-slate-500 bg-slate-50/50 p-4 rounded-xl border border-slate-150">
          <Info className="h-4 w-4 shrink-0 text-slate-400 mt-0.5" />
          <p className="leading-relaxed font-semibold">
            {t.exemptionDisclaimer}
          </p>
        </div>
      </div>

      {/* Interactive Registration, Appointments & Admission Section */}
      <div className="rounded-3xl border border-slate-100 bg-white p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-100 pb-6">
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Calculator className="text-teal-600 h-5 w-5" />
              {t.calcTitle}
            </h2>
            <p className="text-xs text-slate-500">
              {t.calcSub}
            </p>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap gap-2">
            <div className="inline-flex rounded-lg bg-slate-100 p-1">
              <button
                onClick={() => setSelectedEligibility('eligible')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  selectedEligibility === 'eligible'
                    ? 'bg-teal-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {t.treatmentEligible}
              </button>
              <button
                onClick={() => setSelectedEligibility('non_eligible')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  selectedEligibility === 'non_eligible'
                    ? 'bg-teal-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {t.treatmentNotEligible}
              </button>
            </div>

            <select
              value={selectedHospitalLevel}
              onChange={(e) => setSelectedHospitalLevel(e.target.value as HospitalLevel)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 outline-none hover:border-teal-500 transition-all cursor-pointer"
            >
              <option value="primary">{t.primaryCareOption}</option>
              <option value="secondary">{t.secondaryCareOption}</option>
              <option value="tertiary">{t.tertiaryCareOption}</option>
            </select>
          </div>
        </div>

        {/* Calculation Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {/* Card 1: Annual Registration */}
          <div className="rounded-2xl border border-slate-100 bg-slate-50/50 p-6 space-y-3 relative overflow-hidden">
            <span className="absolute top-0 right-0 bg-teal-600 text-white text-[10px] px-2.5 py-0.5 rounded-bl-lg font-bold">{t.annualRegBadge}</span>
            <div className="text-slate-400 font-mono text-xs">01. {t.annualRegTitle}</div>
            <div className="text-2xl font-black text-slate-900">
              {selectedEligibility === 'eligible' ? `${registrationRates.eligible} ${t.riyal}` : `${registrationRates.nonEligible} ${t.riyal}`}
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              {t.annualRegDesc}
            </p>
          </div>

          {/* Card 2: Consultation General Clinic */}
          <div className="rounded-2xl border border-slate-100 bg-slate-50/50 p-6 space-y-3 relative overflow-hidden">
            <span className="absolute top-0 right-0 bg-teal-600 text-white text-[10px] px-2.5 py-0.5 rounded-bl-lg font-bold">{t.generalConsultationBadge}</span>
            <div className="text-slate-400 font-mono text-xs">02. {t.generalConsultationTitle}</div>
            <div className="text-2xl font-black text-slate-900">
              {selectedEligibility === 'eligible' 
                ? `0.200 ${t.riyal}` 
                : `${consultationFees.find(f => f.level === selectedHospitalLevel && f.clinicType === 'general')?.nonEligiblePrice} ${t.riyal}`}
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              {t.generalConsultationDesc}
            </p>
          </div>

          {/* Card 3: Specialty Clinic */}
          <div className="rounded-2xl border border-slate-100 bg-slate-50/50 p-6 space-y-3 relative overflow-hidden">
            <span className="absolute top-0 right-0 bg-teal-600 text-white text-[10px] px-2.5 py-0.5 rounded-bl-lg font-bold">{t.specialtyConsultationBadge}</span>
            <div className="text-slate-400 font-mono text-xs">03. {t.specialtyConsultationTitle}</div>
            <div className="text-2xl font-black text-slate-900">
              {selectedEligibility === 'eligible' 
                ? `0.200 ${t.riyal}` 
                : `${consultationFees.find(f => f.level === selectedHospitalLevel && f.clinicType === 'specialty')?.nonEligiblePrice} ${t.riyal}`}
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              {t.specialtyConsultationDesc}
            </p>
          </div>
        </div>
      </div>

      {/* Ward Stay Rates Comparison & Downpayments Table */}
      <div className="space-y-8">
        {/* Ward stay rates table */}
        <div className="rounded-3xl border border-slate-100 bg-white p-6 sm:p-8 shadow-sm space-y-6">
          <div className="space-y-1.5 pb-4 border-b border-slate-100">
            <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <Building2 className="text-teal-600 h-5 w-5" />
              {t.wardStayRatesTitle}
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              {t.wardStayRatesSub}
            </p>
          </div>

          {/* Desktop Table View */}
          <div className="hidden md:block overflow-x-auto">
            <table className={`w-full text-xs ${lang === 'en' ? 'text-left' : 'text-right'}`}>
              <thead>
                <tr className="border-b border-slate-150 bg-slate-50 text-slate-600 font-bold">
                  <th className="p-3.5 rounded-l-xl">{t.wardTypeHeader}</th>
                  <th className="p-3.5 text-center">{t.primaryHeader}</th>
                  <th className="p-3.5 text-center">{t.secondaryHeader}</th>
                  <th className="p-3.5 text-center bg-teal-50/50 text-teal-850 rounded-r-xl">{t.tertiaryHeader}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {admissionStayRates.map((stay, index) => (
                  <tr key={index} className="hover:bg-slate-50/10 transition-colors">
                    <td className="p-3.5 font-bold text-slate-900 max-w-[180px]">
                      <div className="leading-snug">{lang === 'ar' ? stay.wardAr : stay.wardEn}</div>
                      <div className="text-[10px] text-slate-400 font-mono mt-0.5 font-normal">
                        {lang === 'ar' ? stay.wardEn : stay.wardAr}
                      </div>
                    </td>
                    <td className="p-3.5 text-center">
                      {stay.primaryEligible === 0 && stay.primaryNonEligible === 0 ? (
                        <span className="text-slate-350 italic text-[11px] font-medium">{t.notAvailable}</span>
                      ) : (
                        <div className="flex flex-col gap-1 items-center justify-center">
                          <span className="inline-flex items-center justify-between gap-1 w-24 rounded-lg bg-teal-50/40 border border-teal-100/50 px-2 py-0.5 text-[10px] font-extrabold text-teal-800">
                            <span className="text-[9px] text-teal-600 font-medium">{lang === 'ar' ? 'مستحق:' : 'Eligible:'}</span>
                            <span>{stay.primaryEligible === 0 ? t.freeWord : `${stay.primaryEligible} ${t.riyal}`}</span>
                          </span>
                          <span className="inline-flex items-center justify-between gap-1 w-24 rounded-lg bg-rose-50/40 border border-rose-100/30 px-2 py-0.5 text-[10px] font-extrabold text-rose-800">
                            <span className="text-[9px] text-rose-500 font-medium">{lang === 'ar' ? 'خاص:' : 'Private:'}</span>
                            <span>{stay.primaryNonEligible} {t.riyal}</span>
                          </span>
                        </div>
                      )}
                    </td>
                    <td className="p-3.5 text-center">
                      {stay.secondaryEligible === 0 && stay.secondaryNonEligible === 0 ? (
                        <span className="text-slate-350 italic text-[11px] font-medium">{t.notAvailable}</span>
                      ) : (
                        <div className="flex flex-col gap-1 items-center justify-center">
                          <span className="inline-flex items-center justify-between gap-1 w-24 rounded-lg bg-teal-50/40 border border-teal-100/50 px-2 py-0.5 text-[10px] font-extrabold text-teal-800">
                            <span className="text-[9px] text-teal-600 font-medium">{lang === 'ar' ? 'مستحق:' : 'Eligible:'}</span>
                            <span>{stay.secondaryEligible === 0 ? t.freeWord : `${stay.secondaryEligible} ${t.riyal}`}</span>
                          </span>
                          <span className="inline-flex items-center justify-between gap-1 w-24 rounded-lg bg-rose-50/40 border border-rose-100/30 px-2 py-0.5 text-[10px] font-extrabold text-rose-800">
                            <span className="text-[9px] text-rose-500 font-medium">{lang === 'ar' ? 'خاص:' : 'Private:'}</span>
                            <span>{stay.secondaryNonEligible} {t.riyal}</span>
                          </span>
                        </div>
                      )}
                    </td>
                    <td className="p-3.5 text-center bg-teal-50/10">
                      {stay.tertiaryEligible === 0 && stay.tertiaryNonEligible === 0 ? (
                        <span className="text-slate-350 italic text-[11px] font-medium">{t.notAvailable}</span>
                      ) : (
                        <div className="flex flex-col gap-1 items-center justify-center">
                          <span className="inline-flex items-center justify-between gap-1 w-24 rounded-lg bg-teal-50 border border-teal-100 px-2 py-0.5 text-[10px] font-black text-teal-900">
                            <span className="text-[9px] text-teal-600 font-medium">{lang === 'ar' ? 'مستحق:' : 'Eligible:'}</span>
                            <span>{stay.tertiaryEligible === 0 ? t.freeWord : `${stay.tertiaryEligible} ${t.riyal}`}</span>
                          </span>
                          <span className="inline-flex items-center justify-between gap-1 w-24 rounded-lg bg-rose-50 border border-rose-100 px-2 py-0.5 text-[10px] font-black text-rose-900">
                            <span className="text-[9px] text-rose-600 font-medium">{lang === 'ar' ? 'خاص:' : 'Private:'}</span>
                            <span>{stay.tertiaryNonEligible} {t.riyal}</span>
                          </span>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards View */}
          <div className="md:hidden space-y-4">
            {admissionStayRates.map((stay, index) => {
              const hasPrimary = !(stay.primaryEligible === 0 && stay.primaryNonEligible === 0);
              const hasSecondary = !(stay.secondaryEligible === 0 && stay.secondaryNonEligible === 0);
              const hasTertiary = !(stay.tertiaryEligible === 0 && stay.tertiaryNonEligible === 0);

              return (
                <div key={index} className="rounded-2xl border border-slate-150 bg-slate-50/20 p-4 space-y-3.5 shadow-sm hover:border-teal-200 transition-all">
                  <div className={`border-b border-slate-100 pb-2 ${lang === 'en' ? 'text-left' : 'text-right'}`}>
                    <h4 className="font-extrabold text-xs text-slate-900">
                      {lang === 'ar' ? stay.wardAr : stay.wardEn}
                    </h4>
                    <p className="text-[10px] text-slate-400 font-mono mt-0.5">
                      {lang === 'ar' ? stay.wardEn : stay.wardAr}
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {/* Primary */}
                    <div className="bg-white p-3 rounded-xl border border-slate-100 space-y-2">
                      <span className="text-[10px] text-slate-400 block font-bold border-b border-slate-50 pb-1">
                        {lang === 'ar' ? 'رعاية أولية' : 'Primary Care'}
                      </span>
                      {hasPrimary ? (
                        <div className="space-y-1">
                          <div className="flex justify-between items-center text-[10px]">
                            <span className="text-slate-500">{lang === 'ar' ? 'مستحق:' : 'Eligible:'}</span>
                            <span className="font-extrabold text-teal-600">{stay.primaryEligible === 0 ? t.freeWord : `${stay.primaryEligible} ${t.riyal}`}</span>
                          </div>
                          <div className="flex justify-between items-center text-[10px]">
                            <span className="text-slate-500">{lang === 'ar' ? 'خاص:' : 'Private:'}</span>
                            <span className="font-extrabold text-rose-600 font-mono">{stay.primaryNonEligible} {t.riyal}</span>
                          </div>
                        </div>
                      ) : (
                        <span className="text-[10px] text-slate-400 block italic">{t.notAvailable}</span>
                      )}
                    </div>

                    {/* Secondary */}
                    <div className="bg-white p-3 rounded-xl border border-slate-100 space-y-2">
                      <span className="text-[10px] text-slate-400 block font-bold border-b border-slate-50 pb-1">
                        {lang === 'ar' ? 'رعاية ثنائية' : 'Secondary Care'}
                      </span>
                      {hasSecondary ? (
                        <div className="space-y-1">
                          <div className="flex justify-between items-center text-[10px]">
                            <span className="text-slate-500">{lang === 'ar' ? 'مستحق:' : 'Eligible:'}</span>
                            <span className="font-extrabold text-teal-600">{stay.secondaryEligible === 0 ? t.freeWord : `${stay.secondaryEligible} ${t.riyal}`}</span>
                          </div>
                          <div className="flex justify-between items-center text-[10px]">
                            <span className="text-slate-500">{lang === 'ar' ? 'خاص:' : 'Private:'}</span>
                            <span className="font-extrabold text-rose-600 font-mono">{stay.secondaryNonEligible} {t.riyal}</span>
                          </div>
                        </div>
                      ) : (
                        <span className="text-[10px] text-slate-400 block italic">{t.notAvailable}</span>
                      )}
                    </div>

                    {/* Tertiary */}
                    <div className="bg-teal-50/10 p-3 rounded-xl border border-teal-100/50 space-y-2">
                      <span className="text-[10px] text-teal-850 block font-bold border-b border-teal-100/30 pb-1">
                        {lang === 'ar' ? 'رعاية ثالثية رفيعة' : 'Tertiary Specialty'}
                      </span>
                      {hasTertiary ? (
                        <div className="space-y-1">
                          <div className="flex justify-between items-center text-[10px]">
                            <span className="text-teal-855">{lang === 'ar' ? 'مستحق:' : 'Eligible:'}</span>
                            <span className="font-extrabold text-teal-700">{stay.tertiaryEligible === 0 ? t.freeWord : `${stay.tertiaryEligible} ${t.riyal}`}</span>
                          </div>
                          <div className="flex justify-between items-center text-[10px]">
                            <span className="text-teal-855">{lang === 'ar' ? 'خاص:' : 'Private:'}</span>
                            <span className="font-extrabold text-rose-700 font-mono">{stay.tertiaryNonEligible} {t.riyal}</span>
                          </div>
                        </div>
                      ) : (
                        <span className="text-[10px] text-slate-400 block italic">{t.notAvailable}</span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex gap-2 items-start mt-2 text-[10px] text-slate-400 bg-slate-50 p-3 rounded-2xl border border-slate-100">
            <Info className="h-4 w-4 shrink-0 text-slate-500 mt-0.5" />
            <p className="leading-relaxed">
              {t.admissionNotice}
            </p>
          </div>
        </div>

        {/* Downpayments Card */}
        <div className="rounded-3xl border border-slate-100 bg-white p-6 sm:p-8 shadow-sm space-y-6">
          <div className="space-y-1.5 pb-4 border-b border-slate-100">
            <div className="flex gap-2 items-center justify-between flex-wrap">
              <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                <Receipt className="text-teal-600 h-5 w-5" />
                {t.downpaymentsTitle}
              </h3>
              <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 border border-teal-100 px-2.5 py-0.5 text-[9px] font-extrabold text-teal-700">
                {selectedHospitalLevel === 'primary' && t.primaryCareOption}
                {selectedHospitalLevel === 'secondary' && t.secondaryCareOption}
                {selectedHospitalLevel === 'tertiary' && t.tertiaryCareOption}
              </span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              {t.downpaymentsSub}
            </p>
          </div>

          {/* Desktop Table View */}
          <div className="hidden sm:block overflow-x-auto">
            <table className={`w-full text-xs ${lang === 'en' ? 'text-left' : 'text-right'}`}>
              <thead>
                <tr className="border-b border-slate-150 bg-slate-50 text-slate-600 font-bold">
                  <th className="p-3.5 rounded-l-xl">{t.downWardTypeHeader}</th>
                  <th className="p-3.5 text-center">{t.downEligibleHeader}</th>
                  <th className="p-3.5 text-center rounded-r-xl">{t.downNonEligibleHeader}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {admissionDownpayments.map((down, index) => {
                  const eligibleVal = selectedHospitalLevel === 'primary' ? down.primaryEligible 
                                    : selectedHospitalLevel === 'secondary' ? down.secondaryEligible 
                                    : down.tertiaryEligible;

                  const nonEligibleVal = selectedHospitalLevel === 'primary' ? down.primaryNonEligible 
                                       : selectedHospitalLevel === 'secondary' ? down.secondaryNonEligible 
                                       : down.tertiaryNonEligible;

                  return (
                    <tr key={index} className="hover:bg-slate-50/10 transition-colors">
                      <td className="p-3">
                        <div className="font-bold text-slate-900">{lang === 'ar' ? down.wardTypeAr : down.wardTypeEn}</div>
                        <div className="text-[10px] text-slate-400 mt-0.5 font-normal">
                          {lang === 'ar' ? down.wardTypeEn : down.wardTypeAr}
                        </div>
                      </td>
                      <td className="p-3 text-center">
                        {eligibleVal === 0 ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 border border-teal-100 px-2.5 py-0.5 text-[10px] font-black text-teal-700">
                            {t.exempted}
                          </span>
                        ) : (
                          <span className="font-extrabold text-teal-600 text-xs text-nowrap">
                            {eligibleVal} {t.riyal}
                          </span>
                        )}
                      </td>
                      <td className="p-3 text-center">
                        {nonEligibleVal === 0 ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 border border-slate-200 px-2.5 py-0.5 text-[10px] font-black text-slate-500">
                            {t.closed}
                          </span>
                        ) : (
                          <span className="font-extrabold text-rose-600 text-xs text-nowrap">
                            {nonEligibleVal} {t.riyal}
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards View */}
          <div className="sm:hidden space-y-3">
            {admissionDownpayments.map((down, index) => {
              const eligibleVal = selectedHospitalLevel === 'primary' ? down.primaryEligible 
                                : selectedHospitalLevel === 'secondary' ? down.secondaryEligible 
                                : down.tertiaryEligible;

              const nonEligibleVal = selectedHospitalLevel === 'primary' ? down.primaryNonEligible 
                                   : selectedHospitalLevel === 'secondary' ? down.secondaryNonEligible 
                                   : down.tertiaryNonEligible;

              return (
                <div key={index} className="rounded-xl border border-slate-150 bg-slate-50/20 p-3.5 space-y-2.5 shadow-sm hover:border-teal-200 transition-all">
                  <div className={`${lang === 'en' ? 'text-left' : 'text-right'}`}>
                    <h4 className="font-extrabold text-xs text-slate-900">
                      {lang === 'ar' ? down.wardTypeAr : down.wardTypeEn}
                    </h4>
                    <p className="text-[9px] text-slate-400 mt-0.5">
                      {lang === 'ar' ? down.wardTypeEn : down.wardTypeAr}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-center">
                    <div className="bg-white p-2.5 rounded-xl border border-slate-100 space-y-1">
                      <span className="text-[9px] text-slate-400 block font-bold">{t.downEligibleHeader}</span>
                      {eligibleVal === 0 ? (
                        <span className="text-[11px] font-black text-teal-700 block bg-teal-50/50 py-0.5 rounded-lg border border-teal-100/50">
                          {t.exempted}
                        </span>
                      ) : (
                        <span className="text-xs font-black text-teal-605 block">
                          {eligibleVal} {t.riyal}
                        </span>
                      )}
                    </div>
                    <div className="bg-white p-2.5 rounded-xl border border-slate-100 space-y-1">
                      <span className="text-[9px] text-slate-400 block font-bold">{t.downNonEligibleHeader}</span>
                      {nonEligibleVal === 0 ? (
                        <span className="text-[11px] font-black text-slate-500 block bg-slate-50/20 py-0.5 rounded-lg border border-slate-150">
                          {t.closed}
                        </span>
                      ) : (
                        <span className="text-xs font-black text-rose-600 block">
                          {nonEligibleVal} {t.riyal}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Additional fees Card - Expanded Full-Width Section with 3 Pillars representation */}
      <div className="rounded-3xl border border-slate-100 bg-white p-6 sm:p-8 shadow-sm space-y-6">
        <div className="space-y-1 border-b border-slate-100 pb-4">
          <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
            <TrendingUp className="text-teal-600 h-5 w-5" />
            {t.additionalServicesTitle}
          </h3>
          <p className="text-xs text-slate-500">
            {t.additionalServicesSub}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Group 1: Ambulance Services */}
          <div className="rounded-2xl bg-slate-50/40 p-5 border border-slate-100 space-y-4">
            <div className={`flex items-center gap-2 border-b border-rose-100 pb-3 ${lang === 'en' ? 'flex-row' : 'flex-row-reverse'}`}>
              <span className="p-1.5 rounded-xl bg-rose-50 text-rose-600 block">
                <Truck className="h-5 w-5" />
              </span>
              <span className="text-xs font-black text-slate-800">
                {lang === 'ar' ? 'خدمات سيارات الإسعاف الوطنية' : 'National Ambulance Services'}
              </span>
            </div>
            <div className="space-y-3">
              {additionalServiceFees.slice(0, 4).map((srv, index) => (
                <div key={index} className="rounded-xl border border-slate-150 bg-white p-3 flex flex-col justify-between gap-2.5 hover:border-teal-150 hover:shadow-sm transition-all">
                  <div className={`space-y-1 ${lang === 'en' ? 'text-left' : 'text-right'}`}>
                    <h4 className="font-extrabold text-xs text-slate-900 leading-snug">{lang === 'ar' ? srv.nameAr : srv.nameEn}</h4>
                    <p className="text-[9px] text-slate-400 font-mono leading-none">{lang === 'ar' ? srv.nameEn : srv.nameAr}</p>
                    <p className="text-[10px] text-teal-700 flex items-center gap-1 mt-1.5 font-medium bg-teal-50/50 px-2 py-0.5 rounded-lg w-fit">
                      <Info className="h-3 w-3 shrink-0" />
                      {lang === 'ar' ? srv.detailsAr : srv.detailsEn}
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2 border-t border-slate-100 pt-2 text-center">
                    <div className="bg-rose-50/30 border border-rose-100/30 py-1 rounded-lg">
                      <span className="text-[8px] text-rose-500 block font-bold leading-none mb-0.5">{lang === 'ar' ? 'لغير المستحق' : 'Non-eligible'}</span>
                      <span className="text-[11px] font-black text-rose-600">
                        {srv.nonEligible === 0 ? t.freeWord : `${srv.nonEligible} ${t.riyal}`}
                      </span>
                    </div>
                    <div className="bg-slate-50 border border-slate-100 py-1 rounded-lg">
                      <span className="text-[8px] text-slate-400 block font-bold leading-none mb-0.5">{lang === 'ar' ? 'للمستحق' : 'Eligible'}</span>
                      <span className="text-[11px] font-black text-teal-600">
                        {srv.eligible === 0 ? t.freeWord : `${srv.eligible} ${t.riyal}`}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Group 2: Medical Reports & Copies */}
          <div className="rounded-2xl bg-slate-50/40 p-5 border border-slate-100 space-y-4">
            <div className={`flex items-center gap-2 border-b border-indigo-100 pb-3 ${lang === 'en' ? 'flex-row' : 'flex-row-reverse'}`}>
              <span className="p-1.5 rounded-xl bg-indigo-50 text-indigo-600 block">
                <FileText className="h-5 w-5" />
              </span>
              <span className="text-xs font-black text-slate-800">
                {lang === 'ar' ? 'التقارير الطبية ونسخ الفحوصات' : 'Medical Reports & CD Records'}
              </span>
            </div>
            <div className="space-y-3">
              {additionalServiceFees.slice(4, 6).map((srv, index) => (
                <div key={index} className="rounded-xl border border-slate-150 bg-white p-3 flex flex-col justify-between gap-2.5 hover:border-teal-150 hover:shadow-sm transition-all">
                  <div className={`space-y-1 ${lang === 'en' ? 'text-left' : 'text-right'}`}>
                    <h4 className="font-extrabold text-xs text-slate-900 leading-snug">{lang === 'ar' ? srv.nameAr : srv.nameEn}</h4>
                    <p className="text-[9px] text-slate-400 font-mono leading-none">{lang === 'ar' ? srv.nameEn : srv.nameAr}</p>
                    <p className="text-[10px] text-teal-700 flex items-center gap-1 mt-1.5 font-medium bg-teal-50/50 px-2 py-0.5 rounded-lg w-fit">
                      <Info className="h-3 w-3 shrink-0" />
                      {lang === 'ar' ? srv.detailsAr : srv.detailsEn}
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2 border-t border-slate-100 pt-2 text-center">
                    <div className="bg-rose-50/30 border border-rose-100/30 py-1 rounded-lg">
                      <span className="text-[8px] text-rose-500 block font-bold leading-none mb-0.5">{lang === 'ar' ? 'لغير المستحق' : 'Non-eligible'}</span>
                      <span className="text-[11px] font-black text-rose-600">
                        {srv.nonEligible === 0 ? t.freeWord : `${srv.nonEligible} ${t.riyal}`}
                      </span>
                    </div>
                    <div className="bg-slate-50 border border-slate-100 py-1 rounded-lg">
                      <span className="text-[8px] text-slate-400 block font-bold leading-none mb-0.5">{lang === 'ar' ? 'للمستحق' : 'Eligible'}</span>
                      <span className="text-[11px] font-black text-teal-600">
                        {srv.eligible === 0 ? t.freeWord : `${srv.eligible} ${t.riyal}`}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Group 3: Mortuary & Body Preservation */}
          <div className="rounded-2xl bg-slate-50/40 p-5 border border-slate-100 space-y-4">
            <div className={`flex items-center gap-2 border-b border-amber-100 pb-3 ${lang === 'en' ? 'flex-row' : 'flex-row-reverse'}`}>
              <span className="p-1.5 rounded-xl bg-amber-50 text-amber-600 block">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <span className="text-xs font-black text-slate-800">
                {lang === 'ar' ? 'خدمات وحفظ جثامين الموتى' : 'Mortuary & Body Preservation'}
              </span>
            </div>
            <div className="space-y-3">
              {additionalServiceFees.slice(6).map((srv, index) => (
                <div key={index} className="rounded-xl border border-slate-150 bg-white p-3 flex flex-col justify-between gap-2.5 hover:border-teal-150 hover:shadow-sm transition-all">
                  <div className={`space-y-1 ${lang === 'en' ? 'text-left' : 'text-right'}`}>
                    <h4 className="font-extrabold text-xs text-slate-900 leading-snug">{lang === 'ar' ? srv.nameAr : srv.nameEn}</h4>
                    <p className="text-[9px] text-slate-400 font-mono leading-none">{lang === 'ar' ? srv.nameEn : srv.nameAr}</p>
                    <p className="text-[10px] text-teal-700 flex items-center gap-1 mt-1.5 font-medium bg-teal-50/50 px-2 py-0.5 rounded-lg w-fit">
                      <Info className="h-3 w-3 shrink-0" />
                      {lang === 'ar' ? srv.detailsAr : srv.detailsEn}
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2 border-t border-slate-100 pt-2 text-center">
                    <div className="bg-rose-50/30 border border-rose-100/30 py-1 rounded-lg">
                      <span className="text-[8px] text-rose-500 block font-bold leading-none mb-0.5">{lang === 'ar' ? 'لغير المستحق' : 'Non-eligible'}</span>
                      <span className="text-[11px] font-black text-rose-600">
                        {srv.nonEligible === 0 ? t.freeWord : `${srv.nonEligible} ${t.riyal}`}
                      </span>
                    </div>
                    <div className="bg-slate-50 border border-slate-100 py-1 rounded-lg">
                      <span className="text-[8px] text-slate-400 block font-bold leading-none mb-0.5">{lang === 'ar' ? 'للمستحق' : 'Eligible'}</span>
                      <span className="text-[11px] font-black text-teal-600">
                        {srv.eligible === 0 ? t.freeWord : `${srv.eligible} ${t.riyal}`}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
