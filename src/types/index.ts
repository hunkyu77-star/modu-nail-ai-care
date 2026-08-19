export type UserRole = 'caregiver' | 'practitioner' | 'institution' | 'admin';

export type ServiceSafetyLevel = 'green' | 'amber' | 'red';

export interface CareRecipient {
  id: string;
  name: string;
  age: number;
  gender: '남성' | '여성' | '선택안함';
  relationship: string; // e.g., '모친', '본인', '부친', '배우자'
  guardianName: string;
  guardianPhone: string;
  address: string;
  addressDetail: string;
  mobilityNeeds: '자립보행' | '지팡이/보행기 사용' | '휠체어 사용' | '침상와상/거동불가';
  homeEnvironment: {
    hasElevator: boolean;
    hasStairsOnly: boolean;
    parkingAvailable: boolean;
    hasPets: boolean;
    isInstitution: boolean;
    institutionName?: string;
  };
  notes?: string;
}

export interface IntakeData {
  id: string;
  recipientId: string;
  targetArea: '손' | '발' | '손과 발 모두';
  discomfortAreas: string[];
  lastCareDate: string; // e.g. '1개월 이내', '3개월 이상', '기억 안남'
  healthConditions: string[]; // e.g., '당뇨', '고혈압', '혈액응고제 복용', '골다공증', '치매', '피부알레르기'
  medications: string;
  allergies: string;
  bleedingRisk: boolean;
  currentSymptoms: {
    hasWound: boolean;
    hasBleeding: boolean;
    hasSwelling: boolean;
    hasHeatOrFever: boolean;
    suspectedInfection: boolean;
    severePain: boolean;
    thickenedNails: boolean;
    ingrownNail: boolean;
  };
  photos: {
    frontUrl?: string;
    sideUrl?: string;
    description?: string;
  };
  requestedServices: string[]; // '손톱/발톱 위생정리', '각질/보습 영양케어', '큐티클 비의료 정돈', '영양 코팅'
  preferredTime: string;
  consentGiven: boolean;
  consentDate?: string;
  savedAt: string;
}

export interface RiskAssessment {
  id: string;
  intakeId: string;
  safetyLevel: ServiceSafetyLevel; // 'green' | 'amber' | 'red'
  safetyLevelTitle: string;
  summary: string;
  riskFlags: string[];
  allowedCare: string[];
  restrictedCare: string[];
  preparationTips: string[];
  recommendationText: string;
  suggestedIntervalWeeks: number;
  createdAt: string;
}

export interface Practitioner {
  id: string;
  name: string;
  profileImage: string;
  experienceYears: number;
  rating: number;
  reviewCount: number;
  distanceKm: number;
  estimatedTransitMin: number;
  specialties: ('발 위생관리' | '손 위생관리' | '시니어 케어' | '파키오니키아(두꺼운 발톱)' | '각질 보습')[];
  certifications: string[];
  hygieneTrainingCompleted: boolean;
  institutionExperience: boolean;
  serviceAreas: string[];
  availableTimeSlots: string[];
  matchScore: number;
  matchReasons: string[];
  hourlyRate: number;
  visitFee: number;
  introduction: string;
}

export interface Booking {
  id: string;
  recipientId: string;
  recipientName: string;
  practitionerId: string;
  practitionerName: string;
  practitionerImage: string;
  date: string;
  timeSlot: string;
  targetArea: '손' | '발' | '손과 발 모두';
  selectedServices: string[];
  safetyLevel: ServiceSafetyLevel;
  status: '접수대기' | '전문가확인' | '방문예정' | '방문중' | '관리완료' | '서비스중단';
  address: string;
  totalPrice: number;
  subscriptionType?: '1회성' | '4주정기' | '6주정기' | '8주정기';
  safetyCheckAcknowledged: boolean;
  createdAt: string;
  reportId?: string;
  abortReason?: string;
}

export interface VisitRecord {
  id: string;
  bookingId: string;
  practitionerId: string;
  recipientId: string;
  checkInTime: string;
  checkOutTime?: string;
  prePhotos: string[];
  postPhotos: string[];
  hygieneChecklist: {
    sterilizedToolsUsed: boolean;
    singleUseFilesDisposed: boolean;
    handSanitizationDone: boolean;
    maskAndGlovesWorn: boolean;
    skinBarrierCreamApplied: boolean;
  };
  servicesProvided: string[];
  productsUsed: {
    name: string;
    brand: string;
    purpose: string;
  }[];
  observations: string;
  practitionerNotes: string;
  recommendedIntervalWeeks: number;
  confirmedBy: '이용자 본인' | '보호자' | '기관 담당자';
  signatureData?: string;
  status: '진행중' | '완료' | '중단됨';
  abortedDetails?: {
    reason: string;
    actionTaken: string;
    medicalConsultationAdvised: boolean;
  };
}

export interface CareReport {
  id: string;
  visitRecordId: string;
  bookingId: string;
  recipientName: string;
  recipientAge: number;
  guardianName: string;
  practitionerName: string;
  visitDate: string;
  durationMinutes: number;
  targetArea: string;
  servicesProvided: string[];
  productsUsed: string[];
  prePhotoUrl: string;
  postPhotoUrl: string;
  keyObservations: string[];
  specialPrecautions: string[];
  practitionerMessage: string;
  recommendedNextDate: string;
  recommendedIntervalWeeks: number;
  safetyDisclaimer: string;
  feedbackRating?: number;
  feedbackComment?: string;
}

export interface InstitutionRecipient {
  id: string;
  roomNumber?: string;
  name: string;
  age: number;
  gender: '남성' | '여성';
  careLevel: string; // e.g., '노인장기요양 3등급'
  mobility: string;
  guardianConsentStatus: '동의완료' | '동의만료임박' | '미동의';
  lastCareDate?: string;
  riskLevel: ServiceSafetyLevel;
}

export interface CareProduct {
  id: string;
  name: string;
  category: '보습크림' | '네일오일' | '손톱영양제' | '소독스프레이' | '발 각질버퍼';
  brand: string;
  price: number;
  imageUrl: string;
  description: string;
  recommendedFor: string;
  allergyNotice: string;
  isSponsored: boolean;
}

export interface AccessibilitySettings {
  largeText: boolean;
  highContrast: boolean;
  voiceGuidance: boolean;
}
