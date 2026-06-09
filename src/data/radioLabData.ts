/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import { MedicalItem } from '../types';

// === الإجراءات الطبية الأخرى (Other Medical Procedures - Medicine, ObGyn, ENT, Ophthalmology, Nursing, Rehab, Cardiology, GI) ===
export const medicalProceduresData: MedicalItem[] = [
  // طب باطني وطوارئ وجهاز هضمي وقلب (Internal Medicine, ER, Cardiology, GI)
  { id: 'pr_m_1', nameAr: 'بزل قطني تشخيصي للحبل الشوكي', nameEn: 'Lumbar Puncture (Diagnostic)', price: 50, specialty: 'الطب الباطني والطوارئ' },
  { id: 'pr_m_2', nameAr: 'خزعة عصب طرفي إبرية', nameEn: 'Peripheral Nerve Biopsy', price: 200, specialty: 'الطب الباطني والطوارئ' },
  { id: 'pr_m_3', nameAr: 'تخطيط رسم المخ الكهربائي (EEG) العادي', nameEn: 'Electroencephalography (EEG) - Standard', price: 60, specialty: 'الطب الباطني والطوارئ' },
  { id: 'pr_m_3_2', nameAr: 'تخطيط رسم المخ الكهربائي المطول أو أثناء النوم (Sleep EEG)', nameEn: 'Prolonged or Sleep Electroencephalography', price: 100, specialty: 'الطب الباطني والطوارئ' },
  { id: 'pr_m_4', nameAr: 'اختبار دراسات التوصيل العصبي (NCS)', nameEn: 'Nerve Conduction Studies (NCS)', price: 60, specialty: 'الطب الباطني والطوارئ' },
  { id: 'pr_m_4_2', nameAr: 'تخطيط كهربائية العضلات بالإبر (EMG)', nameEn: 'Electromyography (EMG)', price: 65, specialty: 'الطب الباطني والطوارئ' },
  { id: 'pr_m_5', nameAr: 'تخطيط كهربائية القلب (ECG)', nameEn: 'Electrocardiography (ECG)', price: 10, specialty: 'الطب الباطني والطوارئ' },
  { id: 'pr_m_6', nameAr: 'مراقبة ضغط الدم لـ 24 ساعة تخصصي رقمي', nameEn: '24-hour Ambulatory BP Monitoring', price: 60, specialty: 'الطب الباطني والطوارئ' },
  { id: 'pr_m_7', nameAr: 'مراقبة معدل ضربات القلب جهاز هولتر لـ 24 ساعة', nameEn: '24-hour Holter Monitoring', price: 60, specialty: 'الطب الباطني والطوارئ' },
  { id: 'pr_m_7_2', nameAr: 'مراقبة قلب هولتر مطول لمدة 48 إلى 72 ساعة', nameEn: 'Extended Holter Monitoring (48-72 hrs)', price: 90, specialty: 'الطب الباطني والطوارئ' },
  { id: 'pr_m_7_3', nameAr: 'تخطيط القلب بالمجهود والركض (TMT / Stress Test)', nameEn: 'Cardiac Stress Exercise Test (TMT)', price: 30, specialty: 'الطب الباطني والطوارئ' },
  { id: 'pr_m_7_4', nameAr: 'أشعة موجات فوق صوتية للقلب (Echocardiography / ECHO)', nameEn: 'Echocardiography (ECHO) - Adult/Pediatric', price: 40, specialty: 'الطب الباطني والطوارئ' },
  { id: 'pr_m_8', nameAr: 'منظار القصبة الهوائية وغسل الشعب الرئوية', nameEn: 'Bronchoscopy and Bronchial Washing', price: 100, specialty: 'الطب الباطني والطوارئ' },
  { id: 'pr_m_8_2', nameAr: 'فحص وظائف الرئة وقياس التنفس وحجم الهواء (Spirometry / PFT)', nameEn: 'Spirometry / Pulmonary Function Test (PFT)', price: 15, specialty: 'الطب الباطني والطوارئ' },
  { id: 'pr_m_9', nameAr: 'منظار المعدة والمرئ والاثني عشر التشخيصي (OGD)', nameEn: 'Diagnostic Gastroscopy / Upper GI Endoscopy', price: 80, specialty: 'الطب الباطني والطوارئ' },
  { id: 'pr_m_9_2', nameAr: 'منظار المعدة العلاجي (مثل حقن أو ربط دوالي المرئ)', nameEn: 'Therapeutic Gastroscopy (VVariceal Ligation/Injection)', price: 150, specialty: 'الطب الباطني والطوارئ' },
  { id: 'pr_m_10', nameAr: 'منظار القولون التشخيصي كاملاً', nameEn: 'Diagnostic Colonoscopy (Total)', price: 130, specialty: 'الطب الباطني والطوارئ' },
  { id: 'pr_m_10_2', nameAr: 'منظار القولون مع أخذ خزعة من الجدار أو الأورام', nameEn: 'Colonoscopy with Biopsy', price: 140, specialty: 'الطب الباطني والطوارئ' },
  { id: 'pr_m_10_3', nameAr: 'منظار القنوات المرارية والبنكرياسية الراجع الاسترجاعي (ERCP)', nameEn: 'Endoscopic Retrograde Cholangiopancreatography (ERCP)', price: 400, specialty: 'الطب الباطني والطوارئ' },
  { id: 'pr_m_11', nameAr: 'البزل الداخلي للبطن وسحب السوائل الصفاقية استسقاء', nameEn: 'Abdominal Paracentesis (Therapeutic/Diagnostic)', price: 50, specialty: 'الطب الباطني والطوارئ' },
  { id: 'pr_m_11_2', nameAr: 'بزل تجويف الصدر وسحب السوائل الرئوية (Thoracentesis)', nameEn: 'Thoracentesis / Pleural Tap (Fluid Aspiration)', price: 50, specialty: 'الطب الباطني والطوارئ' },
  { id: 'pr_m_12', nameAr: 'جلسة غسيل دموي كلوي لمرضى الفشل الكلوي (هيمودياليسا)', nameEn: 'Haemodialysis Session', price: 95, specialty: 'الطب الباطني والطوارئ' },
  { id: 'pr_m_13', nameAr: 'غسيل المعدة الإسعافي لحالات التسمم في الطوارئ', nameEn: 'Gastric Lavage (Emergency)', price: 15, specialty: 'الطب الباطني والطوارئ' },

  // النساء والولادة (Obstetrics & Gynecology)
  { id: 'pr_ob_1', nameAr: 'عملية ولادة طبيعية بالمستشفى (مولود واحد)', nameEn: 'Spontaneous Vaginal Delivery – Single', price: 400, specialty: 'النساء والولادة' },
  { id: 'pr_ob_1_2', nameAr: 'عملية ولادة طبيعية بالمستشفى (حمل توأمي أو متعدد)', nameEn: 'Spontaneous Vaginal Delivery – Twin or Multiples', price: 500, specialty: 'النساء والولادة' },
  { id: 'pr_ob_1_3', nameAr: 'الولادة الطبيعية بمساعدة الطبيب (المقعدية أو ملقط الجنين أو جهاز الشفط)', nameEn: 'Assisted Vaginal Delivery (Breech, Forceps, or Vacuum)', price: 450, specialty: 'النساء والولادة' },
  { id: 'pr_ob_1_4', nameAr: 'الولادة الطبيعية مع شق المهبل الجراحي والإصلاح العجاني التجميلي', nameEn: 'Vaginal Delivery with Episiotomy and Perineal Repair', price: 410, specialty: 'النساء والولادة' },
  { id: 'pr_ob_2', nameAr: 'تصوير سونار السونار المولد الجنيني والنساء', nameEn: 'Gynecological Ultrasound Scan', price: 35, specialty: 'النساء والولادة' },
  { id: 'pr_ob_3', nameAr: 'تصوير سونار متابعة الحمل (مستوى تشوه الجنين التفصيلي)', nameEn: 'Antenatal Scan – Anomaly Scan', price: 100, specialty: 'النساء والولادة' },
  { id: 'pr_ob_3_2', nameAr: 'تصوير سونار رباعي الأبعاد لمتابعة الجنين (4D / 3D Obstetrical Ultrasound)', nameEn: '4D / 3D Obstetrical Ultrasound Scan', price: 50, specialty: 'النساء والولادة' },
  { id: 'pr_ob_4', nameAr: 'تخطيط نبض الجنين غير الإجهادي (NST)', nameEn: 'Fetal Non-stress Test (NST)', price: 25, specialty: 'النساء والولادة' },
  { id: 'pr_ob_4_2', nameAr: 'فحص ومراقبة دقات السيروتونين ونبض الجنين المستمر أثناء الولادة (CTG)', nameEn: 'Cardiotocography Monitoring (CTG)', price: 15, specialty: 'النساء والولادة' },
  { id: 'pr_ob_4_3', nameAr: 'فحص جدار وعنق الرحم والمهبل بالمنظار للتأكد من السرطانات (Colposcopy)', nameEn: 'Colposcopy Scan', price: 40, specialty: 'النساء والولادة' },
  { id: 'pr_ob_5', nameAr: 'العملية القيصرية بالقطعة السفلية - لأول مرة', nameEn: 'Lower Segment Caesarean Section (LSCS) – Primary', price: 450, specialty: 'النساء والولادة' },
  { id: 'pr_ob_5_2', nameAr: 'العملية القيصرية بالقطعة السفلية - متكررة والمصاحبة بالالتصاقات المعقدة', nameEn: 'Lower Segment Caesarean Section (LSCS) – Repeat', price: 500, specialty: 'النساء والولادة' },
  { id: 'pr_ob_5_3', nameAr: 'العملية القيصرية بالقطعة السفلية - للحمل التوأمي أو المتعدد', nameEn: 'Lower Segment Caesarean Section (LSCS) – Twin/Multiple Pregnancy', price: 550, specialty: 'النساء والولادة' },
  { id: 'pr_ob_5_4', nameAr: 'العملية القيصرية المصاحبة لاستئصال الرحم المفتوح السريع', nameEn: 'Caesarean Section with Gynecological Hysterectomy', price: 650, specialty: 'النساء والولادة' },
  { id: 'pr_ob_6', nameAr: 'عملية استئصال الرحم الكامل عن طريق البطن المفتوح', nameEn: 'Total Abdominal Hysterectomy', price: 450, specialty: 'النساء والولادة' },
  { id: 'pr_ob_6_2', nameAr: 'عملية استئصال الرحم عن طريق المهبل', nameEn: 'Vaginal Hysterectomy', price: 500, specialty: 'النساء والولادة' },
  { id: 'pr_ob_7', nameAr: 'مسحة عنق الرحم التشخيصية الطبية الوقائية (Pap Smear)', nameEn: 'Diagnostic Cervical Smear / Pap Smear', price: 15, specialty: 'النساء والولادة' },
  { id: 'pr_ob_8', nameAr: 'تركيب لولب مانع للحمل عادي داخل الرحم (IUD)', nameEn: 'IUCD Insertion (Intrauterine Device)', price: 50, specialty: 'النساء والولادة' },
  { id: 'pr_ob_8_2', nameAr: 'تركيب لولب هرموني مانع للحمل (Mirena Ius)', nameEn: 'Hormonal Intrauterine System (IUS) Insertion', price: 90, specialty: 'النساء والولادة' },
  { id: 'pr_ob_9', nameAr: 'إزالة وعزل اللولب العادي أو الهرموني المانع للحمل', nameEn: 'IUCD / IUS Removal', price: 30, specialty: 'النساء والولادة' },

  // الأنف والأذن والحنجرة (ENT)
  { id: 'pr_ent_1', nameAr: 'فحص فحص السمع بالغربال والانبعاث الصوتي لحديثي الولادة', nameEn: 'Newborn Hearing Screening (OAE)', price: 25, specialty: 'الأنف والأذن والحنجرة' },
  { id: 'pr_ent_2', nameAr: 'قياس السمع المخطط بالنغمة النقية السمعية ودرجات النطق (PTA)', nameEn: 'Pure Tone Audiometry (PTA) with Speech Audiometry', price: 20, specialty: 'الأنف والأذن والحنجرة' },
  { id: 'pr_ent_2_2', nameAr: 'فحص وقياس مقاومة وعضلات غشاء الأذن (Tympanometry)', nameEn: 'Tympanometry / Impedance Audiometry', price: 15, specialty: 'الأنف والأذن والحنجرة' },
  { id: 'pr_ent_2_3', nameAr: 'اختبار الاستجابة الدماغية السمعية التخطيطي (ABR)', nameEn: 'Auditory Brainstem Response (ABR) Test', price: 40, specialty: 'الأنف والأذن والحنجرة' },
  { id: 'pr_ent_3', nameAr: 'استئصال اللوزتين الجراحي تخصصي', nameEn: 'Tonsillectomy', price: 150, specialty: 'الأنف والأذن والحنجرة' },
  { id: 'pr_ent_4', nameAr: 'استئصال اللحمية خلف الأنف للأطفال', nameEn: 'Adenoidectomy', price: 120, specialty: 'الأنف والأذن والحنجرة' },
  { id: 'pr_ent_5', nameAr: 'منظار أنفي وحنجري تنظيري مرن تشخيصي بالعيادة', nameEn: 'Diagnostic Nasal/Laryngeal Endoscopy', price: 25, specialty: 'الأنف والأذن والحنجرة' },
  { id: 'pr_ent_6', nameAr: 'عملية تعديل انحراف الحاجز الأنفي التجميلي والوظيفي', nameEn: 'Septoplasty (Nasal Septum Repair)', price: 250, specialty: 'الأنف والأذن والحنجرة' },

  // العيون (Ophthalmology)
  { id: 'pr_oph_1', nameAr: 'قياس ضغط العين بجهاز الأبلانيشن والساحة البصرية الطبية السطحية', nameEn: 'Applanation Tonometry', price: 10, specialty: 'العيون' },
  { id: 'pr_oph_1_2', nameAr: 'تصوير مقطعي وترابط بصري لشبكية وعصب العين (OCT)', nameEn: 'Optical Coherence Tomography (OCT)', price: 30, specialty: 'العيون' },
  { id: 'pr_oph_1_3', nameAr: 'فحص وقياس درجات حقول مجالات الإبصار والساحة البصرية (Humphrey Visual Field)', nameEn: 'Visual Field Test (Humphrey)', price: 20, specialty: 'العيون' },
  { id: 'pr_oph_2', nameAr: 'عملية إزالة المياة البيضاء وزراعة عدسة مجهرية بالفاكو (Phaco)', nameEn: 'Phacoemulsification with Intraocular Lens (IOL) Implant', price: 450, specialty: 'العيون' },
  { id: 'pr_oph_3', nameAr: 'إزالة الماء الأبيض جراحياً فوق الصوتية بطريق شق صغير مع عدسة متكاملة', nameEn: 'Small Incision Cataract Surgery (SICS) + PC IOL', price: 450, specialty: 'العيون' },
  { id: 'pr_oph_4', nameAr: 'تخطيط وعلاج الشبكية بالليزر أرغون للسكري (جلسة واحدة)', nameEn: 'Argon Laser Therapy – PRP Session', price: 200, specialty: 'العيون' },
  { id: 'pr_oph_4_2', nameAr: 'جلسة علاج بالليزر من نوع ياج لغشاء أو زاوية العين (YAG Laser)', nameEn: 'YAG Laser Capsulotomy / Iridotomy Session', price: 80, specialty: 'العيون' },
  { id: 'pr_oph_5', nameAr: 'إرجاع وخياطة مجهرية جراحية لقطع القرنية والصلبة وشق العين الطوارئ', nameEn: 'Corneal and Scleral Tear Microsurgical Repair', price: 450, specialty: 'العيون' },

  // التمريض والخدمات اليومية (Nursing & Daily Care)
  { id: 'pr_nur_1', nameAr: 'تغيير وتضميد جروح بسيط بالعيادة', nameEn: 'Wound Dressing – Simple', price: 3, specialty: 'التمريض والخدمات اليومية' },
  { id: 'pr_nur_1_2', nameAr: 'تغيير وتضميد جروح معقدة أو حروق واسعة النطاق الموضعي بالعيادة', nameEn: 'Major or Complex Wound/Burn Dressing', price: 10, specialty: 'التمريض والخدمات اليومية' },
  { id: 'pr_nur_2', nameAr: 'فحص فحص البول الفوري الشريطي السريع (Dipstick)', nameEn: 'Urine Dipstick Quick Test', price: 1, specialty: 'التمريض والخدمات اليومية' },
  { id: 'pr_nur_3', nameAr: 'حقنة عضلية اختيارية بالمستوصف مع لوازم معقمة', nameEn: 'Intramuscular (IM) Injection', price: 2, specialty: 'التمريض والخدمات اليومية' },
  { id: 'pr_nur_4', nameAr: 'تركيب قسطرة وريدية (كانولا) وتوصيل السوائل الطبية والمحاليل', nameEn: 'Intravenous (IV) Cannulation', price: 3, specialty: 'التمريض والخدمات اليومية' },
  { id: 'pr_nur_5', nameAr: 'حقنة وريدية مباشرة أو بطيئة بالمحاليل الطبية المغذية والمباشرة', nameEn: 'Intravenous (IV) Injection', price: 3, specialty: 'التمريض والخدمات اليومية' },
  { id: 'pr_nur_6', nameAr: 'سحب دم مخبري من الوريد الرئيسي بإبر مغلقة', nameEn: 'Venous Blood Collection / Phlebotomy', price: 2, specialty: 'التمريض والخدمات اليومية' },
  { id: 'pr_nur_7', nameAr: 'فحص فحص السكر العشوائي بالدم المباشر وخز الإصبع (RBS)', nameEn: 'Random Blood Sugar (RBS) Test by Glucometer', price: 1, specialty: 'التمريض والخدمات اليومية' },
  { id: 'pr_nur_8', nameAr: 'غسيل للأذن وإزالة الشمع المتراكم للجانب الواحد بالعيادة', nameEn: 'Ear Syringing / Wax Removal (per ear)', price: 5, specialty: 'التمريض والخدمات اليومية' },
  { id: 'pr_nur_9', nameAr: 'تركيب قسطرة بولية معقمة عادية للمثانة', nameEn: 'Standard Urinary Catheterization', price: 10, specialty: 'التمريض والخدمات اليومية' },

  // التأهيل الطبي والعلاج الطبيعي (Rehab & Physical Therapy)
  { id: 'pr_rh_1', nameAr: 'جلسة تمارين حركية نشطة علاجية تخصصية بمفاصل الأطراف بالعيادة', nameEn: 'Active Exercises & Rehabilitation Session', price: 10, specialty: 'التأهيل والفيزيوتيرابي' },
  { id: 'pr_rh_2', nameAr: 'برنامج تقييم وتشخيص وعلاج طبي فيزيائي أولي شامل والقدرات الحركية', nameEn: 'Initial Physiotherapy Assessment, Diagnosis & Plan', price: 10, specialty: 'التأهيل والفيزيوتيرابي' },
  { id: 'pr_rh_3', nameAr: 'جلسة تدريب على مهارات السمع والكلام لأمراض النطق والعضلات واللسان', nameEn: 'Speech & Language Therapy Session', price: 10, specialty: 'التأهيل والفيزيوتيرابي' },
  { id: 'pr_rh_4', nameAr: 'جلسة علاج بالليزر منخفض الشدة أو الأشعة تحت الحمراء وتحفيز العظام', nameEn: 'Laser Therapy / Infrared Therapy Session', price: 10, specialty: 'التأهيل والفيزيوتيرابي' },
  { id: 'pr_rh_5', nameAr: 'جلسة مساج طبي يدوي وتحفيز للأنسجة اللينة و مفاصل الرقبة والظهر', nameEn: 'Soft Tissue Mobilisation & Manual Therapy (Massage)', price: 10, specialty: 'التأهيل والفيزيوتيرابي' },
  { id: 'pr_rh_6', nameAr: 'جلسة علاج تأهيل الرئة والجهاز التنفسي وتحفيز السعال وتدريب التنفس', nameEn: 'Pulmonary Rehab & Breathing Re-training Session', price: 10, specialty: 'التأهيل والفيزيوتيرابي' },
  { id: 'pr_rh_7', nameAr: 'جلسة علاج وظيفي وتأهيل النشاط الحياتي اليومي (Occupational Therapy)', nameEn: 'Occupational Therapy Session', price: 10, specialty: 'التأهيل والفيزيوتيرابي' },
  { id: 'pr_rh_8', nameAr: 'جلسة علاج طبيعي بالوسائل الكهربائية المسكنة للألم (TENS / Ultrasound)', nameEn: 'Electrotherapy (TENS / Therapeutic US) Session', price: 10, specialty: 'التأهيل والفيزيوتيرابي' }
];


// === الأشعة والتدخلات الإشعاعية (Radiology & Imaging - X-Ray, CT, MRI, Ultrasound, Mammography, Angiography, BMD) ===
export const radiologyData: MedicalItem[] = [
  // أشعة سينية عادية (X-Ray)
  { id: 'rad_xr_1', nameAr: 'تصوير أشعة سينية للبطن (Abdomen X-Ray)', nameEn: 'Abdomen X-Ray', price: 10, category: 'الأشعة السينية (X-Ray)' },
  { id: 'rad_xr_2', nameAr: 'تصوير أشعة سينية للصدر (Chest X-Ray) - واجهي وجانبي', nameEn: 'Chest X-Ray (PA & Lateral)', price: 10, category: 'الأشعة السينية (X-Ray)' },
  { id: 'rad_xr_3', nameAr: 'تصوير أشعة سينية للصدر والبطن معاً للحالات المستعجلة والوقائية', nameEn: 'Chest & Abdomen X-Ray Combined', price: 14, category: 'الأشعة السينية (X-Ray)' },
  { id: 'rad_xr_4', nameAr: 'تصوير أشعة سينية للجمجمة والوجه والجيوب الأنفية (Cranium X-ray)', nameEn: 'Cranium & Skull X-ray (Planes)', price: 10, category: 'الأشعة السينية (X-Ray)' },
  { id: 'rad_xr_5', nameAr: 'تصوير أشعة سينية للعوازل والمفاصل باليد أو حوض الفخذ أو الركبة أو القدم والساق', nameEn: 'Extremities X-Ray (Hand/Hip/Knee/Foot/Ankle)', price: 10, category: 'الأشعة السينية (X-Ray)' },
  { id: 'rad_xr_6', nameAr: 'تصوير أشعة العمود الفقري كامل أو فئات محددة (الرقبي أو الصدرى أو اللوحي اللمباري)', nameEn: 'Cervical / Lumbar Spine X-Ray', price: 12, category: 'الأشعة السينية (X-Ray)' },
  { id: 'rad_xr_7', nameAr: 'أشعة بانورامية كاملة تفصيلية للأسنان والفكين (OPG / Panoramic Dental)', nameEn: 'Panoramic Dental Radiography (OPG)', price: 15, category: 'الأشعة السينية (X-Ray)' },
  { id: 'rad_xr_8', nameAr: 'تصوير وقائي تشخيصي للثدي للسرطانات بالأشعة المقطوعة الماموجرام (Mammography)', nameEn: 'Mammography (Breast Screening X-ray)', price: 20, category: 'الأشعة السينية (X-Ray)' },
  { id: 'rad_xr_9', nameAr: 'اختبار وأشعة باريوم ملونة للمؤخر والمعدة والمريء والبلع لتشخيص الانسداد (Barium Meal)', nameEn: 'Barium Contrast Upper GI Swallowing & Meal Path', price: 35, category: 'الأشعة السينية (X-Ray)' },
  { id: 'rad_xr_10', nameAr: 'أشعة باريوم وحقنة شرجية ملونة للقولون والشرج (Barium Enema)', nameEn: 'Barium Enema Contrast Study', price: 40, category: 'الأشعة السينية (X-Ray)' },
  { id: 'rad_xr_11', nameAr: 'تصوير قنوات فالوب والرحم الملون بالصبغة للخصوبة والكشف عن انسداد الأنابيب (HSG)', nameEn: 'Hysterosalpingography (HSG) - Uterus Contrast Scan', price: 40, category: 'الأشعة السينية (X-Ray)' },
  { id: 'rad_xr_12', nameAr: 'أشعة المسالك البولية الملونة بالوريد لتصوير الكلى وجهاز البول (IVU / IVP)', nameEn: 'Intravenous Urography (IVU/IVP)', price: 40, category: 'الأشعة السينية (X-Ray)' },
  { id: 'rad_xr_13', nameAr: 'فحص وقياس كثافة العظام والوقاية من الهشاشة ديكسا (DEXA Scan)', nameEn: 'Dual-Energy X-Ray Absorptiometry (BMD DEXA Scan)', price: 25, category: 'الأشعة السينية (X-Ray)' },

  // موجات فوق صوتية (Ultrasound)
  { id: 'rad_us_1', nameAr: 'أشعة موجات فوق صوتية للبطن العلوي والسفلي كاملة والأحشاء', nameEn: 'Full Abdomen & Pelvis Ultrasound (US)', price: 25, category: 'الموجات فوق الصوتية (Ultrasound)' },
  { id: 'rad_us_2', nameAr: 'أشعة موجات فوق صوتية للجهاز البولي والبول والكليتين والمثانة والحوض (KUB)', nameEn: 'Kidneys, Ureters & Bladder (KUB) Ultrasound', price: 25, category: 'الموجات فوق الصوتية (Ultrasound)' },
  { id: 'rad_us_3', nameAr: 'أشعة موجات فوق صوتية لتشخيص الغدة الدرقية وبنية العنق والرقبة', nameEn: 'Thyroid & Neck Ultrasound', price: 25, category: 'الموجات فوق الصوتية (Ultrasound)' },
  { id: 'rad_us_4', nameAr: 'أشعة موجات فوق صوتية تشخيصية وقائية للثدي والتكتلات للجانبين', nameEn: 'Bilateral Breast Ultrasound', price: 25, category: 'الموجات فوق الصوتية (Ultrasound)' },
  { id: 'rad_us_5', nameAr: 'موجات دوبلر الملونة بالأصوات للشرايين السباتية المغذية للدماغ بالرأس', nameEn: 'Carotid Arteries Doppler Ultrasound', price: 40, category: 'الموجات فوق الصوتية (Ultrasound)' },
  { id: 'rad_us_6', nameAr: 'دوبلر شرياني أو وريدي للطرف الواحد للأطراف السفلية والجلطات بالساق', nameEn: 'Arterial / Venous Doppler US - Lower Limb (per limb)', price: 45, category: 'الموجات فوق الصوتية (Ultrasound)' },
  { id: 'rad_us_7', nameAr: 'تصوير موجات فوق صوتية للحوض وأمراض المبيض والرحم عبر المهبل (TVS)', nameEn: 'Transvaginal Pelvis Ultrasound (TVS)', price: 30, category: 'الموجات فوق الصوتية (Ultrasound)' },
  { id: 'rad_us_8', nameAr: 'أشعة موجات فوق صوتية لخصية كيس الصفن بالأوعية الدموية بالدوبلر الكثيف', nameEn: 'Scrotal & Testicular Doppler Ultrasound', price: 30, category: 'الموجات فوق الصوتية (Ultrasound)' },

  // أشعة مقطعية (CT Scan)
  { id: 'rad_ct_1', nameAr: 'أشعة مقطعية كمبيوترية كاملة للدماغ والرأس والنزيف (Head CT Scan)', nameEn: 'Brain / Head CT Scan (plain)', price: 100, category: 'الأشعة المقطعية (CT Scan)' },
  { id: 'rad_ct_1_2', nameAr: 'أشعة مقطعية للدماغ بالصبغة والملونات الشريانية', nameEn: 'Brain / Head CT Scan with Contrast', price: 130, category: 'الأشعة المقطعية (CT Scan)' },
  { id: 'rad_ct_2', nameAr: 'أشعة مقطعية للجيوب الأنفية والوجه لتسوية الانحراف والجيوب الجانبية', nameEn: 'Paranasal Sinuses (PNS) CT Scan', price: 100, category: 'الأشعة المقطعية (CT Scan)' },
  { id: 'rad_ct_3', nameAr: 'أشعة مقطعية للعنق ومجاري التنفس بالصدر مع أو بدون صبغة', nameEn: 'Neck / Chest CT Scan', price: 100, category: 'الأشعة المقطعية (CT Scan)' },
  { id: 'rad_ct_3_2', nameAr: 'أشعة مقطعية للصدر عالية الكثافة والدقة للرئة والممرات الهوائية (HRCT)', nameEn: 'High-Resolution Chest CT Scan (HRCT)', price: 120, category: 'الأشعة المقطعية (CT Scan)' },
  { id: 'rad_ct_4', nameAr: 'أشعة مقطعية للبطن والحوض متصل صبغة ملونة وبدون صبغة لكفاءة الكبد والأنسجة', nameEn: 'Abdomen & Pelvis CT Scan with Oral/IV Contrast', price: 150, specialty: 'الأشعة', category: 'الأشعة المقطعية (CT Scan)' },
  { id: 'rad_ct_5', nameAr: 'أشعة مقطعية للعمود الفقري الرقبي أو القطني العجزي المقطعي كمبيوترية', nameEn: 'Cervical / Thoracic / Lumbar Spine CT Scan', price: 100, category: 'الأشعة المقطعية (CT Scan)' },
  { id: 'rad_ct_6', nameAr: 'تصوير الشرايين التاجية للقلب بالأشعة المقطعية المتعددة ومقاييس التكلس (Coronary CTA)', nameEn: 'Coronary CT Angiography (Coronary CTA)', price: 400, category: 'الأشعة المقطعية (CT Scan)' },
  { id: 'rad_ct_7', nameAr: 'تصوير الشريان الرئوي بالأشعة المقطعية والصبغة لاستكشاف ورم الجلطة الرئوية (PE CTA)', nameEn: 'Pulmonary Embolism CT Angiography (PE CTA)', price: 200, category: 'الأشعة المقطعية (CT Scan)' },

  // رنين مغناطيسي (MRI)
  { id: 'rad_mri_1', nameAr: 'صورة رنين مغناطيسي للدماغ والرأس بأعلى دقة وفواصل الأوعية الدموية بدون صبغة', nameEn: 'Brain / Head MRI Scan (plain)', price: 120, category: 'الرنين المغناطيسي (MRI)' },
  { id: 'rad_mri_1_2', nameAr: 'رنين مغناطيسي للدماغ والرأس مع حقن ملونات الصبغة الطبية الجادولينيوم بالوريد', nameEn: 'Brain / Head MRI Scan with Gadolinium Contrast', price: 150, category: 'الرنين المغناطيسي (MRI)' },
  { id: 'rad_mri_2', nameAr: 'رنين مغناطيسي لكامل الركبة أو الكتف أو الكاحل أو المعصم والمفاصل العضلية الطرفية للغضاريف', nameEn: 'Joint / Musculoskeletal Joint MRI (Knee/Shoulder/Ankle)', price: 120, category: 'الرنين المغناطيسي (MRI)' },
  { id: 'rad_mri_3', nameAr: 'رنين مغناطيسي للعمود الفقري كامل المستويات أو منفصل (الرقبي / الصدري / القطني العجزي المنباري)', nameEn: 'Spinal Spine MRI (Cervical/Thoracic/Lumbar per area)', price: 120, category: 'الرنين المغناطيسي (MRI)' },
  { id: 'rad_mri_4', nameAr: 'رنين مغناطيسي مخصص للقنوات المرارية والبنكرياسية الشامل الكبدي المقارن (MRCP)', nameEn: 'MRCP – Magnetic Resonance Cholangiopancreatography', price: 120, category: 'الرنين المغناطيسي (MRI)' },
  { id: 'rad_mri_5', nameAr: 'رنين مغناطيسي للحوض الشامل أو البروستاتا للرجال والسرطان المتخصص', nameEn: 'Pelvis / Prostate MRI Scan', price: 120, category: 'الرنين المغناطيسي (MRI)' },
  { id: 'rad_mri_6', nameAr: 'رنين مغناطيسي للثديين بمستويات مختلفة ملون بالصبغة لتشخيص الأورام السرطانية', nameEn: 'Bilateral Breast Contrast MRI Scan', price: 150, category: 'الرنين المغناطيسي (MRI)' },

  // قسطرة وتصوير شرايين تدخلية وخزعات موجهة (Interventional Radiology & Angiography)
  { id: 'rad_ang_1', nameAr: 'تصوير الشريان الأبهر الصدري مجهري تداخلي ملون بالصبغة وقسطرة الأبهر', nameEn: 'Thoracic Aortic Angiogram (Catheter based)', price: 250, category: 'القسطرة والتدخلات الوعائية' },
  { id: 'rad_ang_2', nameAr: 'تصوير واختبار الأوعية الدموية والشرايين والجلطة بالأطراف السفلية بالقسطرة التداخلية', nameEn: 'Lower Limb Angiography Contrast Study', price: 180, category: 'القسطرة والتدخلات الوعائية' },
  { id: 'rad_ang_3', nameAr: 'خزعة غدة أو كتلة موجهة بالموجات الصوتية وإبرة السحب الرفيعة للغدة السباتية أو الثدي (FNA)', nameEn: 'Ultrasound Guided Fine Needle Aspiration (FNA) / Core Biopsy', price: 50, category: 'القسطرة والتدخلات الوعائية' },
  { id: 'rad_ang_4', nameAr: 'خزعة كبد أو كلى موجهة أو تصريف خراج بالصدر/البطن تحت الأشعة فوق الصوتية أو المقطعية', nameEn: 'CT/US Guided Internal Biopsy (Liver/Kidney/Drainage)', price: 100, category: 'القسطرة والتدخلات الوعائية' }
];


// === الفحوصات المختبرية (Laboratory Tests - MOH vs Private Price comparison) ===
export const laboratoryTestsData: MedicalItem[] = [
  // كيمياء حيوية أساسية وغير أساسية (Biochemistry Panels & Core Blood Chemistry)
  { id: 'lab_bc_1', nameAr: 'فحص فحص غازات الدم الشرياني أو الوريدي ودرجة الحموضة (Blood Gases ABG)', nameEn: 'Gases in Arterial/Venous Blood (pH, pO2, pCO2)', price: 5, pricePrivate: 8, category: 'الكيمياء الحيوية' },
  { id: 'lab_bc_2', nameAr: 'فحص نشاط إنزيم الأميلاز بالدم لوظائف الغدد والبنكرياس (Amylase)', nameEn: 'Amylase Enzyme Test', price: 2, pricePrivate: 3, category: 'الكيمياء الحيوية' },
  { id: 'lab_bc_2_2', nameAr: 'فحص نشاط إنزيم الليباز وعصارة البنكرياس الحاد بالدم (Lipase)', nameEn: 'Lipase Enzyme Test', price: 4, pricePrivate: 6, category: 'الكيمياء الحيوية' },
  { id: 'lab_bc_3', nameAr: 'فحص إنزيم الكبد وتراكم السموم وسرعة تلف الكبد والمسارات (AST / SGOT)', nameEn: 'AST (Aspartate Aminotransferase)', price: 2, pricePrivate: 3, category: 'الكيمياء الحيوية' },
  { id: 'lab_bc_4', nameAr: 'فحص إنزيم الكبد الشامل التخصصي عالي الجودة للدم (ALT / SGPT)', nameEn: 'ALT (Alanine Aminotransferase)', price: 2, pricePrivate: 3, category: 'الكيمياء الحيوية' },
  { id: 'lab_bc_5', nameAr: 'فحص إنزيم الكبد الفوسفاتاز القلوية لإقفار العظام والمرارة (Alkaline Phosphatase)', nameEn: 'Alkaline Phosphatase (ALP)', price: 2, pricePrivate: 3, category: 'الكيمياء الحيوية' },
  { id: 'lab_bc_5_2', nameAr: 'فحص فوسفات الكالسيوم وإنزيم الغاما غلوتاميل ناقل الببتيد للمرار (GGT)', nameEn: 'GGT (Gamma Glutamyl Transferase)', price: 3, pricePrivate: 5, category: 'الكيمياء الحيوية' },
  { id: 'lab_bc_6', nameAr: 'بروتين الألبومين الكلي السائل بالدم لتقييم الكلى والكبد والزلال', nameEn: 'Albumin (Serum)', price: 2, pricePrivate: 3, category: 'الكيمياء الحيوية' },
  { id: 'lab_bc_6_2', nameAr: 'بروتين الدم الكلي العياري لتقييم سوء التغذية والأورام (Total Protein)', nameEn: 'Total Protein (Serum)', price: 2, pricePrivate: 3, category: 'الكيمياء الحيوية' },
  { id: 'lab_bc_7', nameAr: 'فحص البيليروبين الكلي لتقييم اليرقان والصفراء الكبدية بالدم (Bilirubin Total)', nameEn: 'Bilirubin (Total)', price: 2, pricePrivate: 3, category: 'الكيمياء الحيوية' },
  { id: 'lab_bc_8', nameAr: 'فحص البيليروبين المباشر لتقييم انسداد القنوات الكبدية والصفراوية (Bilirubin Direct)', nameEn: 'Bilirubin (Direct)', price: 2, pricePrivate: 3, category: 'الكيمياء الحيوية' },
  { id: 'lab_bc_9', nameAr: 'فحص الكالسيوم الكلي لتقييم وظائف الغدة والدم وقوة العظام', nameEn: 'Calcium (Total)', price: 2, pricePrivate: 3, category: 'الكيمياء الحيوية' },
  { id: 'lab_bc_9_2', nameAr: 'فحص اختبار الكالسيوم المتأين الفعال النشط بالدم (Ionized Calcium)', nameEn: 'Ionized Calcium (Free)', price: 4, pricePrivate: 6, category: 'الكيمياء الحيوية' },
  { id: 'lab_bc_9_3', nameAr: 'فحص مستوى الفوسفور غي العضوي بالدم لنمو العظام والكلى (Phosphorus)', nameEn: 'Inorganic Phosphorus', price: 2, pricePrivate: 3, category: 'الكيمياء الحيوية' },
  { id: 'lab_bc_10', nameAr: 'فحص بروتين سي التفاعلي للكشف المباشر عن الالتهابات الحادة والمناعة (CRP)', nameEn: 'C-reactive Protein (CRP) - Quantitative', price: 6, pricePrivate: 10, category: 'الكيمياء الحيوية' },
  { id: 'lab_bc_10_2', nameAr: 'فحص بروتين سي التفاعلي عالي الحساسية لجلطات القلب (hs-CRP)', nameEn: 'High-Sensitivity CRP (hs-CRP) for Cardiac risk', price: 8, pricePrivate: 13, category: 'الكيمياء الحيوية' },
  { id: 'lab_bc_11', nameAr: 'فحص الكوليسترول الكلي بالدم لتقييم السمنة والدهون وتصلب الشرايين', nameEn: 'Cholesterol (Total)', price: 2, pricePrivate: 3, category: 'الكيمياء الحيوية' },
  { id: 'lab_bc_12', nameAr: 'فحص الكوليسترول الجيد النافع عالي الكثافة بالدم (HDL)', nameEn: 'HDL Cholesterol', price: 2, pricePrivate: 3, category: 'الكيمياء الحيوية' },
  { id: 'lab_bc_12_2', nameAr: 'فحص الكوليسترول السيء الضار منخفض الكثافة المباشر (LDL)', nameEn: 'LDL Cholesterol - Direct', price: 3, pricePrivate: 5, category: 'الكيمياء الحيوية' },
  { id: 'lab_bc_12_3', nameAr: 'فحص الدهون الثلاثية الضارة وتراكم الشحوم بالكبد والدم (Triglycerides)', nameEn: 'Triglycerides', price: 2, pricePrivate: 3, category: 'الكيمياء الحيوية' },
  { id: 'lab_bc_12_4', nameAr: 'مخطط فحص هرموني دهون الدم الشامل (ملف الدهون الكامل: كولسترول، ثلاثية، نافع، ضار)', nameEn: 'Lipid Profile Panel (Total, HDL, LDL, Triglycerides)', price: 8, pricePrivate: 12, category: 'الكيمياء الحيوية' },
  { id: 'lab_bc_13', nameAr: 'فحص الكرياتينين بالدم لتقييم كفاءة ومستوى وظائف الكلى التراكمية (Creatinine)', nameEn: 'Creatinine (Serum)', price: 2, pricePrivate: 3, category: 'الكيمياء الحيوية' },
  { id: 'lab_bc_13_2', nameAr: 'فحص البول التراكمي العادي ومستوى اليوريا بالدم لتقييم الكلى (Urea)', nameEn: 'Urea (Serum)', price: 2, pricePrivate: 3, category: 'الكيمياء الحيوية' },
  { id: 'lab_bc_13_3', nameAr: 'فحص الصوديوم في الدم أو البول والأملاح والوقاية من الجفاف (Sodium)', nameEn: 'Sodium (Na+)', price: 2, pricePrivate: 3, category: 'الكيمياء الحيوية' },
  { id: 'lab_bc_13_4', nameAr: 'فحص البوتاسيوم بالدم وعضلة القلب والأملاح (Potassium)', nameEn: 'Potassium (K+)', price: 2, pricePrivate: 3, category: 'الكيمياء الحيوية' },
  { id: 'lab_bc_13_5', nameAr: 'فحص مستوى الكلورايد بالدم والأملاح والوظيفة الخلوية (Chloride)', nameEn: 'Chloride (Cl-)', price: 2, pricePrivate: 3, category: 'الكيمياء الحيوية' },
  { id: 'stone_pot', nameAr: 'فحص مستوى البيكربونات بالدم والحوض القلوي والحالة الحمضية (Bicarbonate)', nameEn: 'Bicarbonate (HCO3-)', price: 2, pricePrivate: 3, category: 'الكيمياء الحيوية' },
  { id: 'lab_bc_14', nameAr: 'فحص نسبة السكر والجلوكوز بالدم الدقيق في الصباح صائم (Glucose)', nameEn: 'Glucose (Fasting/Random)', price: 2, pricePrivate: 3, category: 'الكيمياء الحيوية' },
  { id: 'lab_bc_14_2', nameAr: 'اختبار منحنى تحمل السكر الفموي الشامل للمرأة الحامل لتجنب سكر الحمل (OGTT)', nameEn: 'Oral Glucose Tolerance Test (OGTT)', price: 5, pricePrivate: 8, category: 'الكيمياء الحيوية' },
  { id: 'lab_bc_15', nameAr: 'فحص السكر التراكمي لثلاثة أشهر ومراقبة مرض السكري الحاد والوقاية (HbA1c)', nameEn: 'Glycated Haemoglobin (HbA1c)', price: 5, pricePrivate: 8, category: 'الكيمياء الحيوية' },
  { id: 'lab_bc_16', nameAr: 'فحص مستوى الحديد الحر المباشر بالدم وعلاج فقر الدم (Serum Iron)', nameEn: 'Iron (Serum)', price: 2, pricePrivate: 3, category: 'الكيمياء الحيوية' },
  { id: 'lab_bc_16_2', nameAr: 'فحص قدرة الارتباط الكلية بالحديد واستقراء الأنيميا التخصصي (TIBC)', nameEn: 'Total Iron Binding Capacity (TIBC)', price: 4, pricePrivate: 6, category: 'الكيمياء الحيوية' },
  { id: 'lab_bc_17', nameAr: 'فحص عيار المغنيسيوم بالدم لتقييم كفاءة عمل العضلات والأعصاب', nameEn: 'Magnesium (Serum)', price: 2, pricePrivate: 3, category: 'الكيمياء الحيوية' },
  { id: 'lab_bc_18', nameAr: 'فحص هرمون الكورتيزول المنظم لنشاط الغدة الكظرية والتعب بالدم (Cortisol)', nameEn: 'Cortisol Hormone (AM/PM)', price: 7, pricePrivate: 11, category: 'الكيمياء الحيوية' },
  { id: 'lab_bc_19', nameAr: 'فحص مخزون ومستويات وتخزين الحديد بالدم الفيريتين الشامل (Ferritin)', nameEn: 'Ferritin (Iron Storage)', price: 3, pricePrivate: 5, category: 'الكيمياء الحيوية' },
  { id: 'lab_bc_20', nameAr: 'فحص مستويات الفولات وحمض الفوليك التراكمي المقوي للدم والجنين (Folate)', nameEn: 'Folate (Folic Acid)', price: 6, pricePrivate: 10, category: 'الكيمياء الحيوية' },
  { id: 'lab_bc_21', nameAr: 'فحص عيار الهرمون المنشط والمحفز للغدة الدرقية من الغدة النخامية (TSH)', nameEn: 'Thyroid Stimulating Hormone (TSH)', price: 5, pricePrivate: 8, category: 'الكيمياء الحيوية' },
  { id: 'lab_bc_22', nameAr: 'فحص هرمون الغدة الدرقية الحر عالي الجودة والفعالية بالدم (Thyroxine FT4)', nameEn: 'Free Thyroxine (FT4)', price: 6, pricePrivate: 10, category: 'الكيمياء الحيوية' },
  { id: 'lab_bc_23', nameAr: 'فحص هرمون الغدة الدرقية النشط المباشر الحر لتقييم الأيض والتمثيل (FT3)', nameEn: 'Free Triiodothyronine (FT3)', price: 6, pricePrivate: 10, category: 'الكيمياء الحيوية' },
  { id: 'lab_bc_24', nameAr: 'فحص هرمون وفيتامين بـ 12 عالي الجودة لتقوية الأعصاب ومكافحة فقر الدم', nameEn: 'Vitamin B12 (Cobalamin)', price: 6, pricePrivate: 10, category: 'الكيمياء الحيوية' },
  { id: 'lab_bc_25', nameAr: 'فحص مستوى فيتامين د النشط المقوي العظمي عالي الجودة بالدم (Vitamin D3)', nameEn: 'Vitamin D (25-Hydroxy D3)', price: 10, pricePrivate: 16, category: 'الكيمياء الحيوية' },
  { id: 'lab_bc_26', nameAr: 'فحص بول مجهري تراكمي دقيق لمعدل الزلال الدقيق والوقاية من السكر لكلى (Microalbumin)', nameEn: 'Microalbuminuria Test (Urine)', price: 5, pricePrivate: 8, category: 'الكيمياء الحيوية' },
  { id: 'lab_bc_28', nameAr: 'حمض اليوريك بالدم لمرض النقرس وتراكم أملاح المفاصل (Uric Acid)', nameEn: 'Uric Acid (Serum)', price: 2, pricePrivate: 3, category: 'الكيمياء الحيوية' },
  { id: 'lab_bc_29', nameAr: 'فحص إنزيم القلب تروبونين لتشخيص الجلطات وعلاج الأزمات القلبية (Troponin I/T)', nameEn: 'Troponin I / Troponin T (Cardiac Marker)', price: 15, pricePrivate: 24, category: 'الكيمياء الحيوية' },
  { id: 'lab_bc_30', nameAr: 'أنزيم عضلة القلب لتقييم الكسور العضلية وعضلات القلب (CK-MB)', nameEn: 'Creatine Kinase-MB (CK-MB)', price: 5, pricePrivate: 8, category: 'الكيمياء الحيوية' },
  { id: 'lab_bc_31', nameAr: 'فحص الفصل الكهربائي للبروتينات بالدم لتشخيص أورام الدم المتعددة (SPEP)', nameEn: 'Serum Protein Electrophoresis (SPEP)', price: 10, pricePrivate: 16, category: 'الكيمياء الحيوية' },
  { id: 'lab_bc_32', nameAr: 'فحص كفاءة ونشاط إنزيم الأنيميا البقولية وتفول الدم (G6PD Assay)', nameEn: 'G6PD Quantitative Enzyme Assay', price: 5, pricePrivate: 8, category: 'الكيمياء الحيوية' },

  // علم المناعة والروماتويد والذئبة المناعية (Immunology & Rheumatology & Allergy)
  { id: 'lab_im_1', nameAr: 'فحص الأجسام المضادة للنواة لمرضى الروما والذئبة الحمراء والمناعة الذاتية (ANA)', nameEn: 'Antinuclear Antibodies (ANA)', price: 5, pricePrivate: 8, category: 'علم المناعة والذئبة' },
  { id: 'lab_im_2', nameAr: 'فحص الأجسام المضادة المزدوجة التخصصية لتأكيد وتشخيص نشاط الذئبة (Anti-dsDNA)', nameEn: 'Anti-Double Stranded DNA (Anti-dsDNA) Antibody', price: 8, pricePrivate: 13, category: 'علم المناعة والذئبة' },
  { id: 'lab_im_3', nameAr: 'فحص عيار عامل الروماتويد المناعي المسبب لالتهاب المفاصل الروماتيزمي (Rheumatoid Factor)', nameEn: 'Rheumatoid Factor (RF)', price: 3, pricePrivate: 4, category: 'علم المناعة والذئبة' },
  { id: 'lab_im_3_2', nameAr: 'فحص الأجسام المضادة لبيبتيدات السيترولين الحلقية لتشخيص الروماتويد المبكر (Anti-CCP)', nameEn: 'Anti-Cyclic Citrullinated Peptide (Anti-CCP) Antibody', price: 10, pricePrivate: 16, category: 'علم المناعة والذئبة' },
  { id: 'lab_im_4', nameAr: 'فحص ومستويات الأجسام المضادة وبيروكسيداز الغدة الدرقية النشط المناعي (Anti-TPO)', nameEn: 'Anti-Thyroid Peroxidase (Anti-TPO) Antibody', price: 5, pricePrivate: 8, category: 'علم المناعة والذئبة' },
  { id: 'lab_im_5', nameAr: 'فحص الأجسام المناعية فئة إيه بالدم لتقييم المناعة العامة والسيلياك (IgA)', nameEn: 'Immunoglobulin A (IgA) Quantitative', price: 5, pricePrivate: 8, category: 'علم المناعة والذئبة' },
  { id: 'lab_im_6', nameAr: 'فحص الأجسام المناعية الشاملة فئة جي بالدم للكفاءة المناعية (IgG)', nameEn: 'Immunoglobulin G (IgG) Quantitative', price: 5, pricePrivate: 8, category: 'علم المناعة والذئبة' },
  { id: 'lab_im_7', nameAr: 'فحص الأجسام المناعية المتأصلة فئة إم لتقييم الإصابة الفورية (IgM)', nameEn: 'Immunoglobulin M (IgM) Quantitative', price: 5, pricePrivate: 8, category: 'علم المناعة والذئبة' },
  { id: 'lab_im_8', nameAr: 'فحص الأجسام المناعية الكلية فئة إي لتشخيص تفاعلات الحساسية الشديدة والربو (IgE)', nameEn: 'Total Immunoglobulin E (IgE) Allergy Test', price: 7, pricePrivate: 11, category: 'علم المناعة والذئبة' },
  { id: 'lab_im_9', nameAr: 'فحص مكملات الجهاز المناعي بالدم التفاعلي للكبد لكرات ج3 (Complement C3)', nameEn: 'Complement C3 Activity Test', price: 5, pricePrivate: 8, category: 'علم المناعة والذئبة' },
  { id: 'lab_im_10', nameAr: 'فحص مكمل المناعة بالدم للكاشف ج4 لمرضى الفشل والذئبة (Complement C4)', nameEn: 'Complement C4 Activity Test', price: 5, pricePrivate: 8, category: 'علم المناعة والذئبة' },
  { id: 'lab_im_11', nameAr: 'فحص الأجسام المضادة السيتوبلازمية لالتهابات الأوعية الدموية المناعية (ANCA)', nameEn: 'Neutrophil Cytoplasmic Antibody (ANCA - c/p)', price: 10, pricePrivate: 16, category: 'علم المناعة والذئبة' },
  { id: 'lab_im_12', nameAr: 'فحص اختبار مضاد السبحيات التخصصي لروماتيزم عضلات صمامات القلب واللوز (ASLO)', nameEn: 'Antistreptolysin O (ASLO) Titer', price: 4, pricePrivate: 6, category: 'علم المناعة والذئبة' },

  // أمراض الدم وفصائله وعينات بنك الدم (Hematology, Transfusion & Bone Marrow)
  { id: 'lab_hm_1', nameAr: 'فحص تفصيلي صورة الدم الكاملة و عيار الهيموجلوبين والصفائح البيضاء والحمراء (CBC)', nameEn: 'Complete Blood Count (CBC) with Differential', price: 4, pricePrivate: 6, category: 'أمراض الدم وفصائله' },
  { id: 'lab_hm_2', nameAr: 'فحص فحص عينة وبلازما لسرعة ترسب كرات الدم الحمراء للالتهاب المزمن (ESR)', nameEn: 'Erythrocyte Sedimentation Rate (ESR)', price: 3, pricePrivate: 5, category: 'أمراض الدم وفصائله' },
  { id: 'lab_hm_3', nameAr: 'شريط فحص وكشف سريع فوري عن طفيلي حمى الملاريا بالدم ومجهري المسحة السميكة', nameEn: 'Malaria Parasites Screen (Smear & Antigen)', price: 4, pricePrivate: 6, category: 'أمراض الدم وفصائله' },
  { id: 'lab_hm_4', nameAr: 'تحديد فصيلة الدم وعامل الريسوس والموانع والملائمة لنقل عينات الدم (Blood Group & Rh)', nameEn: 'ABO Group and Rh Typing', price: 4, pricePrivate: 6, category: 'أمراض الدم وفصائله' },
  { id: 'lab_hm_5', nameAr: 'فحص اختبار كومبس المباشر لاكتشاف تكسر كريات دم المواليد واليرقان (DCT)', nameEn: 'Direct Coombs Test (DCT / Direct Antiglobulin)', price: 4, pricePrivate: 6, category: 'أمراض الدم وفصائله' },
  { id: 'lab_hm_6', nameAr: 'فحص اختبار كومبس غير المباشر للأم الحامى للوقاية من تضارب الفصائل (ICT)', nameEn: 'Indirect Coombs Test (ICT / Indirect Antiglobulin)', price: 4, pricePrivate: 6, category: 'أمراض الدم وفصائله' },
  { id: 'lab_hm_7', nameAr: 'فحص كرات الدم الحمراء الشبكية والفتية ومتابعة دواء عوز نخاع العظام (Reticulocytes)', nameEn: 'Reticulocyte Count', price: 2, pricePrivate: 3, category: 'أمراض الدم وفصائله' },
  { id: 'lab_hm_8', nameAr: 'اختبار تمنجل الدم الذاتي المجهري لفقر الدم والخلايا المنجلية الوراثي (Sickling Test)', nameEn: 'Sickle Cell Solubility / Sickling Test', price: 3, pricePrivate: 5, category: 'أمراض الدم وفصائله' },
  { id: 'lab_hm_9', nameAr: 'الفصل الكهربائي لهيموجلوبين الدم لتشخيص الثلاسيميا وحامل المنجلية (Hb Electrophoresis)', nameEn: 'Hemoglobin Electrophoresis Panel', price: 10, pricePrivate: 16, category: 'أمراض الدم وفصائله' },
  { id: 'lab_hm_10', nameAr: 'فحص واختيار حجم الخلايا المكدسة لزوجة الدم الحمراء الطبية (Hematocrit / PCV)', nameEn: 'Hematocrit (PCV / Packed Cell Volume)', price: 2, pricePrivate: 3, category: 'أمراض الدم وفصائله' },
  { id: 'lab_hm_11', nameAr: 'فحص لطاخة ومسحة الدم الطرفي تحت المجهر لدراسة الأورام والأنيميا المتطرفة (Blood Film)', nameEn: 'Peripheral Blood Film / Smear Examination', price: 4, pricePrivate: 6, category: 'أمراض الدم وفصائله' },
  { id: 'lab_hm_12', nameAr: 'فحص نخاع العظم وسحب عينة النبضة للسرطان واللوكيميا الشديدة بنك الدم (Bone Marrow Aspiration)', nameEn: 'Bone Marrow Aspirate Cytology & Examination', price: 40, pricePrivate: 64, category: 'أمراض الدم وفصائله' },

  // تجلط وسيولة الدم وعوامل التخثر (Coagulation & Clotting Panel)
  { id: 'lab_co_1', nameAr: 'وقت البروثرومبين وسيولة الدم ومؤشر الـ INR لجرعات الوارفارين وسيولة الكبد (PT / INR)', nameEn: 'Prothrombin Time (PT) and International Normalized Ratio (INR)', price: 3, pricePrivate: 5, category: 'التخثر ومؤشرات السيولة' },
  { id: 'lab_co_2', nameAr: 'فحص مادة الدي دايمر لجلطة الشريان الرئوي وجلطات الأطراف النشطة (D-Dimer)', nameEn: 'D-Dimer (Quantitative Blood Clotting)', price: 7, pricePrivate: 11, category: 'التخثر ومؤشرات السيولة' },
  { id: 'lab_co_3', nameAr: 'زمن التخثر الجزئي التنشيطي لتنظيم الهيبارين الترياق لسيولة الدم الشديد (APTT)', nameEn: 'Activated Partial Thromboplastin Time (APTT)', price: 3, pricePrivate: 5, category: 'التخثر ومؤشرات السيولة' },
  { id: 'lab_co_4', nameAr: 'فحص مستوى بروتين الفايبرينوجين بالدم المسبب للنزيف الحاد وتوقف تخثر الدم (Fibrinogen)', nameEn: 'Fibrinogen Level Test', price: 5, pricePrivate: 8, category: 'التخثر ومؤشرات السيولة' },
  { id: 'lab_co_5', nameAr: 'فحص واختيار نشاط بروتين المناعة C المقاوم للجلطات الوريدية التلقائية (Protein C Activity)', nameEn: 'Protein C Functional Activity', price: 15, pricePrivate: 24, category: 'التخثر ومؤشرات السيولة' },
  { id: 'lab_co_6', nameAr: 'فحص نشاط مستوى بروتين التخثر S لمنع تكون التخثرات الموضعية الدائمة (Protein S Activity)', nameEn: 'Protein S Functional Activity', price: 15, pricePrivate: 24, category: 'التخثر ومؤشرات السيولة' },
  { id: 'lab_co_7', nameAr: 'فحص وتقييم عيار الأنتيثرومبين الثالث الشديد المساند للسيولة ومنع الأزمات (Antithrombin III)', nameEn: 'Antithrombin III (Antigen / Activity)', price: 15, pricePrivate: 24, category: 'التخثر ومؤشرات السيولة' },
  { id: 'lab_co_8', nameAr: 'فحص مضادات التخثر لمرضى الفوسفوليبيد والذئبة الحمراء لإجهاض الحوامل المبكر (Lupus Anticoagulant)', nameEn: 'Lupus Anticoagulant Screen & Confirmation', price: 15, pricePrivate: 24, category: 'التخثر ومؤشرات السيولة' },

  // الأحياء الدقيقة والمزارع والميكروبيولوجي (Microbiology, Parasitology & Cultures)
  { id: 'lab_mb_1', nameAr: 'مزرعة بول تخصصية لنمو وتحديد البكتيريا وفحص تأثير المضادات الحيوية (Urine Culture)', nameEn: 'Culture and Sensitivity: Urine', price: 7, pricePrivate: 11, category: 'المزارع والأحياء الدقيقة' },
  { id: 'lab_mb_2', nameAr: 'مزرعة عينة دم حاضنة لنمو الميكروبات وعلاج صدمات تعفن الدم الجرثومي (Blood Culture)', nameEn: 'Culture and Sensitivity: Blood (Automated)', price: 12, pricePrivate: 19, category: 'المزارع والأحياء الدقيقة' },
  { id: 'lab_mb_3', nameAr: 'مزرعة عينة براز وبكتيريا السالمونيلا والشيغولا لتسمم الأمعاء الهضمية (Stool Culture)', nameEn: 'Culture and Sensitivity: Stool', price: 8, pricePrivate: 13, category: 'المزارع والأحياء الدقيقة' },
  { id: 'lab_mb_4', nameAr: 'مجهري البراز المباشر للكشف عن الطفيليات والديدان وبيوض بكتيريا القولون المزمنة (Stool Microscopy)', nameEn: 'Stool Routine and Microscopy (Ova & Parasites)', price: 3, pricePrivate: 5, category: 'المزارع والأحياء الدقيقة' },
  { id: 'lab_mb_5', nameAr: 'فحص وتقييم كشف الحمض النووي السل بكتيريا الدرن والسل ومقاومة الريفامبين السريع (TB PCR Genom)', nameEn: 'Sputum GeneXpert / Mycobacterium Tuberculosis PCR', price: 40, pricePrivate: 64, category: 'المزارع والأحياء الدقيقة' },
  { id: 'lab_mb_6', nameAr: 'تحليل البول الروتيني بالمجهر للكشف عن خلايا الصديد والدم والبلورات والأملاح والبلوريات', nameEn: 'Urine Routine and Microscopic Examination', price: 2, pricePrivate: 3, category: 'المزارع والأحياء الدقيقة' },
  { id: 'lab_mb_7', nameAr: 'مزرعة السائل الدماغي النخاعي وعينة بزل الظهر مع التحليل الكيميائي لمرضى السحايا (CSF Culture)', nameEn: 'Culture and Chemical Analysis: Cerebrospinal Fluid (CSF)', price: 15, pricePrivate: 24, category: 'المزارع والأحياء الدقيقة' },
  { id: 'lab_mb_8', nameAr: 'مزرعة عينات البلغم ومخاط الرئة للالتهابات الرئوية وحالات الصدر الجرثومية (Sputum Culture)', nameEn: 'Culture and Sensitivity: Sputum', price: 8, pricePrivate: 13, category: 'المزارع والأحياء الدقيقة' },
  { id: 'lab_mb_9', nameAr: 'مزرعة مسحة المهبل عالية الكثافة لفحص ومضادات البكتيريا المسببة للإفرازات (HVS Culture)', nameEn: 'Culture and Sensitivity: High Vaginal Swab (HVS)', price: 8, pricePrivate: 13, category: 'المزارع والأحياء الدقيقة' },
  { id: 'lab_mb_10', nameAr: 'مزرعة مسحة الحلق واللوزتين لجرثومة التهاب الحلق العنقودية الصديدية (Throat Swab Culture)', nameEn: 'Culture and Sensitivity: Throat Swab (Strep Pyogenes)', price: 7, pricePrivate: 11, category: 'المزارع والأحياء الدقيقة' },
  { id: 'lab_mb_11', nameAr: 'مزرعة مسحة جروح وصديد الجراحة للكشف عن الميكروبات المقاومة للمضادات (Wound Swab Culture)', nameEn: 'Culture and Sensitivity: Wound / Skin Abscess Swab', price: 8, pricePrivate: 13, category: 'المزارع والأحياء الدقيقة' },
  { id: 'lab_mb_12', nameAr: 'تحليل السائل المنوي المباشر الشامل لحالات العقم لتقييم درجات الحركة والعدد والتشوهات (Semen Analysis)', nameEn: 'Semen Analysis & Microscopic Evaluation', price: 10, pricePrivate: 16, category: 'المزارع والأحياء الدقيقة' },
  { id: 'lab_mb_13', nameAr: 'مسحة الصبغة الفورية المباشرة للسل والدرن الرئوي بعينات البلغم (Sputum AFB Smear)', nameEn: 'Sputum Acid Fast Bacilli (AFB) Smear for Tuberculosis', price: 3, pricePrivate: 5, category: 'المزارع والأحياء الدقيقة' },

  // الفيروسات والأمصال والسيرولوجي (Virology, Serology & Molecular testing/PCR)
  { id: 'lab_vr_1', nameAr: 'فحص ومستويات الأجسام المضادة لمرض نقص المناعة البشري المكتسب فيروس الإيدز بالدم (HIV Line 1/2 ELISA)', nameEn: 'HIV 1 & 2 Antibody / Antigen Screen by ELISA', price: 5, pricePrivate: 8, category: 'الفيروسات والأمصال الشاملة' },
  { id: 'lab_vr_2', nameAr: 'فحص المستضد السطحي والورم الفيروسي لإثبات خلو الكبد من فيروس التهاب الكبد الوبائي "ب" (HBsAg)', nameEn: 'Hepatitis B Surface Antigen (HBsAg) Screening', price: 5, pricePrivate: 8, category: 'الفيروسات والأمصال الشاملة' },
  { id: 'lab_vr_3', nameAr: 'فحص الأجسام المضادة الكاشف لوجود فيروس التهاب الكبد الوبائي "ج" الخطير (Anti-HCV Antibody)', nameEn: 'Hepatitis C Virus (HCV) Antibody Screen', price: 5, pricePrivate: 8, category: 'الفيروسات والأمصال الشاملة' },
  { id: 'lab_vr_3_2', nameAr: 'فحص ورصد كمي للحمض النووي الفيروسي لتعداد التهاب الكبد ب في الدم بجهاز الـ PCR (HBV Quant DNA)', nameEn: 'Quantitative Hepatitis B (HBV) PCR / DNA Viral Load', price: 40, pricePrivate: 64, category: 'الفيروسات والأمصال الشاملة' },
  { id: 'lab_vr_3_3', nameAr: 'فحص ورصد الجينوم الكمي لتعداد فيروس الكبد ج بالدم بمتابعة وتطور العلاج بجهاز الـ PCR (HCV Quant RNA)', nameEn: 'Quantitative Hepatitis C (HCV) PCR / RNA Viral Load', price: 40, pricePrivate: 64, category: 'الفيروسات والأمصال الشاملة' },
  { id: 'lab_vr_4', nameAr: 'فحص مناعة وجود الأجسام المضادة المزمنة الواقية لفيروس الحصبة الألمانية للحامل لتفادي المشاكل (Rubella IgG)', nameEn: 'Rubella Virus IgG Antibody (Immunity Status)', price: 5, pricePrivate: 8, category: 'الفيروسات والأمصال الشاملة' },
  { id: 'lab_vr_4_2', nameAr: 'فحص كشف الأجسام الحادة النشطة للعدوى الفورية لفيروس الحصبة الألمانية (Rubella IgM)', nameEn: 'Rubella Virus IgM Antibody (Acute Infection Status)', price: 6, pricePrivate: 10, category: 'الفيروسات والأمصال الشاملة' },
  { id: 'lab_vr_5', nameAr: 'فحص الكشف الجيني لفيروس حمى الكونغو النزفية عبر تفاعل البوليميراز المتسلسل الـ PCR (Congo CCHF PCR)', nameEn: 'Crimean-Congo Haemorrhagic Fever PCR Test', price: 40, pricePrivate: 64, category: 'الفيروسات والأمصال الشاملة' },
  { id: 'lab_vr_6', nameAr: 'فحص الكشف الجيني لفيروس كورونا كوفيد-19 عبر مسحة الأنف والفم الدقيقة بالـ PCR (COVID-19 PCR)', nameEn: 'Coronavirus COVID-19 RT-PCR Diagnostic Test', price: 20, pricePrivate: 32, category: 'الفيروسات والأمصال الشاملة' },
  { id: 'lab_vr_7', nameAr: 'فحص الأجسام المضادة الحادة لفيروس التهاب الكبد الوبائي أ لحالات الصفير الجاف السريع (HAV IgM)', nameEn: 'Hepatitis A Virus IgM (HAV-IgM) Antibody', price: 6, pricePrivate: 10, category: 'الفيروسات والأمصال الشاملة' },
  { id: 'lab_vr_8', nameAr: 'فحص غربلة سريع لسرطان وزهري الدم لتعقيم المسارات الفورية المباشرة (VDRL / Syphilis)', nameEn: 'Syphilis VDRL / RPR Screening Test', price: 3, pricePrivate: 5, category: 'الفيروسات والأمصال الشاملة' },
  { id: 'lab_vr_9', nameAr: 'فحص الحمى المالطية الكلي التفاعلي بكتيريا البروسيلة وجرثومة الحليب (Brucella Widal & Rose Bengal)', nameEn: 'Brucella Serology (Abortus & Melitensis Antibodies)', price: 4, pricePrivate: 6, category: 'الفيروسات والأمصال الشاملة' },
  { id: 'lab_vr_10', nameAr: 'فحص وتشخيص داء مقوسات القطط وجدار الأجسام المضادة المزمنة للرصد (Toxoplasma IgG)', nameEn: 'Toxoplasma Gondii IgG Antibody (Chronic)', price: 5, pricePrivate: 8, category: 'الفيروسات والأمصال الشاملة' },
  { id: 'lab_vr_11', nameAr: 'فحص داء مقوسات القطط ومستضد الإصابة النشطة الحادة المسببة لإجهاض النساء الحوامل (Toxoplasma IgM)', nameEn: 'Toxoplasma Gondii IgM Antibody (Acute)', price: 6, pricePrivate: 10, category: 'الفيروسات والأمصال الشاملة' },
  { id: 'lab_vr_12', nameAr: 'فحص ومراقبة الأجسام المضادة المزمنة لفيروس تضخم الخلايا المناعية التناسلي الشائع (CMV IgG)', nameEn: 'Cytomegalovirus (CMV) IgG Antibody', price: 5, pricePrivate: 8, category: 'الفيروسات والأمصال الشاملة' },
  { id: 'lab_vr_13', nameAr: 'فحص نشاط وعدوى فيروس تضخم الخلايا المناعية التناسلي الحاد بالدم لتشوه المواليد (CMV IgM)', nameEn: 'Cytomegalovirus (CMV) IgM Antibody', price: 6, pricePrivate: 10, category: 'الفيروسات والأمصال الشاملة' },
  { id: 'lab_vr_14', nameAr: 'فحص عيار الأجسام المضادة السريع لفيروس إبشتاين بار المسبب للتضخم اللمفاوي والحمى الغدية (EBV Screen)', nameEn: 'Epstein-Barr Virus (EBV) Antibodies Panel', price: 5, pricePrivate: 8, category: 'الفيروسات والأمصال الشاملة' },
  { id: 'lab_vr_15', nameAr: 'فحص غربلة سريع مشترك جيني لفئات الإنفلونزا أ، ب وبانوراما الإنفلونزا الموسمية (Influenza A/B)', nameEn: 'Influenza A & B Swab Antigen Quality Test', price: 10, pricePrivate: 16, category: 'الفيروسات والأمصال الشاملة' },

  // الأنسجة والخلايا والتحليل الهستوباثولوجي (Histopathology, Cytopathology & Frozen Sections)
  { id: 'lab_hp_1', nameAr: 'فحص مجهري هستوباثولوجي للعينات الجراحية والنسيجية المتناهية الصغر (مثل عينات الختان أو الزوائد الجلدية) (HISTVS)', nameEn: 'Microscopic Histopathology: Very Small Specimen / Biopsy (HISTVS)', price: 15, pricePrivate: 24, category: 'فحص الأنسجة والخلايا' },
  { id: 'lab_hp_2', nameAr: 'فحص هستوباثولوجي نسيجي للعينات المتوسطة الحجم (مثل استئصال الكيس الكلوي أو اللوز أو المرارة أو المراد) (HISTM)', nameEn: 'Microscopic Histopathology: Medium Specimen / Biopsy (HISTM)', price: 20, pricePrivate: 32, category: 'فحص الأنسجة والخلايا' },
  { id: 'lab_hp_3', nameAr: 'فحص هستوباثولوجي نسيجي للعينات الكبرى والأورام (مثل عمليات استئصال الأثداء أو الرحم أو قطع القولون والورم) (HISTV)', nameEn: 'Microscopic Histopathology: Very Large/Complex Specimen (HISTV)', price: 34, pricePrivate: 54, category: 'فحص الأنسجة والخلايا' },
  { id: 'lab_hp_4', nameAr: 'خزعة سحب الخلايا بالإبر الرفيعة لتأكيد سرطانات الكتل والغدد والدرقية السطحية (FNAC)', nameEn: 'Fine Needle Aspiration Cytology (FNAC) Slide Reading', price: 15, pricePrivate: 24, category: 'فحص الأنسجة والخلايا' },
  { id: 'lab_hp_5', nameAr: 'فحص عينات خلايا السوائل المسحوبة من تجاويف الرئة أو البطن أو السوائل المغلفة للأورام (Fluid Cytology)', nameEn: 'Cytopathology Evaluation: Body Fluids (Pleural / Ascitic)', price: 15, pricePrivate: 24, category: 'فحص الأنسجة والخلايا' },
  { id: 'lab_hp_6', nameAr: 'فحص العينة النسيجية المجمدة العاجلة داخل غرفة العمليات لتحديد قرار الطبيب بالاستئصال الكلي والسرطانات', nameEn: 'Intraoperative Frozen Section Diagnostic Consultation', price: 40, pricePrivate: 64, category: 'فحص الأنسجة والخلايا' },
  { id: 'lab_hp_7', nameAr: 'قراءة وتحليل مسحة خلايا عنق الرحم والوقاية السنوية من انتشار الأورام النسائية (Cervical Cytology)', nameEn: 'Gynecological Cytology Reading (LBC / Pap Smear)', price: 15, pricePrivate: 24, category: 'فحص الأنسجة والخلايا' },
  { id: 'lab_hp_8', nameAr: 'فحص قطعة نسيجية مأخوذة من نخاع العظم الصلب بمساعدة غسيل مجهري مناعي (Bone Marrow Biopsy)', nameEn: 'Bone Marrow Trephine Biopsy Histopathology Report', price: 30, pricePrivate: 48, category: 'فحص الأنسجة والخلايا' }
];

export const radiologyCategories = [
  'الكل',
  'الأشعة السينية (X-Ray)',
  'الموجات فوق الصوتية (Ultrasound)',
  'الأشعة المقطعية (CT Scan)',
  'الرنين المغناطيسي (MRI)',
  'القسطرة والتدخلات الوعائية'
];

export const laboratoryCategories = [
  'الكل',
  'الكيمياء الحيوية',
  'علم المناعة والذئبة',
  'أمراض الدم وفصائله',
  'التخثر ومؤشرات السيولة',
  'المزارع والأحياء الدقيقة',
  'الفيروسات والأمصال الشاملة',
  'فحص الأنسجة والخلايا'
];
