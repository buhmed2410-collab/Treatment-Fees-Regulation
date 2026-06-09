/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import { MedicalItem } from '../types';

export const operationsData: MedicalItem[] = [
  // === الجراحة العامة (General Surgery) ===
  { id: 'op_gs_1', nameAr: 'خزعة الثدي - عبر الجلد بالإبرة سحب السوائل (FNA)', nameEn: 'Breast Biopsy – Percutaneous (e.g. FNA)', price: 50, specialty: 'الجراحة العامة' },
  { id: 'op_gs_2', nameAr: 'خزعة الثدي - الجراحة المفتوحة والاستكشافية للعينات', nameEn: 'Breast Biopsy – Open & Surgical', price: 150, specialty: 'الجراحة العامة' },
  { id: 'op_gs_3', nameAr: 'شق وتصريف خراج حاد بالثدي تحت المخدر', nameEn: 'Breast Abscess Incision & Drainage', price: 200, specialty: 'الجراحة العامة' },
  { id: 'op_gs_4', nameAr: 'سحب سوائل وعلاج تصريف كيس بالثدي بالعيادة', nameEn: 'Breast Cyst Aspiration & Clearance', price: 60, specialty: 'الجراحة العامة' },
  { id: 'op_gs_5', nameAr: 'استئصال كيس نسيجي كامل من الثدي', nameEn: 'Breast Cyst Excision', price: 300, specialty: 'الجراحة العامة' },
  { id: 'op_gs_6', nameAr: 'استئصال ورم وبؤرة غدية ليفية حميدة بالثدي', nameEn: 'Breast Fibroadenoma Excision', price: 300, specialty: 'الجراحة العامة' },
  { id: 'op_gs_7', nameAr: 'استئصال كتلة سرطانية أو ورمية من الثدي (موضعي واسع الهامش)', nameEn: 'Breast Lumpectomy / Wide Local Excision', price: 350, specialty: 'الجراحة العامة' },
  { id: 'op_gs_8', nameAr: 'استئصال الثدي الجزئي / الجلدي المقتصد التجميلي', nameEn: 'Mastectomy (Skin-sparing / Partial)', price: 1000, specialty: 'الجراحة العامة' },
  { id: 'op_gs_9', nameAr: 'استئصال الثدي الكلي للورم الأحادي', nameEn: 'Mastectomy – Total Unilateral', price: 600, specialty: 'الجراحة العامة' },
  { id: 'op_gs_10', nameAr: 'استئصال الثدي الجذري الكامل مع إزالة الغدد اللمفاوية بالإبط', nameEn: 'Mastectomy – Radical with Axillary Dissection', price: 1000, specialty: 'الجراحة العامة' },
  { id: 'op_gs_11', nameAr: 'إعادة بناء الثدي التجميلية - شريحة عضلية بطنية TRAM', nameEn: 'Breast Reconstruction – TRAM Flap', price: 1800, specialty: 'الجراحة العامة' },
  { id: 'op_gs_12', nameAr: 'إزالة أو تعديل غرسة الثدي الاصطناعية (حشو السيليكون)', nameEn: 'Breast Implant / Prosthesis Removal', price: 200, specialty: 'الجراحة العامة' },
  { id: 'op_gs_13', nameAr: 'استئصال فص أو شق من الغدة الدرقية الرقبة', nameEn: 'Thyroid Lobectomy / Hemithyroidectomy', price: 600, specialty: 'الجراحة العامة' },
  { id: 'op_gs_14', nameAr: 'استئصال الغدة الدرقية الكلي للأورام أو التضخم', nameEn: 'Total Thyroidectomy', price: 800, specialty: 'الجراحة العامة' },
  { id: 'op_gs_15', nameAr: 'استئصال الغدة الدرقية بالمنظار الجراحي الرقبي', nameEn: 'Total Thyroidectomy – Endoscopic', price: 1000, specialty: 'الجراحة العامة' },
  { id: 'op_gs_16', nameAr: 'عملية استئصال الغدة الجار درقية (البايرثيرويد)', nameEn: 'Parathyroidectomy', price: 900, specialty: 'الجراحة العامة' },
  { id: 'op_gs_17', nameAr: 'استئصال الغدة الكظرية فوق الكلوية بالمنظار', nameEn: 'Adrenalectomy – Laparoscopic', price: 1500, specialty: 'الجراحة العامة' },
  { id: 'op_gs_18', nameAr: 'إصلاح فتق إربي أحادي الجانب في القناة الإربية للبالغين', nameEn: 'Inguinal Hernia Repair – Unilateral', price: 350, specialty: 'الجراحة العامة' },
  { id: 'op_gs_19', nameAr: 'إصلاح فتق إربي ثنائي الجانب للبالغين مع شبكة رقعية', nameEn: 'Inguinal Hernia Repair – Bilateral', price: 550, specialty: 'الجراحة العامة' },
  { id: 'op_gs_20', nameAr: 'إصلاح فتق سري أو فتق البطن الجداري بالمنظار الشيروطي', nameEn: 'Repair of Umbilical Hernia – Laparoscopic', price: 550, specialty: 'الجراحة العامة' },
  { id: 'op_gs_21', nameAr: 'فتح بطن استكشافي طارئ وعلاج الإنسداد المعوي والتصريف الأوالي', nameEn: 'Exploratory Laparotomy', price: 550, specialty: 'الجراحة العامة' },
  { id: 'op_gs_22', nameAr: 'منظار بطن استكشافي تشخيصي لأمراض الأحشاء والسرطانات', nameEn: 'Diagnostic / Staging Laparoscopy', price: 1700, specialty: 'الجراحة العامة' },
  { id: 'op_gs_23', nameAr: 'استئصال الزائدة الدودية الملتهبة الحادة - جراحة مفتوحة', nameEn: 'Appendicectomy – Open Surgery', price: 500, specialty: 'الجراحة العامة' },
  { id: 'op_gs_24', nameAr: 'استئصال الزائدة الدودية بالمنظار الجراحي فتح صغير', nameEn: 'Appendicectomy – Laparoscopic', price: 600, specialty: 'الجراحة العامة' },
  { id: 'op_gs_25', nameAr: 'شق وتصريف خراج أو ناسور شرجي حاد طارئ', nameEn: 'Incision & Drainage of Anorectal Abscess', price: 150, specialty: 'الجراحة العامة' },
  { id: 'op_gs_26', nameAr: 'استئصال البواسير الشرجية (طريقة مورغان المعدلة للقطع النسيجي)', nameEn: 'Haemorrhoidectomy (Modified Morgan Milligan)', price: 300, specialty: 'الجراحة العامة' },
  { id: 'op_gs_27', nameAr: 'ربط البواسير وجراحتها بأجهزة الليزر الحرارية الحديثة', nameEn: 'Haemorrhoidectomy (Laser Assisted / Ligasure)', price: 350, specialty: 'الجراحة العامة' },
  { id: 'op_gs_28', nameAr: 'استئصال المرارة وحصوات المسلك المراري بالمنظار', nameEn: 'Cholecystectomy – Laparoscopic', price: 750, specialty: 'الجراحة العامة' },
  { id: 'op_gs_29', nameAr: 'استئصال المرارة عبر الجراحة والشق البطني المفتوح العادي', nameEn: 'Cholecystectomy – Open', price: 900, specialty: 'الجراحة العامة' },
  { id: 'op_gs_30', nameAr: 'خياطة وإغلاق جرح جلدي سطحي حاد طارئ (< 7 سم)', nameEn: 'Primary Closure of Superficial Skin Wound (<7 cm)', price: 20, specialty: 'الجراحة العامة' },

  // === جراحة الأوعية الدموية (Vascular Surgery) ===
  { id: 'op_vs_1', nameAr: 'استكشاف الشريان السباتي بالرقبة والانسداد', nameEn: 'Exploration of Carotid Artery', price: 800, specialty: 'جراحة الأوعية الدموية' },
  { id: 'op_vs_2', nameAr: 'ربط وريد العنق أو الأوعية السطحية التالفة', nameEn: 'Ligation of Neck Vein', price: 400, specialty: 'جراحة الأوعية الدموية' },
  { id: 'op_vs_3', nameAr: 'استئصال باطنة الشريان السباتي وتنظيف تكلس مجرى الدم للدماغ', nameEn: 'Endarterectomy – Carotid Artery', price: 1100, specialty: 'جراحة الأوعية الدموية' },
  { id: 'op_vs_4', nameAr: 'إنشاء ومجازة مجرى شرياني وريدي (AVF) لغسيل الكلى الدائم بسيل الوريد الرئيسي للذراع', nameEn: 'Arteriovenous Fistula (AVF) Creation for Haemodialysis', price: 500, specialty: 'جراحة الأوعية الدموية' },
  { id: 'op_vs_5', nameAr: 'استئصال وتجريد المجرى الرئيسي للوريد الصافن الطويل لعلاج الدوالي الشديدة', nameEn: 'Ligation & Stripping of Long Saphenous Vein', price: 400, specialty: 'جراحة الأوعية الدموية' },

  // === جراحة الصدر والقلب (Cardiothoracic Surgery) ===
  { id: 'op_cts_1', nameAr: 'مجازة الشريان التاجي وتوصيل الشرايين المغذية للقلب (CABG) - طعم واحد شرياني', nameEn: 'Coronary Artery Bypass Grafting (CABG) – One Graft', price: 3300, specialty: 'جراحة القلب والصدر' },
  { id: 'op_cts_2', nameAr: 'مجازة الشريان التاجي المفتوح (CABG) - طعمان أو أكثر لشرايين القلب', nameEn: 'Coronary Artery Bypass Grafting (CABG) – Two Grafts', price: 3600, specialty: 'جراحة القلب والصدر' },
  { id: 'op_cts_3', nameAr: 'إصلاح وترقيع الصمام الميترالي الثنائي للقلب تحت ماكينة تروية الرئة والقلب', nameEn: 'Mitral Valve Repair / Annuloplasty', price: 4200, specialty: 'جراحة القلب والصدر' },
  { id: 'op_cts_4', nameAr: 'استبدال الصمام الأبهر للقلب بصمام ميكانيكي صامت أو طبيعي مركب', nameEn: 'Aortic Valve Replacement – Mechanical/Bioprosthetic', price: 4350, specialty: 'جراحة القلب والصدر' },
  { id: 'op_cts_5', nameAr: 'استئصال فص رئوي كامل للأمراض الرئوية المستوطنة والسرطانات مجرى التنفس الكلي', nameEn: 'Lung Lobectomy (Thoracotomy approach)', price: 2800, specialty: 'جراحة القلب والصدر' },

  // === جراحة العظام بمستوياتها (Orthopedic Surgery) ===
  { id: 'op_orth_1', nameAr: 'خزعة العضلات المفتوحة مجهرياً للتحليل الجسدي', nameEn: 'Muscle Biopsy – Open & Histopathology', price: 150, specialty: 'جراحة العظام' },
  { id: 'op_orth_2', nameAr: 'خزعة العظام العميقة المأخوذة بالإبرة تحت الأشعة', nameEn: 'Deep Bone Biopsy (Percutaneous Needle)', price: 100, specialty: 'جراحة العظام' },
  { id: 'op_orth_3', nameAr: 'خزعة العظام الجراحية المفتوحة و كحت العظم', nameEn: 'Surgical Bone Biopsy Open', price: 250, specialty: 'جراحة العظام' },
  { id: 'op_orth_4', nameAr: 'حقن وشفط كيس زلالي والتهابات بمفاصل الركبة أو الورك بالعيادة', nameEn: 'Joint Aspiration / Steroid Injection (Sterile)', price: 25, specialty: 'جراحة العظام' },
  { id: 'op_orth_5', nameAr: 'استئصال كيس بيكر المائي الزلالي خلف مفصل الركبة جراحياً', nameEn: 'Excision of Popliteal Cyst (Baker\'s Cyst)', price: 1100, specialty: 'جراحة العظام' },
  { id: 'op_orth_6', nameAr: 'رأب ميكانيكي لأعصاب الكتف واستبدال مفصل الكتف الكلي التالف', nameEn: 'Arthroplasty – Shoulder (Total Joint Replacement)', price: 2800, specialty: 'جراحة العظام' },
  { id: 'op_orth_7', nameAr: 'رأب واستبدال مفصل الحوض الكلي (تغيير الورك بالكامل بمفاصل صناعية معدنية)', nameEn: 'Total Hip Arthroplasty (Total Hip Joint Replacement)', price: 2800, specialty: 'جراحة العظام' },
  { id: 'op_orth_8', nameAr: 'رأب وتغيير مفصل الركبة الكلي (استبدال مفصل الركبة التالف بمركب تيتانيوم)', nameEn: 'Total Knee Arthroplasty (Total Knee Joint Replacement)', price: 2800, specialty: 'جراحة العظام' },
  { id: 'op_orth_9', nameAr: 'إرجاع مغلق يدوي تحت التخدير لخلع مفصل الكتف الحاد الطارئ', nameEn: 'Closed Reduction of Acute Shoulder Dislocation', price: 300, specialty: 'جراحة العظام' },
  { id: 'op_orth_10', nameAr: 'إرجاع مغلق وتثبيت لكسر عظم الفخذ أو الساق الطويل بالجبائر أو سلك كيرشنر', nameEn: 'Closed Reduction and Splinting of Fractures – Femur/Tibia', price: 300, specialty: 'جراحة العظام' },
  { id: 'op_orth_11', nameAr: 'تطويل عظام الساق أو الفخذ وتصحيح التشوه المعقد (جهاز قص وتباعد الـليزاروف)', nameEn: 'Bone Lengthening & Reconstruction – Tibia/Femur', price: 2000, specialty: 'جراحة العظام' },
  { id: 'op_orth_12', nameAr: 'دمج وتثبيت فقرات العمود الفقري القطني واللوحي لتثبيت الظهر (مستوى واحد بمسامير وروافع معدنية)', nameEn: 'Spine: Posterior Lumbar Interbody Fusion (PLIF) – Single Level', price: 2000, specialty: 'جراحة العظام' },

  // === جراحة التجميل (Plastic & Reconstructive Surgery) ===
  { id: 'op_plas_1', nameAr: 'الاستئصال الجراحي التجميلي الخطي لخال أو شامة جلدية واحدة مريبة', nameEn: 'Cosmetic Surgical Excision of Mole – Single', price: 150, specialty: 'جراحة التجميل' },
  { id: 'op_plas_2', nameAr: 'إصلاح الشفة الأرنبية التجميلي أحادي الجانب للأطفال (تقنية ميلارد الأولى)', nameEn: 'Cleft Lip Repair – Millard I Operation', price: 1200, specialty: 'جراحة التجميل' },
  { id: 'op_plas_3', nameAr: 'إصلاح الشفة الأرنبية المعقدة ثنائية الجانب للمواليد والأطفال (مرحلة أحادية)', nameEn: 'Cleft Lip Repair – Bilateral (Single Stage)', price: 1500, specialty: 'جراحة التجميل' },
  { id: 'op_plas_4', nameAr: 'إصلاح تجميلي وعلاجي لشق وسقف الحلق المفتوح وتحسين النطق واللسان', nameEn: 'Cosmetic and Functional Palatoplasty', price: 600, specialty: 'جراحة التجميل' },
  { id: 'op_plas_5', nameAr: 'شد تجميلي واستئصال الدهون المترهلة والجلد من جدار البطن (رأب البطن الأوبدومينو)', nameEn: 'Abdominoplasty (Tummy Tuck Surgery)', price: 2000, specialty: 'جراحة التجميل' },
  { id: 'op_plas_6', nameAr: 'عملية شفط تجميلي للدهون وتنسيق القوام تحت التخدير (لمنطقة واسعة النطاق)', nameEn: 'Liposuction – Large / Multiple Areas', price: 800, specialty: 'جراحة التجميل' },
  { id: 'op_plas_7', nameAr: 'عملية تصغير وتجميل الصدر للنساء وتخفيف الحمل على الظهر وترهلات الجلد', nameEn: 'Reduction Mammoplasty / Breast Reduction', price: 2000, specialty: 'جراحة التجميل' },
  { id: 'op_plas_8', nameAr: 'ترقيع وتلوين جلدي سطحي بسيط لتغطية بقايا الحروق أو الجروح الجراحية', nameEn: 'Skin Grafting - Split Thickness / Simple', price: 350, specialty: 'جراحة التجميل' },

  // === جراحة المسالك البولية (Urology Surgery) ===
  { id: 'op_uro_1', nameAr: 'خزعة الكلية العميقة عبر الجراحة المفتوحة للتأكد من بنية الخلايا', nameEn: 'Kidney Biopsy – Open & Surgical', price: 360, specialty: 'جراحة المسالك البولية' },
  { id: 'op_uro_2', nameAr: 'خزعة الكلية بالإبر الموجهة أو عبر منظار تجويف الكلى والمسالك بالمنظار', nameEn: 'Kidney Biopsy / Pyeloscopy – Endoscopic', price: 480, specialty: 'جراحة المسالك البولية' },
  { id: 'op_uro_3', nameAr: 'استئصال الكلية الكلي لوجود بؤرة تلف أو سرطان (شق جراحي بطني مفتوح)', nameEn: 'Simple Nephrectomy (Open approach)', price: 1100, specialty: 'جراحة المسالك البولية' },
  { id: 'op_uro_4', nameAr: 'استئصال الكلية الجذري الكلي مع الأورام الحافة والدهون بالمنظار المسلكي البطني', nameEn: 'Radical Nephrectomy – Laparoscopic', price: 1800, specialty: 'جراحة المسالك البولية' },
  { id: 'op_uro_5', nameAr: 'عملية استئصال البروستاتا السرطانية الجذرية بمشورة الطبيب عبر منظار الروبوت التخصصي', nameEn: 'Robotic-Assisted Radical Prostatectomy', price: 3200, specialty: 'جراحة المسالك البولية' },
  { id: 'op_uro_6', nameAr: 'استئصال واستكشاف تضخم غدة البروستاتا بالمنظار الحراري عبر مجرى البول الإحليل (TURP)', nameEn: 'Trans-Urethral Resection of Prostate (TURP)', price: 800, specialty: 'جراحة المسالك البولية' },
  { id: 'op_uro_7', nameAr: 'عملية إنزال وتثبيت الخصية الهاجرة الموضعي للجانب الواحد للأطفال واليافعين', nameEn: 'Orchidopexy – Unilateral (Undescended Testis)', price: 200, specialty: 'جراحة المسالك البولية' },
  { id: 'op_uro_8', nameAr: 'تركيب معقد لقساطر بولية ومسالك البول العليا والدعامات الإحليلية المزدوجة (Double-J stent)', nameEn: 'Urinary DJ Stent Insertion & Catheterization', price: 120, specialty: 'جراحة المسالك البولية' },

  // === جراحة الوجه والفكين والأسنان الجراحية (Maxillofacial Surgery) ===
  { id: 'op_omf_1', nameAr: 'استئصال الأكياس الدهنية أو المائية بالفك السفلي أو الفك العلوي', nameEn: 'Excision of Maxillary or Mandibular Cyst', price: 300, specialty: 'جراحة الوجه والفكين' },
  { id: 'op_omf_2', nameAr: 'استئصال بؤرة ورم فكي عظمي حميد وترميم عظام الفك الأساسية', nameEn: 'Excision of Maxillary/Mandibular Benign Tumor', price: 400, specialty: 'جراحة الوجه والفكين' },
  { id: 'op_omf_3', nameAr: 'خياطة دقيقة تجميلية وإغلاق جرح متهتك باللسان (بسيط وثانوي)', nameEn: 'Suturing/Closure of Tongue Laceration – Simple', price: 30, specialty: 'جراحة الوجه والفكين' },
  { id: 'op_omf_4', nameAr: 'إرجاع مغلق يدوي لخلع المفصل الصدغي الفكي الصدغي وتعديله (TMJ Dislocation)', nameEn: 'Reduction of Temporomandibular Joint (TMJ) Dislocation – Closed', price: 45, specialty: 'جراحة الوجه والفكين' },
  { id: 'op_omf_5', nameAr: 'زراعة عظام للفكين تخصصية من عظام المريض للربع الواحد من الفك', nameEn: 'Alveolar Bone Graft (per quadrant)', price: 150, specialty: 'جراحة الوجه والفكين' },
  { id: 'op_omf_6', nameAr: 'جراحة خلع ضرس عقل مطمور كلياً في عظام الفك السفلي تحت التخدير الموضعي أو العام', nameEn: 'Surgical Removal of Impacted Third Molar (Tooth)', price: 130, specialty: 'جراحة الوجه والفكين' },

  // === أمراض وجراحة النساء والولادة الجراحية (Obstetrics & Gynecology Surgery) ===
  { id: 'op_obgyn_1', nameAr: 'العملية القيصرية بالقطعة السفلية العادية لأول مرة بالمستشفي', nameEn: 'Lower Segment Caesarean Section (LSCS) - Primary', price: 450, specialty: 'أمراض وجراحة النساء والولادة' },
  { id: 'op_obgyn_2', nameAr: 'العملية القيصرية بالقطعة السفلية - متكررة والمصاحبة بالالتصاقات النسيجية الصعبة', nameEn: 'Lower Segment Caesarean Section (LSCS) - Repeat', price: 500, specialty: 'أمراض وجراحة النساء والولادة' },
  { id: 'op_obgyn_3', nameAr: 'العملية القيصرية بالقطعة السفلية - للحمل التوأمي وحمل التوائم المتعدد التخصصي', nameEn: 'Lower Segment Caesarean Section (LSCS) - Twin or Multiple Pregnancy', price: 550, specialty: 'أمراض وجراحة النساء والولادة' },
  { id: 'op_obgyn_4', nameAr: 'العملية القيصرية الصعبة والمنقذة للحياة المصاحبة لاستئصال الرحم لوجود نزيف حاد أو مشيمة ملتصقة', nameEn: 'Caesarean Section with Gynecological Hysterectomy', price: 650, specialty: 'أمراض وجراحة النساء والولادة' },
  { id: 'op_obgyn_5', nameAr: 'عملية استئصال الرحم الكامل مع غدة المبيض أو بدونها عن طريق شق البطن المفتوح', nameEn: 'Total Abdominal Hysterectomy', price: 450, specialty: 'أمراض وجراحة النساء والولادة' },
  { id: 'op_obgyn_6', nameAr: 'عملية استئصال الرحم وهبوط الرحم بالكامل عن طريق المهبل وإصلاح المهبل الزوجي', nameEn: 'Vaginal Hysterectomy & Vaginal Wall Repair', price: 500, specialty: 'أمراض وجراحة النساء والولادة' },
  { id: 'op_obgyn_7', nameAr: 'عملية استئصال الورم الليفي الكبير من الرحم وحفظ قدرة الحمل والرحم (بطني أو بمنظار البطن)', nameEn: 'Myomectomy (Abdominal or Laparoscopic)', price: 400, specialty: 'أمراض وجراحة النساء والولادة' },
  { id: 'op_obgyn_8', nameAr: 'استئصال وترميم أكياس أو أورام المبيض الحميدة الكبيرة للجانبين وطرقها المجهرية', nameEn: 'Ovarian Cystectomy / Excision of Benign Ovarian Tumors', price: 300, specialty: 'أمراض وجراحة النساء والولادة' },
  { id: 'op_obgyn_9', nameAr: 'جراحة وتصريف الحمل خارج الرحم وإنقاذ قنوات فالوب من الانفجار (منظار الرحم أو فتح بطن طارئ)', nameEn: 'Surgical Treatment of Ectopic Pregnancy', price: 450, specialty: 'أمراض وجراحة النساء والولادة' },
  { id: 'op_obgyn_10', nameAr: 'منظار البطن الجراحي أو التشخيصي المتقدم لأمراض بطانة الرحم وعلاج الالتصاقات وعسر الطمث المانع للحمل', nameEn: 'Operative Laparoscopy for Gynecological diseases', price: 500, specialty: 'أمراض وجراحة النساء والولادة' },
  { id: 'op_obgyn_11', nameAr: 'عملية جرف جدار الرحم وإزالة بقايا الإجهاض المتبقية وتنظيف الرحم تحت المخدر (D&C)', nameEn: 'Dilatation and Curettage (D&C) for Post-Abortion/Bleeding', price: 150, specialty: 'أمراض وجراحة النساء والولادة' },
  { id: 'op_obgyn_12', nameAr: 'عملية ربط عنق الرحم الوقائي وتدعيمه لمنع الإجهاض التلقائي المتكرر في الأشهر المتوسطة', nameEn: 'Cervical Cerclage (McDonald or Shirodkar loops)', price: 100, specialty: 'أمراض وجراحة النساء والولادة' },

  // === جراحة المخ والأعصاب (Neurosurgery) ===
  { id: 'op_ns_1', nameAr: 'عملية فتح الجمجمة واستئصال ورم الدماغ مجهرياً بالمستشفي المرجعي (Craniotomy)', nameEn: 'Craniotomy for Brain Tumor Resection / Microsurgery', price: 1500, specialty: 'جراحة المخ والأعصاب' },
  { id: 'op_ns_2', nameAr: 'عملية تركيب صمام وقساطر علاج السائل الدماغي النخاعي واستسقاء الدماغ للبطين والبريتون (VP Shunt)', nameEn: 'Ventriculoperitoneal (VP) Shunt Insertion', price: 600, specialty: 'جراحة المخ والأعصاب' },
  { id: 'op_ns_3', nameAr: 'عملية استئصال الغضروف القطني مجهرياً أو علاج الانزلاق الغضروفي للفقرات الظهرية (Discectomy)', nameEn: 'Open Lumbar Discectomy / Microdiscectomy', price: 1000, specialty: 'جراحة المخ والأعصاب' },
  { id: 'op_ns_4', nameAr: 'عملية ترقيع وإصلاح كسر الجمجمة الضاغط المنخسف إثر الحوادث الشديدة وحماية أنسجة المخ', nameEn: 'Elevation & Repair of Depressed Skull Fracture', price: 800, specialty: 'جراحة المخ والأعصاب' },

  // === جراحة الأطفال (Pediatric Surgery) ===
  { id: 'op_peds_1', nameAr: 'إصلاح الفتق الإربي أو السري الخلقي للأطفال تحت التخدير العام الكامل', nameEn: 'Congenital Inguinal or Umbilical Hernia Repair (Pediatric)', price: 200, specialty: 'جراحة الأطفال' },
  { id: 'op_peds_2', nameAr: 'عملية الختان الطبي التجميلي للأولاد والأطفال الأكبر تحت التخدير العام بمستشفي لتفادي الآلام', nameEn: 'Surgical Circumcision under General Anesthesia', price: 150, specialty: 'جراحة الأطفال' },
  { id: 'op_peds_3', nameAr: 'عملية إنزال وتثبيت الخصية المهاجرة للأطفال في كيس الصفن للحفظ على الخصوبة (Orchidopexy)', nameEn: 'Pediatric Orchidopexy (Undescended Testis Repair)', price: 200, specialty: 'جراحة الأطفال' },

  // === جراحة الأنف والأذن والحنجرة (ENT Surgery) ===
  { id: 'op_ent_s1', nameAr: 'عملية شق غشاء طبلة الأذن وتركيب أنابيب التهوية لتصريف السوائل خلف الطبلة (Myringotomy & Grommet)', nameEn: 'Myringotomy with Grommet Ventilation Tube Insertion', price: 150, specialty: 'جراحة الأنف والأذن والحنجرة' },
  { id: 'op_ent_s2', nameAr: 'عملية ترقيع طبقة وغشاء طبلة الأذن المتهتك مجهرياً لاسترجاع كفاءة السمع العظمية (Tympanoplasty)', nameEn: 'Tympanoplasty / Microsurgical Eardrum Repair', price: 400, specialty: 'جراحة الأنف والأذن والحنجرة' },
  { id: 'op_ent_s3', nameAr: 'عملية تنظيف الجيوب الأنفية الشاملة وعزل اللحميات بالمنظار الجراحي الوظيفي (FESS)', nameEn: 'Functional Endoscopic Sinus Surgery (FESS)', price: 600, specialty: 'جراحة الأنف والأذن والحنجرة' },
  { id: 'op_ent_s4', nameAr: 'عملية استئصال عظم الخشاء والتهابات الأذن الوسطى المجهرية خلف الأذن لمنع السيلان والورم (Mastoidectomy)', nameEn: 'Mastoidectomy (Simple / Radical Microsurgery)', price: 800, specialty: 'جراحة الأنف والأذن والحنجرة' }
];

export const dentistryTreatments: MedicalItem[] = [
  { id: 'dt_1', nameAr: 'حشو أسنان مركب تجميلي وعلاج التسوس (سطح واحد)', nameEn: 'Dental Filling – Composite Resin (one surface)', price: 40, specialty: 'طب وجراحة الأسنان' },
  { id: 'dt_2', nameAr: 'علاج عصب السن وتنظيف القنوات للأسنان الخلفية العلوية أو السفلية (قناتان)', nameEn: 'Root Canal Treatment (RCT) – Two Canals', price: 200, specialty: 'طب وجراحة الأسنان' },
  { id: 'dt_3', nameAr: 'تنظيف وتقشير ترسبات الأسنان والتهابات اللثة تحت اللثة والتلميع (للجزء الواحد وعلاج الجيوب)', nameEn: 'Dental Scaling & Root Planing (per quadrant)', price: 50, specialty: 'طب وجراحة الأسنان' },
  { id: 'dt_4', nameAr: 'خلع سن عادي للبالغين بالعيادة مع تخدير موضعي ولوازم معقمة', nameEn: 'Dental Extraction (per tooth)', price: 20, specialty: 'طب وجراحة الأسنان' },
  { id: 'dt_5', nameAr: 'تركيب وتلبيس تاج سن بورسلين سيراميك تخصصي لحماية الأسنان والضروس المتهالكة', nameEn: 'Tooth Restoration by Inlay/Onlay – Porcelain/Ceramic', price: 235, specialty: 'طب وجراحة الأسنان' },
  { id: 'dt_6', nameAr: 'طقم أسنان صناعي كامل تجميلي متحرك لحالات الفقد الكامل للأسنان (للصف الواحد العلوي أو السفلي)', nameEn: 'Complete Denture – Conventional (one arch)', price: 330, specialty: 'طب وجراحة الأسنان' },
  { id: 'dt_7', nameAr: 'تنظيف وتلميع ترسبات كامل الفم وإزالة التصبغات الفورية المباشرة بالعيادة', nameEn: 'Dental Scaling & Polishing (full mouth)', price: 30, specialty: 'طب وجراحة الأسنان' }
];

export const orthodonticsData: MedicalItem[] = [
  { id: 'ortho_1', nameAr: 'علاج تقويم الأسنان الشامل بجهاز معدني أو تجميلي دائم ثابت (يشمل الأطقم والأجهزة للفكين)', nameEn: 'Orthodontics – Fixed Appliance (Full Treatment Package)', price: 2500, specialty: 'تقويم الأسنان' },
  { id: 'ortho_2', nameAr: 'علاج تقويم جراحي شامل لحالات عيوب الفكين والأطقم المتقدمة بمستشفي مجهري متخصص', nameEn: 'Orthodontics – Combined Orthognathic Line of Treatment', price: 3500, specialty: 'تقويم الأسنان' },
  { id: 'ortho_3', nameAr: 'جهاز تقويم متحرك معدني لتوسيع عظام الفك العلوي الضيق للأطفال ومتابعة الحالة', nameEn: 'Orthodontics – Expansion Rapid Palatal Treatment', price: 800, specialty: 'تقويم الأسنان' },
  { id: 'ortho_4', nameAr: 'علاج التقويم وتصحيح انقباض وعلاقات الفكين بالأجهزة الوظيفية العضلية للأطفال النامين', nameEn: 'Orthodontics – Functional Myofunctional Appliance Therapy', price: 700, specialty: 'تقويم الأسنان' },
  { id: 'ortho_5', nameAr: 'تركيب وتثبيت جهاز تفكيك العادات السيئة بالفم لمنع امتصاص الأصابع أو الطرطرة (Habit Breaking)', nameEn: 'Orthodontics – Habit Breaking Fixed Appliance', price: 600, specialty: 'تقويم الأسنان' },
  { id: 'ortho_6', nameAr: 'صناعة وتركيب حافظ المسافات الشفاف التجميلي لتثبيت الأسنان بعد انتهاء التقويم للفك الواحد', nameEn: 'Orthodontics – Clear Retainer (Upper or Lower Arch)', price: 100, specialty: 'تقويم الأسنان' }
];

export const specialtiesList = [
  'الكل',
  'الجراحة العامة',
  'جراحة الأوعية الدموية',
  'جراحة القلب والصدر',
  'جراحة العظام',
  'جراحة التجميل',
  'جراحة المسالك البولية',
  'جراحة الوجه والفكين',
  'أمراض وجراحة النساء والولادة',
  'جراحة المخ والأعصاب',
  'جراحة الأطفال',
  'جراحة الأنف والأذن والحنجرة',
  'طب وجراحة الأسنان',
  'تقويم الأسنان'
];

export function getAnesthesiaCost(opPrice: number, anesthesiaType: 'general' | 'regional' | 'local'): number {
  let pct = 0;
  if (anesthesiaType === 'general') pct = 0.15;
  if (anesthesiaType === 'regional') pct = 0.10;
  if (anesthesiaType === 'local') pct = 0.05;
  
  const calculated = opPrice * pct;
  // طبقاً للمادة 25، يجب ألا تقل رسوم التخدير عن 100 ريال عماني في المجمع أو المستشفى لغير الحالات البسيطة، أو تحسب كنسبة
  return Math.max(100, calculated);
}

export function getOverallOperatingCost(opPrice: number, anesthesiaType: 'general' | 'regional' | 'local'): {
  operationPrice: number;
  anesthesiaPrice: number;
  total: number;
} {
  const anesthesiaPrice = getAnesthesiaCost(opPrice, anesthesiaType);
  return {
    operationPrice: opPrice,
    anesthesiaPrice: anesthesiaPrice,
    total: opPrice + anesthesiaPrice
  };
}
