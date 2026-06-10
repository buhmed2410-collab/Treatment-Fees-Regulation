/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ExemptionCategory {
  id: string;
  titleAr: string;
  titleEn: string;
  articleAr: string;
  articleEn: string;
  levelAr: string;
  levelEn: string;
  levelType: 'full' | 'partial' | 'special';
  lawTextAr: string;
  lawTextEn: string;
  coveredServicesAr: string[];
  coveredServicesEn: string[];
}

export const exemptionCategories: ExemptionCategory[] = [
  {
    id: 'social_security',
    titleAr: 'مستفيدو الضمان الاجتماعي وأسرهم',
    titleEn: 'Social Security Beneficiaries & Families',
    articleAr: 'المادة (7) - بند (أ)',
    articleEn: 'Article 7 - Clause (A)',
    levelAr: 'إعفاء كامل (100%)',
    levelEn: 'Full Exemption (100%)',
    levelType: 'full',
    lawTextAr: 'يُعفى المواطنون المستفيدون من معاش الضمان الاجتماعي وأفراد أسرهم الذين يعولونهم من أداء كافة رسوم الخدمات العلاجية والتسجيل السنوي المنصوص عليها في هذه اللائحة بكافة مستويات الرعاية الصحية.',
    lawTextEn: 'Citizens receiving social security pensions and their dependent family members are fully exempt from paying all treatment, registration, and diagnostic service fees outlined in this regulation across all healthcare levels.',
    coveredServicesAr: [
      'رسوم التسجيل السنوي الفوري وإصدار البطاقات الطبيّة للرعاية الصحية.',
      'كافة الفحوصات المخبرية والتحاليل في المختبرات الحكومية والمؤسسات المعتمدة.',
      'جميع فحوصات الأشعة التشخيصية والسونار والرنين المغناطيسي لجميع المستويات.',
      'كافة العمليات الجراحية الكبرى والصغرى والإجراءات التشخيصية بوزارة الصحة.',
      'رسوم التنويم والإقامة بالأقسام العامة والأدوية المقررة بالوصفات الرسمية.'
    ],
    coveredServicesEn: [
      'Annual registration fees and immediate medical card issuance across all levels.',
      'All clinical pathology and laboratory diagnostic tests in government laboratories.',
      'All diagnostic radiology, ultrasound, CT scans, and MRI procedures.',
      'Major and minor surgical operations, biopsies, and professional diagnostic procedures.',
      'Inpatient admission stay fees in general wards and prescribed medications.'
    ]
  },
  {
    id: 'acute_emergency',
    titleAr: 'حالات الطوارئ الحادة والإنقاذية للجميع',
    titleEn: 'Acute Emergency & Life-Saving Cases',
    articleAr: 'المادة (8) - بند (أ)',
    articleEn: 'Article 8 - Clause (A)',
    levelAr: 'إعفاء كلي في المرحلة الحرجة',
    levelEn: 'Critical Phase Full Exemption',
    levelType: 'full',
    lawTextAr: 'تلتزم المؤسسات الصحية بتقديم الخدمات العلاجية الطارئة لإنقاذ الحياة للجميع دون تفرقة أو إلزام بالدفع مقدماً، مع تأمين استمرارية العلاج المعفي طيلة فترة تهديد الحياة أو حتى استقرار الحالة وفق الضوابط.',
    lawTextEn: 'Healthcare facilities must provide emergency, life-saving treatment for all individuals without advance payment requirements. Exemption applies continuously throughout the critical life-threatening phase or until clinical stabilization.',
    coveredServicesAr: [
      'خدمات الإسعاف الأولي، وسيارات الطوارئ، والاستجابة الفورية بالمستشفيات.',
      'خدمات الإنعاش الرئوي والقلبي والتدخلات الجراحية الإسعافية العاجلة.',
      'خدمات الإقامة بوحدات العناية المركزة (ICU) والعناية المركزة للأطفال ورعاية القلب خلال المرحلة الحرجة.',
      'التحاليل والفحوصات والأشعة الطارئة اللازمة لتشخيص الحالة المهددة للحياة.',
      'الأدوية وسوائل التدفق والمستلزمات الطبية الفورية لوقف النزيف أو التدهور السريع.'
    ],
    coveredServicesEn: [
      'First-aid ambulance services and immediate emergency hospital responses.',
      'Cardiopulmonary resuscitation (CPR) and emergency acute surgical interventions.',
      'ICU, PICU, and coronary care stays during the life-threatening critical phase.',
      'Urgent stat lab tests and emergency imaging required for acute triage.',
      'Therapeutic fluids, immediate medical supplies, and fast-acting resuscitation drugs.'
    ]
  },
  {
    id: 'organ_donors',
    titleAr: 'المتبرعون بالأعضاء والأنسجة البشرية',
    titleEn: 'Human Organ & Tissue Donors',
    articleAr: 'المادة (7) - بند (ج)',
    articleEn: 'Article 7 - Clause (C)',
    levelAr: 'إعفاء كامل وتكريم معتمد (100%)',
    levelEn: 'Full Exemption & Recognition (100%)',
    levelType: 'full',
    lawTextAr: 'تقديراً لموقفهم النبيل وإسهامهم في إنقاذ الحياة، يُعفى المتبرعون بالأعضاء (مثل الكلى والكبد) أو الخلايا الجذعية من دفع أي رسوم للفحوصات والعمليات والمراجعات ذات الصلة طوال حياتهم.',
    lawTextEn: 'In appreciation of their noble life-saving act, organ donors (such as kidney and liver) and stem cell donors are permanently exempt from all diagnostic workups, surgical procedures, and follow-ups related to their donation.',
    coveredServicesAr: [
      'الفحوصات الطبية والمخبرية والتوافقية الكاملة قبل عملية التبرع.',
      'العمليات الجراحية لاستئصال العضو المتبرع به وزراعته للمريض.',
      'كافة الفحوصات والتحاليل الدورية اللاحقة لمراقبة وظائف الكلى أو الكبد للعضو المتبقي.',
      'علاجات الأدوية المثبطة للمناعة والعلاجات الداعمة التابعة للملف الطبي.',
      'الزيارات الاستشارية المتخصصة في عيادات الزراعة والمتابعة الدورية الشاملة.'
    ],
    coveredServicesEn: [
      'Pre-donation workups, comprehensive compatibility screenings, and lab profiles.',
      'Surgical harvesting and transplantation procedures at MOH centers.',
      'Post-donation lifetime follow-up tests monitoring organ function.',
      'Immunosuppressive drug therapies and supporting post-transplant treatments.',
      'Specialized transplant clinic consultations and routine health monitoring.'
    ]
  },
  {
    id: 'maternity_child',
    titleAr: 'رعاية الأمومة والطفولة وحصانة التحصين',
    titleEn: 'Maternity, Child Care & National Immunization',
    articleAr: 'المادة (8) - بند (ب)',
    articleEn: 'Article 8 - Clause (B)',
    levelAr: 'إعفاء شامل للمواطنين لضمان الصحة',
    levelEn: 'Complete Exemption for Citizens',
    levelType: 'full',
    lawTextAr: 'لأجل بناء مجتمع صحي واعد، تُعفى خدمات رعاية الحوامل قبل وبعد الولادة والتحصينات المحددة ضمن البرنامج الوطني العماني للتحصين الموسّع للأطفال من أي رسوم مقررة أو طوابع خدمية للحصانة.',
    lawTextEn: 'To foster a healthy society, all prenatal and postnatal obstetric care, coupled with essential scheduled vaccinations under the National Expanded Program on Immunization (EPI) for children, are fully exempt for citizens.',
    coveredServicesAr: [
      'زيارات متابعة الحمل الدورية الشاملة في مراكز الرعاية الصحية الأولية والثانوية.',
      'جدول التحصينات الأساسية واللقاحات الوطنية للأطفال منذ الولادة وحتى سن المدرسة.',
      'تحاليل السكر الشامل وفحوصات الدم والمناعة الروتينية لسلامة الأم الحامل.',
      'أشعة السونار الروتينية (الموجات فوق الصوتية) للاطمئنان على نبض ونمو الجنين.',
      'برامج التثقيف الغذائي، الحديد المخبري، وحبوب الوقاية والوقاية من التشوه الجنيني.'
    ],
    coveredServicesEn: [
      'Routine prenatal pregnancy checkups at primary and secondary healthcare centers.',
      'Standard vaccines and national immunizations for children from birth to school-age.',
      'Routine screening tests, complete blood counts, and immune statuses for pregnant women.',
      'Standard obstetric ultrasound scans tracking developmental milestones and fetal health.',
      'Nutritional counseling, iron supplementation profiles, and folic acid distribution.'
    ]
  },
  {
    id: 'premature_infants',
    titleAr: 'الأطفال الخدج وحديثو الولادة',
    titleEn: 'Premature Infants & Neonatal Care',
    articleAr: 'المادة (9) - بند (أ)',
    articleEn: 'Article 9 - Clause (A)',
    levelAr: 'إعفاء شامل للخدمات الحرجة والحضانات',
    levelEn: 'Full Neonatal Ward & Incubator Exemption',
    levelType: 'full',
    lawTextAr: 'يُعفى الأطفال الخدج وحديثو الولادة (المواطنون) الذين يحتاجون إلى رعاية فائقة فورية أو الذين يولدون بوزن منخفض جداً من رسوم الحاضنات وخدمات العناية المركزة لحديثي الولادة.',
    lawTextEn: 'Premature and newborn infants (citizens) requiring immediate intensive therapies or born with critically low birth weight are exempt from all incubator and neonatal intensive care (NICU) ward stay fees.',
    coveredServicesAr: [
      'إقامة كاملة خاضعة للإعفاء داخل الحاضنات الطبية المعقمة لتنظيم الحرارة.',
      'أجهزة التنفس الاصطناعي والدعم الرئوي للأطفال والغازات الحيوية الشريانية.',
      'التغذية الوريدية الخاصة بالخدج والمكملات الغذائية الدقيقة.',
      'الفحوصات المخبرية للكشف عن الصفار، وتحاليل الدم الروتينية الشاملة.',
      'فحوصات مسح السمع والعيون الروتينية للأطفال الخدج لضمان نموهم السليم.'
    ],
    coveredServicesEn: [
      'Fully-covered incubator stays optimizing thermal regulation and sterile environment.',
      'Mechanical ventilation support, pulmonary surfactants, and arterial blood gases (ABGs).',
      'Total parenteral nutrition (TPN) formulated for preemies and micro-nutrients.',
      'Diagnostics monitoring neonatal jaundice, standard serum bilirubin, and blood profiles.',
      'Audiology screening and neonatal retinopathy of prematurity (ROP) eye exams.'
    ]
  },
  {
    id: 'chronic_kidney',
    titleAr: 'غسيل الكلى والأمراض المزمنة والمعدية',
    titleEn: 'Renal Dialysis, Epidemics & Public Health',
    articleAr: 'المادة (7) - بند (ب) والمادة (9)',
    articleEn: 'Articles 7(B) & 9',
    levelAr: 'إعفاء تام للعلاجات الحرجة وحماية المجتمع',
    levelEn: 'Full Coverage for Critical Treatments & Safety',
    levelType: 'full',
    lawTextAr: 'يُعفى مرضى الفشل الكلوي العمانيون من كافة تكاليف جلسات الديلزة الكلوي (الغسيل الدموي والبريتوني)، كما تُعفى الفحوصات والعلاجات الخاصة بالأمراض المعدية الخاضعة للرصد الوبائي لسلامة المجتمع العماني.',
    lawTextEn: 'Omani renal failure patients are fully exempt from all dialysis session charges (hemo and peritoneal). Additionally, diagnosing and managing national priority communicable diseases are fully exempt to protect public health.',
    coveredServicesAr: [
      'جلسات غسيل الكلى الدورية الشاملة بكافة المراكز والوحدات الحكومية مائة بالمائة.',
      'المحاليل الطبية، الفلاتر المتخصصة، وخزات الوصول الوعائي وجراحات تحضير الغسيل.',
      'الفحوصات والأشعة والمستلزمات الطبية المباشرة التابعة لمرضى الفشل الكلوي والمزمن المتعدد.',
      'فحوصات التقصي الوبائي والـ PCR وعينات العزل للأمراض شديدة العدوى (مثل السل وكورونا والتهاب الكبد).',
      'التحصينات والطعوم الوقائية المقررة ضد الأوبئة للأشخاص المخالطين أو المعرضين للخطر.'
    ],
    coveredServicesEn: [
      'Comprehensive scheduled hemodialysis and peritoneal dialysis sessions at MOH units.',
      'Medical dialysate solutions, highly specialized dialyzer filters, and av-fistula surgeries.',
      'Routine diagnostic labs, chem profiles, and clinical checkups for chronic renal patients.',
      'Epidemiological surveillance tests, PCRs, and respiratory panels for high-risk contagions.',
      'Mandatory prophylactic vaccinations and protective serums for exposed individuals.'
    ]
  }
];
