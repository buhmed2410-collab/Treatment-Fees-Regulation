/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  FileText, 
  Bed, 
  Dna, 
  Activity, 
  Camera, 
  Scissors, 
  Sparkles, 
  FlaskConical, 
  Accessibility, 
  Heart, 
  ShieldAlert, 
  Truck,
  BookOpen,
  Info,
  X,
  FileCheck2,
  ArrowUpRight,
  Scale
} from 'lucide-react';
import { annexesData, AnnexItem } from '../data/annexesData';
import { translations } from '../utils/translations';

interface AnnexVisualGridProps {
  lang?: 'ar' | 'en';
}

const getAnnexIcon = (type: string, className: string = "h-6 w-6") => {
  switch (type) {
    case 'registration': return <FileText className={className} />;
    case 'inpatient': return <Bed className={className} />;
    case 'genetic': return <Dna className={className} />;
    case 'physiology': return <Activity className={className} />;
    case 'radiology': return <Camera className={className} />;
    case 'surgery': return <Scissors className={className} />;
    case 'dental': return <Sparkles className={className} />;
    case 'lab': return <FlaskConical className={className} />;
    case 'rehab': return <Accessibility className={className} />;
    case 'alternative': return <Heart className={className} />;
    case 'forensic': return <ShieldAlert className={className} />;
    case 'ambulance': return <Truck className={className} />;
    default: return <FileText className={className} />;
  }
};

export default function AnnexVisualGrid({ lang = 'ar' }: AnnexVisualGridProps) {
  const [activeAnnex, setActiveAnnex] = useState<AnnexItem | null>(null);
  const t = translations[lang];

  return (
    <div className="space-y-6" id="annex-visual-grid-wrapper">
      {/* Title & Section Header */}
      <div className="space-y-1">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 border border-teal-200 px-3 py-1 text-[10px] font-bold text-teal-800 tracking-wide">
          <BookOpen className="h-3 w-3 text-teal-600" />
          {lang === 'ar' ? 'البنية التشريعية المتكاملة للقرار' : 'Ministerial Decree Legislative Structure'}
        </div>
        <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
          <Scale className="text-teal-600 h-5 w-5" />
          {lang === 'ar' ? 'مستكشف ملاحق القرار الاثني عشر' : 'Twelve Annex Regulatory Explorer'}
        </h2>
        <p className="text-xs text-slate-550 leading-relaxed font-semibold">
          {lang === 'ar' 
            ? 'تصفح التفاصيل الهيكلية والتشريعية لكافة الملاحق الرسمية الـ 12 المعتمدة في اللائحة التنظيمية، للوقوف على القواعد التفصيلية لكل علم طبي وخيار علاجي.' 
            : 'Explore the structural and legislative blueprints of the 12 official annexes integrated into the ministerial regulations, explaining specific rules for all clinical categories.'}
        </p>
      </div>

      {/* Bento Grid Layout */}
      <div id="annex-bento-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4">
        {annexesData.map((annex) => {
          // Define custom grid spans to create an elegant Bento Box asymmetry
          // Annex 1 (Consultation), Annex 6 (Surgery), Annex 8 (Lab), Annex 12 (Ambulance) are major focal points
          let spanClasses = "lg:col-span-4"; // Default is 1/3 of row on large screens
          let bgClasses = "from-slate-50 to-slate-100/50 hover:bg-slate-100/30";
          let borderClasses = "border-slate-100 hover:border-teal-300";
          
          if (annex.id === 1) {
            spanClasses = "lg:col-span-4 md:col-span-2"; // 4 cols width
            bgClasses = "from-teal-50/40 via-teal-100/10 to-transparent";
            borderClasses = "border-teal-100 hover:border-teal-400";
          } else if (annex.id === 5) {
            spanClasses = "lg:col-span-4";
          } else if (annex.id === 6) {
            spanClasses = "lg:col-span-6 md:col-span-2"; // 6 cols wide
            bgClasses = "from-teal-50/50 via-emerald-50/10 to-white";
            borderClasses = "border-teal-100 hover:border-teal-400";
          } else if (annex.id === 8) {
            spanClasses = "lg:col-span-6 md:col-span-2"; // 6 cols wide
            bgClasses = "from-teal-50/50 via-cyan-50/10 to-white";
            borderClasses = "border-teal-100 hover:border-teal-400";
          } else if (annex.id === 12) {
            spanClasses = "lg:col-span-4 md:col-span-2";
            bgClasses = "from-slate-50 to-slate-100/50";
          }

          return (
            <div
              id={`annex-card-${annex.id}`}
              key={annex.id}
              onClick={() => setActiveAnnex(annex)}
              className={`group relative overflow-hidden rounded-2xl border ${borderClasses} bg-gradient-to-br ${bgClasses} p-5 shadow-sm transition-all duration-300 hover:shadow-md hover:scale-[1.01] cursor-pointer flex flex-col justify-between ${spanClasses}`}
            >
              {/* Card Header Details */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-[10px] px-2.5 py-1 rounded-full bg-teal-100/75 text-teal-800 tracking-wide">
                    {lang === 'ar' ? annex.annexNumberAr : annex.annexNumberEn}
                  </span>
                  <div className="text-slate-400 group-hover:text-teal-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300">
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-3.5 rounded-xl bg-white border border-slate-150 text-teal-600 group-hover:bg-teal-600 group-hover:text-white group-hover:border-teal-600 shadow-sm transition-all duration-300 shrink-0">
                    {getAnnexIcon(annex.iconType)}
                  </div>
                  <div className="space-y-0.5">
                    <h3 className="font-extrabold text-sm text-slate-900 group-hover:text-teal-950 transition-colors">
                      {lang === 'ar' ? annex.titleAr : annex.titleEn}
                    </h3>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                      {lang === 'ar' ? annex.badgeAr : annex.badgeEn}
                    </p>
                  </div>
                </div>

                <p className="text-[11px] text-slate-500 font-semibold leading-relaxed">
                  {lang === 'ar' ? annex.summaryAr : annex.summaryEn}
                </p>
              </div>

              {/* Bottom Decorative hint */}
              <div className="mt-4 pt-3 border-t border-slate-150/50 flex items-center justify-between text-[10px] font-bold text-teal-600 group-hover:text-teal-700">
                <span>{lang === 'ar' ? 'عرض التفسير والبنود' : 'Show Interpretation & Highlights'}</span>
                <span className="text-slate-350">{annex.id < 10 ? `0${annex.id}` : annex.id}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Elegant Modal Dialog */}
      {activeAnnex && (
        <div id="annex-modal-backdrop" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div 
            id="annex-modal-content"
            className="relative w-full max-w-4xl bg-white rounded-3xl border border-slate-150 shadow-2xl overflow-hidden flex flex-col md:max-h-[85vh] max-h-[90vh]"
            dir={t.dir}
          >
            {/* Modal Header */}
            <div className="bg-slate-50/80 backdrop-blur-md px-6 py-5 border-b border-slate-150 flex items-center justify-between sticky top-0 z-10">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-teal-100 text-teal-700 shadow-sm">
                  {getAnnexIcon(activeAnnex.iconType)}
                </div>
                <div>
                  <div className="text-[10px] font-extrabold text-teal-800 tracking-wide uppercase">
                    {lang === 'ar' ? activeAnnex.annexNumberAr : activeAnnex.annexNumberEn} • {lang === 'ar' ? activeAnnex.badgeAr : activeAnnex.badgeEn}
                  </div>
                  <h3 className="font-black text-slate-900 text-base">
                    {lang === 'ar' ? activeAnnex.titleAr : activeAnnex.titleEn}
                  </h3>
                </div>
              </div>
              <button
                onClick={() => setActiveAnnex(null)}
                className="p-1.5 rounded-xl hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition-colors duration-150 bg-slate-100 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8">
              {/* Section 1: Detailed Law Statement and Purpose */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-7 space-y-4">
                  <div className="space-y-1">
                    <h4 className="text-xs uppercase tracking-wider font-extrabold text-slate-400">
                      {lang === 'ar' ? 'البيان التوضيحي والغرض التنظيمي' : 'Regulatory Context & Scope'}
                    </h4>
                    <p className="text-xs text-slate-700 font-semibold leading-relaxed text-justify">
                      {lang === 'ar' ? activeAnnex.fullDescAr : activeAnnex.fullDescEn}
                    </p>
                  </div>

                  <div className="flex gap-3 bg-teal-50/50 p-4 rounded-xl border border-teal-100 text-[11px] text-teal-900">
                    <Info className="h-4 w-4 shrink-0 text-teal-600 mt-0.5" />
                    <div>
                      <span className="font-extrabold">{lang === 'ar' ? 'فلسفة التسعيرة:' : 'Pricing Philosophy: '}</span>{' '}
                      {lang === 'ar' 
                        ? 'تُصنف الرسوم في هذا الملحق لفرز الطلب وضبط جودة وتحقيق مبدأ الشفافية للمريض وضمان وصول الرعاية لجميع الفئات المعفية والمحتاجة بسواسية تامة.'
                        : 'Tariffs in this scheduled annex represent standard pricing caps designed to prevent arbitrary charging while ensuring transparent billing parameters.'}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-slate-50 border border-slate-150 p-5 rounded-2xl space-y-3">
                  <div className="flex items-center gap-1.5 font-extrabold text-[11px] text-slate-400 uppercase tracking-wider">
                    <FileCheck2 className="h-4 w-4 text-emerald-600" />
                    {lang === 'ar' ? 'مرجعية المستندات والتحصيل' : 'Reference & Collection rules'}
                  </div>
                  <div className="space-y-2 text-xs font-semibold text-slate-700 leading-relaxed">
                    <p>
                      {lang === 'ar' 
                        ? '• يُطبق التحصيل على الحالات غير المعفاة بموجب نصوص القرار رقم (126/2023).' 
                        : '• Collection is mandated exclusively for classes not exempted under decision (126/2023).'}
                    </p>
                    <p>
                      {lang === 'ar' 
                        ? '• تُحدد فئات الخدمات والعمليات الجراحية الملحقة بوزارة الصحة لتفادي المشاكل الخلافية.' 
                        : '• Specialized medical procedures are categorized perfectly to simplify coding & avoid billing conflicts.'}
                    </p>
                    <p>
                      {lang === 'ar' 
                        ? '• تخضع التسعيرة للتفتيش الدوري من لجان الرقابة والامتثال للمال العام.' 
                        : '• Approved tariffs undergo routine audit verification by the Clinical Compliance Board.'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Section 2: Prominent Highlights Checkpoints */}
              <div className="space-y-4">
                <h4 className="text-sm font-black text-slate-900 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-teal-500"></span>
                  {lang === 'ar' ? 'أمثلة للخدمات التفصيلية والبنود الواردة بالملحق:' : 'Key Examples of Covered Services & Items:'}
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(lang === 'ar' ? activeAnnex.highlightsAr : activeAnnex.highlightsEn).map((hl, idx) => (
                    <div key={idx} className="flex gap-3 items-start bg-white border border-slate-150 p-4 rounded-xl shadow-sm hover:border-teal-200 transition-all">
                      <span className="p-1 rounded-full bg-teal-50 text-teal-600 shrink-0">
                        <FileCheck2 className="h-4 w-4" />
                      </span>
                      <p className="text-xs text-slate-700 font-semibold leading-relaxed">
                        {hl}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="bg-slate-50/80 backdrop-blur-md px-6 py-4.5 border-t border-slate-150 flex items-center justify-between sticky bottom-0 z-10">
              <span className="text-[10px] text-slate-400 font-mono tracking-wider uppercase">
                {lang === 'ar' ? 'وزارة الصحة - سلطنة عُمان' : 'Ministry of Health - Sultanate of Oman'}
              </span>
              <button
                onClick={() => setActiveAnnex(null)}
                className="rounded-xl bg-teal-600 hover:bg-teal-700 text-white px-5 py-2 text-xs font-bold shadow-md cursor-pointer transition-colors"
              >
                {lang === 'ar' ? 'إغلاق النافذة' : 'Close Details'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
