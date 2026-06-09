/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MedicalItem {
  id: string;
  nameAr: string;
  nameEn: string;
  price: number; // MOH price (ريال عماني)
  specialty?: string; // e.g. جراحة عامة / مسالك بولية / باطنية / إلخ
  category?: string;  // subcategory, e.g. كيمياء حيوية / أشعة سينية
  pricePrivate?: number; // Price in private clinical institutions (for laboratory tests)
}

export type PatientEligibility = 'eligible' | 'non_eligible'; // مستحق للعلاج مجاناً (مواطن / الخليجي) أو غير مستحق (وافد / خاص)

export type HospitalLevel = 'primary' | 'secondary' | 'tertiary'; // مستوى المستشفى: مجمع صحي، مستشفى ثانوي، مستشفى ثالثي مرجعي

export interface CartItem {
  item: MedicalItem;
  quantity: number;
  type: 'operation' | 'procedure' | 'radiology' | 'laboratory';
}

export interface ConsultationFee {
  level: HospitalLevel;
  clinicType: 'general' | 'specialty' | 'emergency';
  eligiblePrice: number;
  nonEligiblePrice: number;
}
