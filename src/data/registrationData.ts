/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ConsultationFee } from '../types';

export const registrationRates = {
  eligible: 1, // ريال عماني سنوي للمستحقين
  nonEligible: 5, // ريال عماني لغير المستحقين
};

export const consultationFees: ConsultationFee[] = [
  // أ. المراكز الصحية والمجمعات والمستشفيات المحلية
  { level: 'primary', clinicType: 'general', eligiblePrice: 0.200, nonEligiblePrice: 5 },
  { level: 'primary', clinicType: 'specialty', eligiblePrice: 0.200, nonEligiblePrice: 10 },
  { level: 'primary', clinicType: 'emergency', eligiblePrice: 0.200, nonEligiblePrice: 10 },
  
  // ب. مستشفيات الرعاية الصحية الثانوية
  { level: 'secondary', clinicType: 'general', eligiblePrice: 0.200, nonEligiblePrice: 10 },
  { level: 'secondary', clinicType: 'specialty', eligiblePrice: 0.200, nonEligiblePrice: 15 },
  { level: 'secondary', clinicType: 'emergency', eligiblePrice: 0.200, nonEligiblePrice: 20 },
  
  // ج. مستشفيات الرعاية الصحية الثالثية المرجعية
  { level: 'tertiary', clinicType: 'general', eligiblePrice: 0.200, nonEligiblePrice: 10 }, // عموماً لا يوجد عيادة عامة بالثالثية لكنها كمرجع
  { level: 'tertiary', clinicType: 'specialty', eligiblePrice: 0.200, nonEligiblePrice: 25 },
  { level: 'tertiary', clinicType: 'emergency', eligiblePrice: 0.200, nonEligiblePrice: 30 },
];

export interface AdmissionStayRate {
  wardAr: string;
  wardEn: string;
  tertiaryEligible: number;
  tertiaryNonEligible: number;
  secondaryEligible: number;
  secondaryNonEligible: number;
  primaryEligible: number;
  primaryNonEligible: number;
}

export const admissionStayRates: AdmissionStayRate[] = [
  {
    wardAr: 'الجناح العام (ترقيد عادي)',
    wardEn: 'General Ward Stay',
    tertiaryEligible: 0,
    tertiaryNonEligible: 30,
    secondaryEligible: 0,
    secondaryNonEligible: 20,
    primaryEligible: 0,
    primaryNonEligible: 10
  },
  {
    wardAr: 'غرفة خاصة بالجناح العام',
    wardEn: 'Private Room in General Ward',
    tertiaryEligible: 20,
    tertiaryNonEligible: 70,
    secondaryEligible: 15,
    secondaryNonEligible: 70,
    primaryEligible: 10,
    primaryNonEligible: 20
  },
  {
    wardAr: 'الجناح الفضي / جناح التمريض الخاص',
    wardEn: 'Silver Ward / Private Nursing',
    tertiaryEligible: 30,
    tertiaryNonEligible: 100,
    secondaryEligible: 15,
    secondaryNonEligible: 75,
    primaryEligible: 0, // لا يتوفر بالرعاية الأولية
    primaryNonEligible: 0
  },
  {
    wardAr: 'الجناح الذهبي / جناح كبار الشخصيات',
    wardEn: 'VIP / Gold Ward Stay',
    tertiaryEligible: 35, // مستحق
    tertiaryNonEligible: 150, // غير مستحق (تقديرية مبنية على الملحق)
    secondaryEligible: 0,
    secondaryNonEligible: 0,
    primaryEligible: 0,
    primaryNonEligible: 0
  },
  {
    wardAr: 'العناية المركزة للكبار والأطفال (ICU / PICU)',
    wardEn: 'Critical Care Unit (ICU / PICU)',
    tertiaryEligible: 0,
    tertiaryNonEligible: 80,
    secondaryEligible: 0,
    secondaryNonEligible: 70,
    primaryEligible: 0,
    primaryNonEligible: 35
  },
  {
    wardAr: 'العناية المركزة لحديثي الولادة الخدج (SCBU)',
    wardEn: 'Special Care Baby Unit (SCBU)',
    tertiaryEligible: 0,
    tertiaryNonEligible: 80, // اعتمادية عالية
    secondaryEligible: 0,
    secondaryNonEligible: 70,
    primaryEligible: 0,
    primaryNonEligible: 40
  },
  {
    wardAr: 'وحدة العناية القلبية (CCU)',
    wardEn: 'Cardiac Care Unit (CCU)',
    tertiaryEligible: 0,
    tertiaryNonEligible: 60,
    secondaryEligible: 0,
    secondaryNonEligible: 50,
    primaryEligible: 0,
    primaryNonEligible: 0
  },
  {
    wardAr: 'وحدة الحروق (Burn Unit)',
    wardEn: 'Burn Unit Stay',
    tertiaryEligible: 0,
    tertiaryNonEligible: 60,
    secondaryEligible: 0,
    secondaryNonEligible: 50,
    primaryEligible: 0,
    primaryNonEligible: 0
  }
];

export interface AdmissionDownpayment {
  wardTypeAr: string;
  wardTypeEn: string;
  tertiaryEligible: number;
  tertiaryNonEligible: number;
  secondaryEligible: number;
  secondaryNonEligible: number;
  primaryEligible: number;
  primaryNonEligible: number;
}

export const admissionDownpayments: AdmissionDownpayment[] = [
  {
    wardTypeAr: 'السرير العادي بالجناح العام',
    wardTypeEn: 'General Ward Regular Bed',
    tertiaryEligible: 0,
    tertiaryNonEligible: 80,
    secondaryEligible: 0,
    secondaryNonEligible: 80,
    primaryEligible: 0,
    primaryNonEligible: 80
  },
  {
    wardTypeAr: 'غرفة خاصة',
    wardTypeEn: 'Private Room',
    tertiaryEligible: 100,
    tertiaryNonEligible: 200,
    secondaryEligible: 100,
    secondaryNonEligible: 200,
    primaryEligible: 50,
    primaryNonEligible: 100
  },
  {
    wardTypeAr: 'جناح فضي / خاص',
    wardTypeEn: 'Silver / Private Wing',
    tertiaryEligible: 100,
    tertiaryNonEligible: 200,
    secondaryEligible: 100,
    secondaryNonEligible: 200,
    primaryEligible: 0,
    primaryNonEligible: 0
  },
  {
    wardTypeAr: 'جناح كبار الشخصيات / ذهبي',
    wardTypeEn: 'VIP / Gold Wing',
    tertiaryEligible: 175,
    tertiaryNonEligible: 300, // تقديري بناء على الجناح
    secondaryEligible: 175,
    secondaryNonEligible: 300,
    primaryEligible: 0,
    primaryNonEligible: 0
  }
];

export interface AdditionalServiceFee {
  nameAr: string;
  nameEn: string;
  eligible: number;
  nonEligible: number;
  detailsAr: string;
  detailsEn: string;
}

export const additionalServiceFees: AdditionalServiceFee[] = [
  {
    nameAr: 'استخدام سيارة إسعاف (مسافة أقل من 200 كم)',
    nameEn: 'Ambulance usage (Distance < 200 km)',
    eligible: 0,
    nonEligible: 50,
    detailsAr: 'دون تغطية طبية إضافية',
    detailsEn: 'Without custom medical crew support'
  },
  {
    nameAr: 'استخدام سيارة إسعاف (مسافة كبرى من 200 كم)',
    nameEn: 'Ambulance usage (Distance > 200 km)',
    eligible: 0,
    nonEligible: 100,
    detailsAr: 'دون تغطية طبية إضافية',
    detailsEn: 'Without custom medical crew support'
  },
  {
    nameAr: 'استخدام سيارة إسعاف مع تغطية طبية (أقل من 200 كم)',
    nameEn: 'Ambulance with Medical Escort (< 200 km)',
    eligible: 0,
    nonEligible: 100,
    detailsAr: 'تتضمن طاقم طبي مرافق',
    detailsEn: 'Includes accompanying medical crew escort'
  },
  {
    nameAr: 'استخدام سيارة إسعاف مع تغطية طبية (أكثر من 200 كم)',
    nameEn: 'Ambulance with Medical Escort (> 200 km)',
    eligible: 0,
    nonEligible: 200,
    detailsAr: 'تتضمن طاقم طبي مرافق لمسافات طويلة',
    detailsEn: 'Includes accompanying medical crew escort for long distance'
  },
  {
    nameAr: 'تقرير طبي بناء على طلب المريض',
    nameEn: 'Medical Report by patient request',
    eligible: 3,
    nonEligible: 15,
    detailsAr: 'للتقارير الورقية العادية للعمانيين والمقيمين',
    detailsEn: 'For standard paper reports requested manually'
  },
  {
    nameAr: 'توفير قرص مدمج (CD) لنتائج الفحوصات الطبية',
    nameEn: 'CD for Medical Test Results',
    eligible: 0,
    nonEligible: 5,
    detailsAr: 'سعر ثابت لكل قرص مدمج لنتائج الأشعة أو الفحوصات',
    detailsEn: 'Flat fee per duplicate CD scan storage results'
  },
  {
    nameAr: 'حفظ جثة (باليوم)',
    nameEn: 'Body Preservation in Mortuary (daily)',
    eligible: 0,
    nonEligible: 10,
    detailsAr: '10 ر.ع لليوم من اليوم السادس للثاني، و20 ر.ع من اليوم الحادي عشر فصاعداً',
    detailsEn: '10 OMR daily from day 6 to 10; 20 OMR from day 11 onwards'
  },
  {
    nameAr: 'تحنيط الجثة',
    nameEn: 'Body Embalming',
    eligible: 0,
    nonEligible: 120,
    detailsAr: 'رسوم ثابتة شاملة المستلزمات',
    detailsEn: 'Flat rate, all consumables included'
  }
];
