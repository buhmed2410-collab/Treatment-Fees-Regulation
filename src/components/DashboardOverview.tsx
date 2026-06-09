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
  HeartPulse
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

interface DashboardOverviewProps {
  lang?: 'ar' | 'en';
}

export default function DashboardOverview({ lang = 'ar' }: DashboardOverviewProps) {
  const [selectedHospitalLevel, setSelectedHospitalLevel] = useState<HospitalLevel>('tertiary');
  const [selectedEligibility, setSelectedEligibility] = useState<'eligible' | 'non_eligible'>('eligible');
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
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Side: Ward stay rates table */}
        <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm space-y-4">
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Building2 className="text-teal-600 h-5 w-5" />
              {t.wardStayRatesTitle}
            </h3>
            <p className="text-xs text-slate-500">
              {t.wardStayRatesSub}
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className={`w-full text-xs ${lang === 'en' ? 'text-left' : 'text-right'}`}>
              <thead>
                <tr className="border-b border-slate-150 bg-slate-50 text-slate-600 font-semibold">
                  <th className="p-3">{t.wardTypeHeader}</th>
                  <th className="p-3 text-center">{t.primaryHeader}</th>
                  <th className="p-3 text-center">{t.secondaryHeader}</th>
                  <th className="p-3 text-center text-teal-700 bg-teal-50/50">{t.tertiaryHeader}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {admissionStayRates.map((stay, index) => (
                  <tr key={index} className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-3 font-medium text-slate-900">
                      <div>{lang === 'ar' ? stay.wardAr : stay.wardEn}</div>
                      <div className="text-[10px] text-slate-400 font-mono mt-0.5">{lang === 'ar' ? stay.wardEn : stay.wardAr}</div>
                    </td>
                    <td className="p-3 text-center text-slate-600">
                      {stay.primaryEligible === 0 && stay.primaryNonEligible === 0 
                        ? t.notAvailable 
                        : `${stay.primaryEligible} / ${stay.primaryNonEligible} ${t.riyal}`}
                    </td>
                    <td className="p-3 text-center text-slate-600">
                      {stay.secondaryEligible === 0 && stay.secondaryNonEligible === 0 
                        ? t.notAvailable 
                        : `${stay.secondaryEligible} / ${stay.secondaryNonEligible} ${t.riyal}`}
                    </td>
                    <td className="p-3 text-center bg-teal-50/20 text-teal-950 font-medium">
                      {stay.tertiaryEligible === 0 && stay.tertiaryNonEligible === 0 
                        ? t.notAvailable 
                        : `${stay.tertiaryEligible} / ${stay.tertiaryNonEligible} ${t.riyal}`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex gap-2 items-start mt-2 text-[10px] text-slate-400">
            <Info className="h-4 w-4 shrink-0 text-slate-500 mt-0.5" />
            <p className="leading-relaxed">
              {t.admissionNotice}
            </p>
          </div>
        </div>

        {/* Right Side: Downpayments & Additional Service fees */}
        <div className="space-y-8">
          {/* Downpayments Card */}
          <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm space-y-4">
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Receipt className="text-teal-600 h-5 w-5" />
                {t.downpaymentsTitle}
              </h3>
              <p className="text-xs text-slate-500">
                {t.downpaymentsSub}
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className={`w-full text-xs ${lang === 'en' ? 'text-left' : 'text-right'}`}>
                <thead>
                  <tr className="border-b border-slate-150 bg-slate-50 text-slate-600 font-semibold">
                    <th className="p-3">{t.downWardTypeHeader}</th>
                    <th className="p-3 text-center">{t.downEligibleHeader}</th>
                    <th className="p-3 text-center">{t.downNonEligibleHeader}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {admissionDownpayments.map((down, index) => (
                    <tr key={index} className="hover:bg-slate-50/50 transition-colors">
                      <td className="p-3">
                        <div className="font-semibold text-slate-900">{lang === 'ar' ? down.wardTypeAr : down.wardTypeEn}</div>
                        <div className="text-[10px] text-slate-400 mt-0.5">{lang === 'ar' ? down.wardTypeEn : down.wardTypeAr}</div>
                      </td>
                      <td className="p-3 text-center text-teal-600 font-medium">
                        {down.tertiaryEligible === 0 ? t.exempted : `${down.tertiaryEligible} ${t.riyal}`}
                      </td>
                      <td className="p-3 text-center text-rose-600 font-semibold">
                        {down.tertiaryNonEligible === 0 ? t.closed : `${down.tertiaryNonEligible} ${t.riyal}`}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Additional fees Card */}
          <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm space-y-4">
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <TrendingUp className="text-teal-600 h-5 w-5" />
                {t.additionalServicesTitle}
              </h3>
              <p className="text-xs text-slate-500">
                {t.additionalServicesSub}
              </p>
            </div>

            <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
              {additionalServiceFees.map((srv, index) => (
                <div key={index} className="rounded-xl border border-slate-50 bg-slate-50/50 p-4 flex justify-between items-center gap-3">
                  <div className="space-y-1 max-w-[70%] text-right ${lang === 'en' ? 'text-left' : 'text-right'}">
                    <h4 className="font-bold text-xs text-slate-900">{lang === 'ar' ? srv.nameAr : srv.nameEn}</h4>
                    <p className="text-[10px] text-slate-500 font-mono leading-none">{lang === 'ar' ? srv.nameEn : srv.nameAr}</p>
                    <p className="text-[10px] text-teal-600 flex items-center gap-1 mt-1">
                      <Info className="h-3 w-3 inline" />
                      {lang === 'ar' ? srv.detailsAr : srv.detailsEn}
                    </p>
                  </div>
                  <div className={`shrink-0 ${lang === 'en' ? 'text-right' : 'text-left'}`}>
                    <div className="text-[10px] text-slate-400">{t.addNonEligibleLabel}</div>
                    <div className="text-sm font-black text-rose-600">
                      {srv.nonEligible === 0 ? t.freeWord : `${srv.nonEligible} ${t.riyal}`}
                    </div>
                    <div className="text-[9px] text-slate-500 font-medium mt-0.5">
                      {t.addEligibleLabel} {srv.eligible === 0 ? t.freeWord : `${srv.eligible} ${t.riyal}`}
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
