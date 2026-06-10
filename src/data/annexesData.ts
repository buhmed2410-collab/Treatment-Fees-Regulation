/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface AnnexItem {
  id: number;
  annexNumberAr: string;
  annexNumberEn: string;
  titleAr: string;
  titleEn: string;
  badgeAr: string;
  badgeEn: string;
  summaryAr: string;
  summaryEn: string;
  fullDescAr: string;
  fullDescEn: string;
  iconType: 'registration' | 'inpatient' | 'genetic' | 'physiology' | 'radiology' | 'surgery' | 'dental' | 'lab' | 'rehab' | 'alternative' | 'forensic' | 'ambulance';
  highlightsAr: string[];
  highlightsEn: string[];
}

export const annexesData: AnnexItem[] = [
  {
    id: 1,
    annexNumberAr: 'الملحق رقم (1)',
    annexNumberEn: 'Annex 1',
    titleAr: 'رسوم التسجيل والزيارات والاستشارة الطبية',
    titleEn: 'Registration, Visits & Medical Consultation',
    badgeAr: 'التثبيت والتأكيد',
    badgeEn: 'Core Registration',
    summaryAr: 'ينظم رسوم فتح الملف لأول مرة، التجديد السنوي، وتكاليف الزيارة والمقابلة والاستشارة الطبية للأطباء العامين والأخصائيين والاستشاريين بجميع مستويات الرعاية.',
    summaryEn: 'Governs file opening, annual renewal, and clinical consultation fees for general practitioners, specialists, and senior consultants across all care levels.',
    fullDescAr: 'يعتبر الملحق الأول الركيزة الأساسية لتنظيم الدخول لمنظومة الرعاية الصحية بوزارة الصحة؛ حيث يحدد قيمة التسجيل السنوي (مثل 1.200 ر.ع للضمان وبنود أخرى) وقيمة تذاكر المراجعة والاستشارات في العيادات الخارجية ومستويات الرعاية الأولية والثانوية والثالثية. يهدف الملحق لفرز الطلب وضبط الحضور بالعيادات.',
    fullDescEn: 'Annex 1 establishes the fundamental entry framework for the MOH healthcare system. It sets mandatory fees for annual file activation, regular outpatient follow-ups, and specialty consultation visits, carefully optimized to streamline clinical flows.',
    iconType: 'registration',
    highlightsAr: [
      'رسوم فتح الملف الطبي الجديد للمرة الأولى وتفعيل السجل الرقمي.',
      'التجديد والتحديث السنوي للبطاقات وعضويات المراكز الصحية.',
      'تكلفة تذاكر مراجعة العيادة الخارجية للطب العام وطبيب الأسرة.',
      'رسوم الاستشارة التخصصية للأخصائيين والاستشاريين الأوائل بالعيادات المرجعية.'
    ],
    highlightsEn: [
      'New physical & electronic medical file setup with immediate database profiling.',
      'Annual eligibility reactivation and health card barcode renewal.',
      'Outpatient registration tickets for general practitioners & family physicians.',
      'Specialist and senior consultant specialized consultation fees.'
    ]
  },
  {
    id: 2,
    annexNumberAr: 'الملحق رقم (2)',
    annexNumberEn: 'Annex 2',
    titleAr: 'رسوم التنويم، الإقامة والترقيد بالمستشفيات',
    titleEn: 'Inpatient Hospitalization & Ward Stays',
    badgeAr: 'التنويم والترقيد',
    badgeEn: 'Inpatient Care',
    summaryAr: 'يغطي تكاليف الإقامة اليومية بالأقسام والمستشفيات العامة والتخصصية، العناية المركزة، العزل الطبي، وغرف العناية بالأطفال الخدج.',
    summaryEn: 'Covers daily bed charges in general clinical wards, specialized blocks, intensive care (ICU), isolation suites, and neonatal premature units.',
    fullDescAr: 'ينظم هذا الملحق الخدمات الإيوائية والتنويمية؛ حيث يفصل الأسعار حسب نوع الغرفة (جناح خاص، غرف ثنائية، أو مشتركة بالقسم العام) ومدى حاجة المريض لخدمات تمريضية مكثفة كما في غرف العناية المركزة للبالغين ورعاية الأطفال الخدج والمبتسرين، لضمان تخصيص مثالي لموارد المستشفيات المرجعية.',
    fullDescEn: 'This annex defines institutional bed-day rates, dividing options systematically among general sharing wards, semi-private rooms, private suites, ICU beds, and high-dependency isolation rooms to assure optimized utility of national inpatient capacities.',
    iconType: 'inpatient',
    highlightsAr: [
      'الإقامة اليومية في الأقسام العامة والتخصصية المشتركة.',
      'غرف النوم المنفصلة والأجنحة الخاصة مع الخدمات الفندقية المرافقة.',
      'الإقامة الحرجة بوحدات العناية المركزة (ICU) والعناية القلبية (CCU).',
      'حاضنات الأطفال حديثي الولادة ووحدات الرعاية الفائقة للأطفال الخدج.'
    ],
    highlightsEn: [
      'Daily bed-day residency in shared general, obstetric, and pediatric wards.',
      'Private suites and semi-private clinical rooms with hospitality supports.',
      'Intensive Care Unit (ICU) and Coronary Care Unit (CCU) critical beds.',
      'Neonatal intensive care (NICU) incubators for high-risk preterm newborns.'
    ]
  },
  {
    id: 3,
    annexNumberAr: 'الملحق رقم (3)',
    annexNumberEn: 'Annex 3',
    titleAr: 'المختبرات الجينية، الأنسجة المتقدمة وزراعة الأعضاء',
    titleEn: 'Genetic Labs, Histopathology & Organ Transplant',
    badgeAr: 'الفحوصات الجينية',
    badgeEn: 'Advanced Genetics',
    summaryAr: 'يتعامل مع الفحوصات الجينية المتقدمة، تحاليل الحمض النووي (DNA)، التوافق النسيجي لزراعة الأعضاء وسرطانات الأنسجة المعقدة.',
    summaryEn: 'Details genetic matching arrays, chromosomal karyotyping, DNA-related scans, and compatibility screens supporting human organ transplants.',
    fullDescAr: 'مخصص للفحوصات عالية التعقيد والتقنية الحيوية التي تجري بمختبرات الصحة العامة المرجعية ومستشفى السلطان قابوس، مثل تحديد البصمة الجينية وفحوص التوافق الوراثي للمتبرعين بالأعضاء ومسح الطفرات الجراحي لضمان دقة بالغة للعمليات المصيرية كزراعة الكلى والكبد.',
    fullDescEn: 'Exclusively designates premium biotechnology assays, molecular genetics, chromosomal analysis, tissue compatibility, and HLA-typing parameters mandatory for successful matching in solid organ transplant and bone-marrow transplant procedures.',
    iconType: 'genetic',
    highlightsAr: [
      'درجات مطابقة الأنسجة (HLA Typing) للمتبرعين بالكلية والكبد والنخاع.',
      'تحاليل الطفرات الجينية، والكروموسومات للأجنة والمصابين بالأمراض النادرة.',
      'الفحص الجيني لاكتشاف الأورام السرطانية والجينات النشطة قبل العلاج الكيماوي.',
      'الفحوصات الجزيئية المتقدمة لتقصي المسببات المرضية الغامضة وعينات الـ PCR.'
    ],
    highlightsEn: [
      'High-resolution HLA tissue typing for kidney, liver, and stem-cell matching.',
      'Chromosomal karyotyping and genetic deletion profiles for rare disorders.',
      'In-depth molecular oncological mutation tests guiding targeted chemotherapy.',
      'Advanced specialized nucleic acid amplifications and high-tier genomic profiling.'
    ]
  },
  {
    id: 4,
    annexNumberAr: 'الملحق رقم (4)',
    annexNumberEn: 'Annex 4',
    titleAr: 'الفحوصات الفسيولوجية وتخطيطات الأعضاء الحيوية',
    titleEn: 'Clinical Physiology & Cardiovascular Diagnostics',
    badgeAr: 'الديناميكية الحيوية',
    badgeEn: 'Clinical Physiology',
    summaryAr: 'يشمل تخطيط القلب والشرايين، رصد الضغط المتنقل، تخطيط الدماغ والأعصاب، واختبارات وظائف الرئة المتكاملة.',
    summaryEn: 'Covers electrocardiology (ECG), ambulatory blood pressure logging, electroencephalography (EEG), and comprehensive pulmonary function assays.',
    fullDescAr: 'ينظم الرسوم المفروضة على الدراسات الوظيفية الفسيولوجية لأجهزة الجسم الرئيسية، كتحديد كفاءة عمل عضلة القلب تحت الجهد، ورسم نبضات الدماغ الكهربائي لاستكشاف بؤر الصرع، واختبارات قياس كفاءة التنفس لمرضى الربو والانسداد الرئوي المزمن.',
    fullDescEn: 'Establishes fees for clinical physiological testing exploring cardiac output, lung efficiency, and neurological transmissions. This includes spirometry, routine EEGs for epilepsy, and dynamic audiometric and caloric assessments.',
    iconType: 'physiology',
    highlightsAr: [
      'تخطيط القلب الكهربائي العادي (ECG) وتخطيط القلب بالمجهود (Stress Test).',
      'فحص هولتر لمراقبة ضربات القلب المستمرة خلال 24 إلى 48 ساعة.',
      'تخطيط الدماغ الكهربائي (EEG) وتخطيط مسارات الأعصاب والحرير العضلي.',
      'اختبارات وظائف الرئة الشاملة (Spirometry) وتحديد الحجم الرئوي.'
    ],
    highlightsEn: [
      'Standard 12-lead Electrocardiograms (ECG) and dynamic cardiac stress exercises.',
      'Ambulatory Holter monitoring for sustained 24-48 hour arrhythmia capture.',
      'Electroencephalography (EEG) and comprehensive electromyography (EMG) nerve profiles.',
      'Pulmonary function tests (PFT/Spirometry) showing standard respiratory capacity.'
    ]
  },
  {
    id: 5,
    annexNumberAr: 'الملحق رقم (5)',
    annexNumberEn: 'Annex 5',
    titleAr: 'خدمات التصوير الطبي والتشخيص بالأشعة',
    titleEn: 'Medical Imaging & Radiographic Diagnostics',
    badgeAr: 'الأشعة والتصوير',
    badgeEn: 'Radiology & Imaging',
    summaryAr: 'يحدد رسوم الأشعة السينية (X-Ray)، الموجات فوق الصوتية (Surgical Ultrasound)، الأشعة المقطعية (CT Scan)، والرنين المغناطيسي (MRI).',
    summaryEn: 'Specifies fees for diagnostic X-rays, medical ultrasounds, computed tomography (CT scanning), and magnetic resonance imaging (MRI).',
    fullDescAr: 'يحتوي على تسعير دقيق لكافة تقنيات التصوير الطبي بمستشفيات السلطنة، بهدف تمكين المرضى ومقدمي الخدمة من التحقق من التكاليف الرسمية للأشعة البسيطة والمعقدة التي تتطلب حقن الصبغات المتباينة ومسح العظام والمفاصل للكشف عن الكسور والأورام والحصوات.',
    fullDescEn: 'Detailed schedules for standard planar radiography, high-end high-field Magnetic Resonance Imaging (MRI), multi-slice Computed Tomography (CT), and diagnostic color Doppler studies, ensuring strict alignment with MOH approved standards.',
    iconType: 'radiology',
    highlightsAr: [
      'الأشعة السينية التقليدية (X-Ray) الصدرية العادية وفحوصات الهياكل العظمية.',
      'تصوير الموجات فوق الصوتية (Surgical Sona / Ultrasound) للبطن والحوض والحمل.',
      'الأشعة المقطعية بالكمبيوتر (CT-Scan) للرأس والعمود الفقري والصدر بالصبغات.',
      'الرنين المغناطيسي التشخيصي عالي الدقة (MRI) للأربطة والغضاريف والمخ.'
    ],
    highlightsEn: [
      'Standard digital planar X-rays for skeletal integrity and respiratory screens.',
      'Specialized grey-scale and color Doppler ultrasound scans for soft-tissue evaluation.',
      'Multi-detector Computed Tomography (CT) scans with contrast enhancers.',
      'High-resolution Magnetic Resonance Imaging (MRI) for osteoarticular and central neural structures.'
    ]
  },
  {
    id: 6,
    annexNumberAr: 'الملحق رقم (6)',
    annexNumberEn: 'Annex 6',
    titleAr: 'العمليات الجراحية والعمليات التكميلية التداخلية',
    titleEn: 'Surgical Operations & Interventional Procedures',
    badgeAr: 'العمليات والتدخلات',
    badgeEn: 'Surgical Interventions',
    summaryAr: 'يشمل الجراحات الكبرى، المتوسطة، الصغرى بجميع التخصصات، جراحات القلب المفتوح، المنظار ومستويات التخدير.',
    summaryEn: 'Covers major, medium, and minor surgeries across all medical disciplines, cardiopulmonary open-heart cases, laparoscopy, and anesthesia tiers.',
    fullDescAr: 'يفصل الملحق السادس العمليات الجراحية طبقاً لأربع فئات رئيسية (كبرى متقدمة، كبرى، متوسطة، صغرى). تعتمد التكلفة على الدليل الإرشادي الموحد الذي يأخذ بالاعتبار صعوبة العملية، والمواد الجراحية والغرسات المزروعة، بالإضافة لبروتوكول احتساب رسوم التخدير المادة ٢٥ بحد أدنى ١٠٠ ر.ع للعمليات.',
    fullDescEn: 'Provides an exhaustive codification sorting operative surgery into critical highly-complex, major, medium, and minor interventions across cardiothoracic, orthopedic, neurosurgical, and ophthalmic branches, including strict compliance indices for anesthesia surcharges.',
    iconType: 'surgery',
    highlightsAr: [
      'العمليات الكبرى المتقدمة مثل زراعة صمامات القلب وتثبيت كسور الحوض الكبرى.',
      'العمليات الكبرى مثل استئصال الأورام الرئوية والرحمية وجراحات الديسك الشاملة.',
      'العمليات المتوسطة كاستئصال اللوزتين، كيس المرارة بالمنظار واسترجاع المفاصل.',
      'العمليات الصغرى مثل إزالة كيس دهني سطحي، الختان والزوائد الجلدية وعلاج الكدمات.'
    ],
    highlightsEn: [
      'Advanced flagship operations (e.g., cardiopulmonary bypass, multi-fragment pelvic osteosynthesis).',
      'Major surgeries (e.g., total abdominal hysterectomy, pulmonary lobectomy, multi-level discectomy).',
      'Medium procedures (e.g., laparoscopic cholecystectomy, standard septoplasty, open tonsillectomy).',
      'Minor operations (e.g., sebaceous cyst excision, pediatric circumcision, clinical suturing).'
    ]
  },
  {
    id: 7,
    annexNumberAr: 'الملحق رقم (7)',
    annexNumberEn: 'Annex 7',
    titleAr: 'خدمات رعاية وعلاج طب وجراحة الأسنان',
    titleEn: 'Dental Treatments, OrthodonticsAr & Oral Surgery',
    badgeAr: 'طب وجراحة الأسنان',
    badgeEn: 'Dental Care',
    summaryAr: 'يغطي حشوات الأسنان، الخلع المباشر والجراحي، علاج الجذور والقنوات، تقويم الأسنان وجراحات الوجه والفكين التجميلية.',
    summaryEn: 'Spans conservative fillings, simple/surgical extractions, root canal therapies, orthodontics, and maxillofacial corrective surgeries.',
    fullDescAr: 'ينظم هذا الملحق الخدمات العلاجية والوقائية لصحة الفم والأسنان بالعيادات المتخصصة بوزارة الصحة؛ ويشمل تبييض وتنظيف الترسبات الجيرية، حشوات الضواحك والأضراس بالكومبوزيت، علاج قنوات الجذر العصبي المتعدد، وأطقم الأسنان التعويضية الكاملة والجزئية للفكين.',
    fullDescEn: 'Details standard restorative, endodontic, periodontic, and prosthetic dental operations. Spans direct composite restorations, complex multi-rooted endodontics, clinical crown lengthening, and full/partial dental casting designs.',
    iconType: 'dental',
    highlightsAr: [
      'تنظيف الأسنان وصقلها وإزالة التكلسات الجيرية الدورية الفعالة.',
      'الحشوات الضوئية التجميلية، وحشوات الأملقم الفضية التقليدية للأضراس.',
      'علاج العصب التخصصي (علاج الجذور) للأسنان الأمامية والخلفية المتعددة الجذور.',
      'خلع الأسنان البسيط والخلع الجراحي تحت التخدير الموضعي لضرس العقل المطمور.'
    ],
    highlightsEn: [
      'Prophylactic scaling, polishing, and comprehensive subgingival calculus removal.',
      'Aesthetic light-cured composite restorations and durable silver amalgam fillings.',
      'Endodontic root canal treatments for single-rooted and multi-rooted posterior teeth.',
      'Simple extraction and highly technical surgical extraction for impacted third molars.'
    ]
  },
  {
    id: 8,
    annexNumberAr: 'الملحق رقم (8)',
    annexNumberEn: 'Annex 8',
    titleAr: 'الفحوصات والتحاليل الطبية المخبرية العامة',
    titleEn: 'Clinical Pathology & General Laboratory Diagnostics',
    badgeAr: 'المختبر والمخازن',
    badgeEn: 'Clinical Lab Tests',
    summaryAr: 'يحدد رسوم تحاليل الدم الكاملة، وظائف الكبد والكلى، فحص السكر والدهون، عينات البول والبراز ومزارع البكتيريا الدقيقة.',
    summaryEn: 'Specifies fees for Complete Blood Counts (CBC), liver/kidney profiles, lipid panels, glucose screens, urinalysis, and microbiological culture assays.',
    fullDescAr: 'الملحق الأكثر استخداماً للتشخيص الفوري وتأكيد المعافاة؛ حيث يسرد بأسلوب تفصيلي رسوم التحاليل الكيميائية الحيوية، المناعية، السيرولوجية، وعلم أمراض المفاصل والدم ليكون محرك السعر المرجعي للمواطن والخاص والوزارة.',
    fullDescEn: 'The most active diagnostic toolset. Includes standard clinical chemistry, serum hematology coagulation screens, automated endocrinology hormonal assays, routine urinalysis profiling, and aerobic/anaerobic microbiological cultures.',
    iconType: 'lab',
    highlightsAr: [
      'فحص هيموجلوبين وصورة الدم الكاملة (CBC) للتأكد من فقر الدم.',
      'وظائف الكبد الشاملة (LFT) ووظائف الكلى البولية (KFT) واليوريا.',
      'مستويات السكر التراكمي (HbA1c) ومستويات الكوليسترول والدهون الثلاثية.',
      'مزارع الدم والبول وسوائل الجسم المختلفة لتحديد المضاد الحيوي الفعال.'
    ],
    highlightsEn: [
      'Complete Blood Count (CBC) with differential profiling for anemia screening.',
      'Comprehensive liver function assays (LFT) and renal profiling (KFT/Creatinine/Urea).',
      'Glycated hemoglobin (HbA1c) for diabetic control and lipid/cholesterol screens.',
      'Blood, urine, and body fluid microbiological cultures detailing antibiotic sensitivity.'
    ]
  },
  {
    id: 9,
    annexNumberAr: 'الملحق رقم (9)',
    annexNumberEn: 'Annex 9',
    titleAr: 'خدمات الطب الطبيعي والتأهيل الصحي والفيزيائي',
    titleEn: 'Physical Therapy, Rehabilitation & Occupational Therapy',
    badgeAr: 'الـتـأهـيـل الـحـركـي',
    badgeEn: 'Clinical Rehab',
    summaryAr: 'يشمل جلسات العلاج الطبيعي الحركي، التأهيل المائي، علاج عيوب النطق والتخاطب، وأخصائيي تأهيل الأعصاب والإصابات والجلطات.',
    summaryEn: 'Covers kinetic physiotherapy sessions, hydrotherapy, dynamic speech therapy, and post-stroke complex neurological conditioning.',
    fullDescAr: 'يعتني بتسعير برامج إعادة التأهيل لمرضى المفاصل وهشاشة العظام والكسور الكبرى؛ كما يدعم رحلة استرجاع الحركات الأساسية ومصابي الجلطات الدماغية عبر معالجات متكاملة للعلاج الطبيعي والوظيفي وجلسات التدريب الحسي الحركي والتخاطب.',
    fullDescEn: 'Details restorative physical therapy schedules, orthopedic rehabilitation following hardware integration, sensory-motor training, occupational adaptations, and tailored pediatric/geriatric speech-language pathology sessions.',
    iconType: 'rehab',
    highlightsAr: [
      'جلسات العلاج الطبيعي اليدوي والحركي لإعادة التوازن وتأهيل المفاصل.',
      'العلاج بالحرارة الباردة والموجات فوق الصوتية والكهربائية المهدئة للألم.',
      'جلسات علاج النطق وعيوب التخاطب للأطفال بعد عمليات زراعة القوقعة.',
      'التأهيل الوظيفي للمصابين بالشلل أو الكسور والجلطات المانعة للحركة.'
    ],
    highlightsEn: [
      'Manual physiotherapy sessions optimizing musculoskeletal kinetic re-education.',
      'Electrotherapy, therapeutic ultrasound, and thermal pain modulation modalities.',
      'Clinically-designed pediatric and adult speech-language pathology treatments.',
      'Occupational therapy restoring independent activities of daily living (ADLs) post-stroke.'
    ]
  },
  {
    id: 10,
    annexNumberAr: 'الملحق رقم (10)',
    annexNumberEn: 'Annex 10',
    titleAr: 'خدمات الطب البديل والطب التكميلي المعتمدة',
    titleEn: 'Approved Alternative & Complementary Medicine',
    badgeAr: 'الـطـب الـتـكـمـيـلـي',
    badgeEn: 'Complementary Medicine',
    summaryAr: 'ينظم العيادات والمراكز المرخصة لتقديم خدمات الوخز بالإبر الصينية، الحجامة الطبية المسجلة، والأيورفيدا العمانية الرسمية.',
    summaryEn: 'Regulates licensed clinical acupuncture, wet/dry medical cupping therapy under MOH supervision, and registered Ayurvedic treatments.',
    fullDescAr: 'يهدف لتقنين ممارسات الطب البديل بما يضمن أمان وسلامة المراجعين؛ حيث يحدد قائمة بالرسوم المعتمدة والمطهرات المستعملة لجلسات الوخز بالإبر الصينية لتخفيف الآلام المزمنة والحجامة الوقائية تحت إشراف طاقم معتمد وخاضع لرقابة مباشرة.',
    fullDescEn: 'Provides strict regulatory oversight for safety-first alternative therapies. Sets OMR tariffs for certified medical acupuncture sessions targeted at pain control and aseptic dry/wet clinical cupping under clinical environments.',
    iconType: 'alternative',
    highlightsAr: [
      'جلسات الوخز بالإبر الصينية التقليدية (Acupuncture) لعلاج الأوجاع والتوتر.',
      'خدمات الحجامة المقننة والمعقمة الطبيّة لمنع انتقال التلوث الجرثومي.',
      'الفحوصات والاستشارات الممهدة لعلاجات تقويم العمود الفقري في مراكز الطب البديل.',
      'التقييم التشخيصي والاستشارة من أطباء الطب التكميلي المرخصين بوزارة الصحة.'
    ],
    highlightsEn: [
      'Certified sterile clinical acupuncture sessions targeting chronic fibromyalgia or neuralgia.',
      'Regulated clinical cupping (Hijama) applying strict single-use disposable vacuum sets.',
      'Consultations pre-dating chiropractic manipulations at licensed medical clinics.',
      'In-depth therapeutic examinations and follow-ups by alternative medicine doctors.'
    ]
  },
  {
    id: 11,
    annexNumberAr: 'الملحق رقم (11)',
    annexNumberEn: 'Annex 11',
    titleAr: 'خدمات الطب الشرعي والتشريح والسموم الجنائية',
    titleEn: 'Forensic Medicine, Toxicology & Clinical Pathology Autopsies',
    badgeAr: 'الـطـب الـشـرعـي',
    badgeEn: 'Forensic & Toxicology',
    summaryAr: 'يختص بفحص عينات السموم الجنائية، التشريح الطبي والشرعي، تقارير الاعتداءات والإصابات، وفحوصات تحديد الجينات للمحاكم.',
    summaryEn: 'Covers forensic autopsies, clinical toxicology screenings for legal courts, biological fluid sampling, and forensic pathology investigations.',
    fullDescAr: 'ملحق قانوني طبي متكامل ينظم الرسوم وساحات الفحص الخاصة بطلبات المحاكم والادعاء العام، كاستخلاص وتحليل البصمات الجينية الجنائية، والتشريح لتحديد أسباب الوفاة الجنائية، والكشف عن السموم والمخدرات بالدم في القضايا القانونية والعدلية.',
    fullDescEn: 'A pivotal legal-medical document organizing operational costs for specialized autopsies, legal toxicological screens, post-mortem biological tissue biopsies, and court-mandated biological relationship DNA testing under Omani judiciary requests.',
    iconType: 'forensic',
    highlightsAr: [
      'التشريح الطبي والشرعي الكامل للجثث والرفات بأمر الادعاء والمحاكم.',
      'تحاليل الكشف عن المخدرات والمواد السامة والمسكرات في سوائل الجسد.',
      'الفحوصات المخبرية الجنائية للبصمة الوراثية وتحديد القرابة الدموية القضائية.',
      'إصدار تقارير الخبرة الفنية الجنائية والقضائية الرسمية لتحديد العجز والاعتداء.'
    ],
    highlightsEn: [
      'Complete post-mortem forensic autopsy requested by courts or public prosecutors.',
      'Comprehensive biochemical drug panels and toxicological blood-alcohol analyses.',
      'Mandatory DNA profiles and genetic lineage matching for judicial applications.',
      'Formulating official technical forensic assessment reports defining bodily injury scales.'
    ]
  },
  {
    id: 12,
    annexNumberAr: 'الملحق رقم (12)',
    annexNumberEn: 'Annex 12',
    titleAr: 'خدمات سيارات الإسعاف والتقارير والشهادات الطبية',
    titleEn: 'Ambulance Services, Escort & Official Medical Reports',
    badgeAr: 'الـنـقـل والـتـقـاريـر',
    badgeEn: 'Ambulance & Reports',
    summaryAr: 'ينظم رسوم النقل بالإسعاف غير الطارئ، المرافقة الطبية، إصدار وتصديق التقارير وشهادات الوفاة والشهادات المرضية الرسمية.',
    summaryEn: 'Governs non-emergency ambulance patient transfers, clinical escort services, drafting medical reports, and licensing-related health certificates.',
    fullDescAr: 'يخدم هذا الملحق الاحتياجات الإدارية واللوجستية؛ حيث يحدد رسوم الانتقال بواسطة سيارة الإسعاف بوزارة الصحة (للحالات غير الطارئة)، واستخراج الشهادات الطبية ونسخ التقارير التفصيلية الموجهة للشركات وحاضنات السفر والجهات الحكومية والخاصة.',
    fullDescEn: 'Details administrative and medical logistics including specialized non-emergency and inter-hospital ambulance transport tariffs, designated medical escort teams, medical board report formatting, and pre-employment certificate fees.',
    iconType: 'ambulance',
    highlightsAr: [
      'النقل بسيارات الإسعاف المجهزة للحالات غير الطارئة والمسافات البينية.',
      'خدمة المرافقة الطبية من كوادر التمريض أو الأطباء للمرضى المسافرين.',
      'رسوم إصدار وتصديق التقارير الطبية التفصيلية وملخصات التنويم لجهات العمل.',
      'إصدار الشهادات والتقارير لغايات التقديم على رخص السياقة والعمل والزواج.'
    ],
    highlightsEn: [
      'Non-emergency dynamic ambulance transportation and patient transfer services.',
      'Clinical escort services (nurses or specialized physicians) for travelers or transfers.',
      'Administrative fees for complex medical board reports and inpatient summaries.',
      'Official fitness certification for driving licenses, marital evaluations, and visas.'
    ]
  }
];
