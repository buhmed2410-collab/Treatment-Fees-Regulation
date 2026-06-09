/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  Trash2, 
  Sparkles, 
  HelpCircle, 
  Printer, 
  Stethoscope, 
  Calculator, 
  Receipt,
  BedDouble,
  User,
  Building
} from 'lucide-react';
import { CartItem, PatientEligibility, HospitalLevel, MedicalItem } from '../types';
import { 
  registrationRates, 
  consultationFees, 
  admissionStayRates 
} from '../data/registrationData';
import { getAnesthesiaCost } from '../data/operationsData';
import { translations } from '../utils/translations';

interface CostCalculatorProps {
  cart: CartItem[];
  onRemoveFromCart: (itemId: string) => void;
  onClearCart: () => void;
  onUpdateQuantity: (itemId: string, qty: number) => void;
  eligibility: PatientEligibility;
  setEligibility: (val: PatientEligibility) => void;
  hospitalLevel: HospitalLevel;
  setHospitalLevel: (val: HospitalLevel) => void;
  lang?: 'ar' | 'en';
}

export default function CostCalculator({
  cart,
  onRemoveFromCart,
  onClearCart,
  onUpdateQuantity,
  eligibility,
  setEligibility,
  hospitalLevel,
  setHospitalLevel,
  lang = 'ar'
}: CostCalculatorProps) {
  const [clinicType, setClinicType] = useState<'general' | 'specialty' | 'emergency'>('specialty');
  const [includeAnnualReg, setIncludeAnnualReg] = useState(true);
  
  // Stay features
  const [stayDays, setStayDays] = useState(0);
  const [selectedStayWardIndex, setSelectedStayWardIndex] = useState(0);

  // Store custom selected anesthesia types per operation added
  // key: itemId, value: 'general' | 'regional' | 'local'
  const [anesthesiaSelections, setAnesthesiaSelections] = useState<Record<string, 'general' | 'regional' | 'local'>>({});

  const handleAnesthesiaChange = (itemId: string, type: 'general' | 'regional' | 'local') => {
    setAnesthesiaSelections(prev => ({
      ...prev,
      [itemId]: type
    }));
  };

  const t = translations[lang];

  // Perform calculations
  const totals = useMemo(() => {
    // 1. Annual Registration charge
    const regFee = includeAnnualReg 
      ? (eligibility === 'eligible' ? registrationRates.eligible : registrationRates.nonEligible)
      : 0;

    // 2. Consultation fee
    const consultationMatch = consultationFees.find(
      fee => fee.level === hospitalLevel && fee.clinicType === clinicType
    );
    const consultFee = consultationMatch 
      ? (eligibility === 'eligible' ? consultationMatch.eligiblePrice : consultationMatch.nonEligiblePrice)
      : 0;

    // 3. Stay Stay daily charges
    let dailyStayPrice = 0;
    const stayObj = admissionStayRates[selectedStayWardIndex];
    if (stayObj && stayDays > 0) {
      if (hospitalLevel === 'tertiary') {
        dailyStayPrice = eligibility === 'eligible' ? stayObj.tertiaryEligible : stayObj.tertiaryNonEligible;
      } else if (hospitalLevel === 'secondary') {
        dailyStayPrice = eligibility === 'eligible' ? stayObj.secondaryEligible : stayObj.secondaryNonEligible;
      } else {
        dailyStayPrice = eligibility === 'eligible' ? stayObj.primaryEligible : stayObj.primaryNonEligible;
      }
    }
    const totalStayCost = dailyStayPrice * stayDays;

    // 4. Cart items calculations
    let operationsSum = 0;
    let anesthesiaSum = 0;
    let otherProceduresSum = 0;
    let radiologySum = 0;
    let laboratorySum = 0;

    cart.forEach(cartItem => {
      const { item, quantity, type } = cartItem;
      const baseCost = item.price * quantity;

      if (type === 'operation') {
        operationsSum += baseCost;
        // Calculation of anesthesia per operation in cart
        const anesthesiaType = anesthesiaSelections[item.id] || 'general';
        const perOpAnesthesia = getAnesthesiaCost(item.price, anesthesiaType) * quantity;
        anesthesiaSum += perOpAnesthesia;
      } else if (type === 'procedure') {
        otherProceduresSum += baseCost;
      } else if (type === 'radiology') {
        radiologySum += baseCost;
      } else if (type === 'laboratory') {
        laboratorySum += baseCost;
      }
    });

    const subtotal = regFee + consultFee + totalStayCost + operationsSum + anesthesiaSum + otherProceduresSum + radiologySum + laboratorySum;

    return {
      regFee,
      consultFee,
      totalStayCost,
      dailyStayPrice,
      operationsSum,
      anesthesiaSum,
      otherProceduresSum,
      radiologySum,
      laboratorySum,
      subtotal
    };
  }, [cart, eligibility, hospitalLevel, clinicType, includeAnnualReg, stayDays, selectedStayWardIndex, anesthesiaSelections]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-slate-800" dir={t.dir}>
      
      {/* Simulation / Hospital Selector Panel (Col span 1) */}
      <div className="space-y-6">
        <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm space-y-6">
          <div className="space-y-1">
            <h2 className="text-base font-black text-slate-900 flex items-center gap-2">
              <Building className="text-teal-600 h-5 w-5" />
              {t.calcPageHeader}
            </h2>
            <p className="text-[10px] text-slate-400">
              {t.calcPageSub}
            </p>
          </div>

          {/* User Eligibility Toggle */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
              <User className="h-4 w-4 text-slate-400" />
              {t.calcPatientEligibility}
            </label>
            <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl">
              <button
                onClick={() => setEligibility('eligible')}
                className={`rounded-lg py-2 text-xs font-bold transition-all outline-none cursor-pointer ${
                  eligibility === 'eligible'
                    ? 'bg-teal-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {t.calcOmaniEligible}
              </button>
              <button
                onClick={() => setEligibility('non_eligible')}
                className={`rounded-lg py-2 text-xs font-bold transition-all outline-none cursor-pointer ${
                  eligibility === 'non_eligible'
                    ? 'bg-teal-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {t.calcExpatNonEligible}
              </button>
            </div>
          </div>

          {/* Institutional Select */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700">{t.calcHospitalCareLevel}</label>
            <select
              value={hospitalLevel}
              onChange={(e) => setHospitalLevel(e.target.value as HospitalLevel)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 px-4 text-xs font-semibold text-slate-700 outline-none hover:border-teal-500 transition-all cursor-pointer"
            >
              <option value="primary">{t.calcPrimaryCare}</option>
              <option value="secondary">{t.calcSecondaryCare}</option>
              <option value="tertiary">{t.calcTertiaryCare}</option>
            </select>
          </div>

          {/* Appointment Clinic selection */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700">{t.calcClinicType}</label>
            <select
              value={clinicType}
              onChange={(e) => setClinicType(e.target.value as 'general' | 'specialty' | 'emergency')}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 px-4 text-xs font-semibold text-slate-700 outline-none hover:border-teal-500 transition-all cursor-pointer"
            >
              <option value="general">{t.calcGeneralTicket}</option>
              <option value="specialty">{t.calcSpecialtyTicket}</option>
              <option value="emergency">{t.calcEmergencyTicket}</option>
            </select>
          </div>

          {/* Include Registration checkbox */}
          <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
            <input
              type="checkbox"
              id="annualReg"
              checked={includeAnnualReg}
              onChange={(e) => setIncludeAnnualReg(e.target.checked)}
              className="rounded text-teal-600 accent-teal-600 cursor-pointer h-4 w-4"
            />
            <label htmlFor="annualReg" className="text-xs font-semibold text-slate-700 cursor-pointer">
              {t.calcIncludeAnnualReg}
            </label>
          </div>
        </div>

        {/* Daily Staying simulation Option */}
        <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm space-y-4">
          <div className="space-y-1">
            <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
              <BedDouble className="text-teal-600 h-5 w-5" />
              {t.calcStayHeader}
            </h3>
            <p className="text-[10px] text-slate-400">
              {t.calcStaySub}
            </p>
          </div>

          {/* Number of Days staying */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 block">{t.calcStayDaysLabel}</label>
            <input
              type="number"
              min="0"
              placeholder={t.calcStayDaysPlaceholder}
              value={stayDays || ''}
              onChange={(e) => setStayDays(Math.max(0, parseInt(e.target.value) || 0))}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 px-4 text-xs font-bold text-slate-900 outline-none focus:bg-white"
            />
          </div>

          {/* Ward type select */}
          {stayDays > 0 && (
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 block">{t.calcWardTypeLabel}</label>
              <select
                value={selectedStayWardIndex}
                onChange={(e) => setSelectedStayWardIndex(parseInt(e.target.value))}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 px-3 text-xs font-semibold text-slate-700 outline-none hover:border-teal-500 transition-all cursor-pointer"
              >
                {admissionStayRates.map((stay, idx) => (
                  <option key={idx} value={idx}>
                    {lang === 'ar' ? stay.wardAr : stay.wardEn}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
      </div>


      {/* Cart Basket Items Lists (Col span 2) */}
      <div className="lg:col-span-2 space-y-6">
        
        {/* Invoice Summary Output (Col span 2 on print!) */}
        <div id="print-area" className="rounded-3xl border border-slate-100 bg-white p-6 sm:p-8 shadow-sm space-y-6 print:border-none print:shadow-none">
          
          <div className="flex justify-between items-start border-b border-slate-100 pb-6 print:pb-4">
            <div className={`space-y-1 ${lang === 'en' ? 'text-left' : 'text-right'}`}>
              <div className="flex items-center gap-2">
                <Receipt className="text-teal-600 h-6 w-6" />
                <h2 className="text-lg sm:text-xl font-black text-slate-950">
                  {t.invoiceTitle}
                </h2>
              </div>
              <p className="text-[10px] text-slate-400">
                {t.invoiceSub}
              </p>
            </div>
            
            <div className="flex items-center gap-2 print:hidden shrink-0">
              {cart.length > 0 && (
                <button
                  onClick={onClearCart}
                  className="rounded-xl border border-slate-200 hover:border-rose-350 hover:text-rose-600 p-2.5 text-slate-500 transition-all outline-none cursor-pointer"
                  title="Clear Basket"
                >
                  <Trash2 className="h-4.5 w-4.5" />
                </button>
              )}
              <button
                onClick={handlePrint}
                className="rounded-xl bg-slate-100 hover:bg-slate-200 px-4 py-2.5 text-xs font-bold text-slate-700 flex items-center gap-1.5 transition-colors outline-none cursor-pointer"
              >
                <Printer className="h-4 w-4" />
                {t.printInvoice}
              </button>
            </div>
          </div>

          {/* Cart Contents */}
          <div className="space-y-4">
            {cart.length === 0 ? (
              <div className="p-8 text-center text-slate-400 space-y-3">
                <Stethoscope className="h-10 w-10 text-slate-300 mx-auto" />
                <p className="text-xs font-semibold">{t.emptyCartTitle}</p>
                <p className="text-[10px] text-slate-400 max-w-sm mx-auto">
                  {t.emptyCartDesc}
                </p>
              </div>
            ) : (
              <div className="space-y-3 print:space-y-2">
                <div className={`text-xs font-bold text-slate-400 uppercase tracking-widest pb-1 ${lang === 'en' ? 'text-left' : 'text-right'}`}>
                  {t.addedServicesLabel.replace('{count}', String(cart.length))}
                </div>
                
                <div className="divide-y divide-slate-100 max-h-[380px] overflow-y-auto pr-1 print:max-h-none print:overflow-visible">
                  {cart.map((cartItem) => {
                    const { item, quantity, type } = cartItem;
                    const anesthesiaType = anesthesiaSelections[item.id] || 'general';

                    return (
                      <div key={item.id} className="py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs">
                        <div className={`space-y-1 max-w-[70%] ${lang === 'en' ? 'text-left' : 'text-right'}`}>
                          <div className={`flex items-center gap-2 flex-wrap ${lang === 'en' ? 'justify-start' : 'justify-end'}`}>
                            <span className="rounded bg-teal-50 border border-teal-100 text-teal-800 text-[8px] font-black px-1.5 py-0.5 uppercase">
                              {type === 'operation' ? t.itemTypeOperation : 
                               type === 'procedure' ? t.itemTypeProcedure :
                               type === 'radiology' ? t.itemTypeRadiology : t.itemTypeLaboratory}
                            </span>
                            {item.specialty && (
                              <span className="text-[10px] text-slate-400 font-semibold">{item.specialty}</span>
                            )}
                          </div>
                          <h4 className="font-extrabold text-xs text-slate-900 leading-snug">
                            {lang === 'ar' ? item.nameAr : item.nameEn}
                          </h4>
                          <p className="text-[10px] text-slate-400 font-mono leading-none">
                            {lang === 'ar' ? item.nameEn : item.nameAr}
                          </p>
                          
                          {/* Live Anesthesia customization for operations inside the cart */}
                          {type === 'operation' && (
                            <div className={`pt-2 flex items-center gap-2 print:hidden ${lang === 'en' ? 'justify-start' : 'justify-end'}`}>
                              <span className="text-[10px] text-teal-800 font-bold">{t.anatomyOfAnesthesia}</span>
                              <div className="inline-flex rounded-md bg-slate-150 p-0.5 text-[9px] font-bold">
                                <button
                                  onClick={() => handleAnesthesiaChange(item.id, 'general')}
                                  className={`rounded px-2 py-0.5 transition-all cursor-pointer ${
                                    anesthesiaType === 'general' ? 'bg-teal-600 text-white' : 'text-slate-600 hover:text-slate-900'
                                  }`}
                                >
                                  {t.generalAnesthesia}
                                </button>
                                <button
                                  onClick={() => handleAnesthesiaChange(item.id, 'regional')}
                                  className={`rounded px-2 py-0.5 transition-all cursor-pointer ${
                                    anesthesiaType === 'regional' ? 'bg-teal-600 text-white' : 'text-slate-600 hover:text-slate-900'
                                  }`}
                                >
                                  {t.regionalAnesthesia}
                                </button>
                                <button
                                  onClick={() => handleAnesthesiaChange(item.id, 'local')}
                                  className={`rounded px-2 py-0.5 transition-all cursor-pointer ${
                                    anesthesiaType === 'local' ? 'bg-teal-600 text-white' : 'text-slate-600 hover:text-slate-900'
                                  }`}
                                >
                                  {t.localAnesthesia}
                                </button>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Adjust quantities & display prices */}
                        <div className={`flex items-center justify-between sm:justify-end gap-4 shrink-0 ${lang === 'en' ? 'flex-row' : 'flex-row-reverse'}`}>
                          {/* Print output layout helper for qty */}
                          <div className="hidden print:block text-slate-500 font-medium">
                            {t.qtyLabel}{quantity}
                          </div>

                          <div className={`flex items-center gap-1.5 print:hidden ${lang === 'en' ? 'flex-row' : 'flex-row-reverse'}`}>
                            <button
                              onClick={() => onUpdateQuantity(item.id, Math.max(1, quantity - 1))}
                              className="w-6 h-6 rounded-md hover:bg-slate-100 flex items-center justify-center font-black border border-slate-205 text-slate-600 outline-none cursor-pointer"
                            >
                              -
                            </button>
                            <span className="w-6 text-center font-bold text-slate-900">{quantity}</span>
                            <button
                              onClick={() => onUpdateQuantity(item.id, quantity + 1)}
                              className="w-6 h-6 rounded-md hover:bg-slate-100 flex items-center justify-center font-black border border-slate-205 text-slate-600 outline-none cursor-pointer"
                            >
                              +
                            </button>
                          </div>

                          <div className={`${lang === 'en' ? 'text-right' : 'text-left'} shrink-0`}>
                            <div className="font-extrabold text-slate-900">{item.price * quantity} {t.riyal}</div>
                            <button
                              onClick={() => onRemoveFromCart(item.id)}
                              className="text-[9px] text-rose-500 font-bold hover:underline print:hidden outline-none mt-0.5 cursor-pointer"
                            >
                              {t.excludeItem}
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Breakdown & Totals */}
          <div className="border-t border-slate-150 pt-5 space-y-4">
            <h3 className={`text-xs font-bold text-slate-400 uppercase tracking-widest ${lang === 'en' ? 'text-left' : 'text-right'}`}>
              {t.calcBreakdownHeader}
            </h3>

            <div className="divide-y divide-slate-100 text-xs sm:text-sm text-slate-700 font-medium space-y-3">
              {/* Annual Reg */}
              {totals.regFee > 0 && (
                <div className="flex justify-between items-center pt-2">
                  <span>{t.breakdownAnnualReg}</span>
                  <span className="font-semibold text-slate-900">{totals.regFee} {t.riyal}</span>
                </div>
              )}

              {/* Consultation */}
              {totals.consultFee > 0 && (
                <div className="flex justify-between items-start pt-3">
                  <span className={`${lang === 'en' ? 'text-left' : 'text-right'}`}>
                    {t.breakdownConsultation}
                    <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                      {hospitalLevel === 'tertiary' ? t.calcTertiaryCare : 
                       hospitalLevel === 'secondary' ? t.calcSecondaryCare : t.calcPrimaryCare} - 
                      {clinicType === 'general' ? t.calcGeneralTicket : clinicType === 'specialty' ? t.calcSpecialtyTicket : t.calcEmergencyTicket}
                    </div>
                  </span>
                  <span className="font-semibold text-slate-900">{totals.consultFee} {t.riyal}</span>
                </div>
              )}

              {/* Stay / Admission staying */}
              {totals.totalStayCost > 0 && (
                <div className="flex justify-between items-start pt-3">
                  <span className={`${lang === 'en' ? 'text-left' : 'text-right'}`}>
                    {t.breakdownStay}
                    <div className="text-[10px] text-slate-400 mt-0.5">
                      {t.breakdownStayDaysText
                       .replace('{days}', String(stayDays))
                       .replace('{ward}', lang === 'ar' ? admissionStayRates[selectedStayWardIndex]?.wardAr : admissionStayRates[selectedStayWardIndex]?.wardEn)
                       .replace('{price}', String(totals.dailyStayPrice))}
                    </div>
                  </span>
                  <span className="font-semibold text-slate-900">{totals.totalStayCost} {t.riyal}</span>
                </div>
              )}

              {/* Operations sum */}
              {totals.operationsSum > 0 && (
                <div className="flex justify-between items-center pt-3">
                  <span>{t.breakdownOperations}</span>
                  <span className="font-semibold text-slate-900">{totals.operationsSum} {t.riyal}</span>
                </div>
              )}

              {/* Anesthesia calculated */}
              {totals.anesthesiaSum > 0 && (
                <div className="flex justify-between items-start pt-3">
                  <span className={`${lang === 'en' ? 'text-left' : 'text-right'}`}>
                    {t.breakdownAnesthesia}
                    <div className="text-[10px] text-teal-600/90 font-normal mt-0.5 flex items-center gap-1">
                      <Sparkles className="h-3 w-3 inline shrink-0" />
                      {t.breakdownAnesthesiaSub}
                    </div>
                  </span>
                  <span className="font-semibold text-slate-900">{totals.anesthesiaSum} {t.riyal}</span>
                </div>
              )}

              {/* Rest of items (Proced, radio, lab) */}
              {(totals.otherProceduresSum > 0 || totals.radiologySum > 0 || totals.laboratorySum > 0) && (
                <div className="flex justify-between items-start pt-3">
                  <span>{t.breakdownOthers}</span>
                  <span className="font-semibold text-slate-900">
                    {totals.otherProceduresSum + totals.radiologySum + totals.laboratorySum} {t.riyal}
                  </span>
                </div>
              )}

              {/* Grand Total */}
              <div className={`flex justify-between items-center pt-4 text-base sm:text-lg font-black bg-slate-50/50 p-4 rounded-2xl border border-slate-100 text-slate-950 ${lang === 'en' ? 'flex-row' : 'flex-row-reverse'}`}>
                <span className="flex items-center gap-2">
                  <Receipt className="text-teal-600 h-5 w-5 shrink-0" />
                  {t.breakdownGrandTotal}
                </span>
                <span className="text-xl sm:text-2xl font-black text-teal-700">
                  {totals.subtotal.toFixed(3)} {t.riyal}
                </span>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
