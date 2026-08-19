import {
  CareRecipient,
  Practitioner,
  Booking,
  CareReport,
  CareProduct,
  InstitutionRecipient,
  RiskAssessment,
  IntakeData
} from '../types';

export const INITIAL_RECIPIENTS: CareRecipient[] = [
  {
    id: 'rec-1',
    name: '김영희',
    age: 76,
    gender: '여성',
    relationship: '모친',
    guardianName: '김민수 (자녀)',
    guardianPhone: '010-3829-5820',
    address: '서울특별시 마포구 마포대로 14가길 12',
    addressDetail: '102동 405호',
    mobilityNeeds: '지팡이/보행기 사용',
    homeEnvironment: {
      hasElevator: true,
      hasStairsOnly: false,
      parkingAvailable: true,
      hasPets: false,
      isInstitution: false
    },
    notes: '당뇨약을 복용 중이시며 피부가 연약하여 부드러운 위생정리와 보습을 원하십니다.'
  },
  {
    id: 'rec-2',
    name: '박정식',
    age: 82,
    gender: '남성',
    relationship: '부친',
    guardianName: '박혜련 (자녀)',
    guardianPhone: '010-9182-4412',
    address: '서울특별시 서대문구 연희로 18길 33',
    addressDetail: '2층',
    mobilityNeeds: '휠체어 사용',
    homeEnvironment: {
      hasElevator: false,
      hasStairsOnly: true,
      parkingAvailable: false,
      hasPets: true,
      isInstitution: false
    },
    notes: '발톱이 두꺼워져 자가 정리가 어렵습니다. 출혈 위험 없도록 저자극 위생관리 희망.'
  }
];

export const PRACTITIONERS: Practitioner[] = [
  {
    id: 'pro-1',
    name: '박서연',
    profileImage: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300',
    experienceYears: 12,
    rating: 4.92,
    reviewCount: 148,
    distanceKm: 1.8,
    estimatedTransitMin: 15,
    specialties: ['발 위생관리', '시니어 케어', '파키오니키아(두꺼운 발톱)', '각질 보습'],
    certifications: [
      '국가공인 네일미용사 자격증',
      '대한위생관리협회 노인·취약계층 감염예방 교육 이수',
      '독일식 문제성 발 관리(푸스플레게) 마스터'
    ],
    hygieneTrainingCompleted: true,
    institutionExperience: true,
    serviceAreas: ['마포구', '서대문구', '용산구', '은평구'],
    availableTimeSlots: ['09:30', '11:00', '14:00', '15:30', '17:00'],
    matchScore: 96,
    matchReasons: [
      '감염예방 위생교육 100% 이수 (최신 갱신)',
      '시니어 및 거동불편자 발 위생관리 12년 현장 노하우',
      '희망 일정(오후 2시) 및 지역(마포구) 15분 내 즉시 방문 가능'
    ],
    hourlyRate: 35000,
    visitFee: 10000,
    introduction: '27년 현장 노하우를 바탕으로, 병원이나 샵 방문이 힘드신 어르신의 손발을 내 부모님처럼 소독된 1회용 멸균 도구로 청결하고 편안하게 관리해 드립니다.'
  },
  {
    id: 'pro-2',
    name: '최민지',
    profileImage: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=300',
    experienceYears: 8,
    rating: 4.88,
    reviewCount: 94,
    distanceKm: 2.4,
    estimatedTransitMin: 20,
    specialties: ['손 위생관리', '시니어 케어', '각질 보습'],
    certifications: [
      '국가공인 네일미용사 자격증',
      '시니어 심리 및 소통 돌봄과정 수료',
      '비의료 피부장벽 보습 테라피 인증'
    ],
    hygieneTrainingCompleted: true,
    institutionExperience: true,
    serviceAreas: ['마포구', '서대문구', '종로구', '중구'],
    availableTimeSlots: ['10:00', '13:00', '14:30', '16:00'],
    matchScore: 91,
    matchReasons: [
      '시니어 친화 소통 및 안심 위생 절차 준수',
      '손·발 건조 피부 고보습 관리 전문',
      '복지관 방문 봉사 5년 및 기관 평점 5.0 만점'
    ],
    hourlyRate: 32000,
    visitFee: 10000,
    introduction: '어르신들의 굳은 손톱과 건조한 손끝을 따뜻한 손길로 부드럽게 정돈해 드립니다. 세심한 관찰과 정성어린 리포트로 보호자분께 안심을 드립니다.'
  },
  {
    id: 'pro-3',
    name: '정수현',
    profileImage: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&q=80&w=300',
    experienceYears: 15,
    rating: 4.95,
    reviewCount: 210,
    distanceKm: 3.2,
    estimatedTransitMin: 25,
    specialties: ['발 위생관리', '파키오니키아(두꺼운 발톱)', '손 위생관리'],
    certifications: [
      '국가공인 네일미용사 자격증',
      '의료기관 연계 비의료 생활위생 가이드 수료',
      '시니어 맞춤형 소독 위생 관리사'
    ],
    hygieneTrainingCompleted: true,
    institutionExperience: true,
    serviceAreas: ['마포구', '영등포구', '강서구', '양천구'],
    availableTimeSlots: ['11:00', '13:30', '15:00', '16:30'],
    matchScore: 88,
    matchReasons: [
      '두꺼워진 노인성 발톱 무자극 정리 15년 베테랑',
      '병원 및 요양원 퇴원 어르신 홈케어 경험 다수',
      '고압 멸균 소독 키트 100% 개별 패킹 사용'
    ],
    hourlyRate: 38000,
    visitFee: 12000,
    introduction: '칼이나 날카로운 도구를 쓰지 않는 안전한 전용 버퍼와 클리퍼로, 통증 없는 편안한 손발 관리를 약속드립니다.'
  }
];

export const INITIAL_INTAKE_SAMPLE: IntakeData = {
  id: 'intake-sample-1',
  recipientId: 'rec-1',
  targetArea: '발',
  discomfortAreas: ['발톱이 두꺼워져 스스로 깎기 힘듦', '발뒤꿈치 갈라짐 및 건조함'],
  lastCareDate: '3개월 이상',
  healthConditions: ['당뇨 (약 복용중)', '피부 건조증'],
  medications: '혈당강하제 아침 1회 복용',
  allergies: '알코올 소독 시 가벼운 피부 발적',
  bleedingRisk: false,
  currentSymptoms: {
    hasWound: false,
    hasBleeding: false,
    hasSwelling: false,
    hasHeatOrFever: false,
    suspectedInfection: false,
    severePain: false,
    thickenedNails: true,
    ingrownNail: false
  },
  photos: {
    frontUrl: 'https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?auto=format&fit=crop&q=80&w=400',
    description: '엄지발톱 표면이 다소 두꺼워져 있으나 상처나 진물 없음'
  },
  requestedServices: ['손톱/발톱 위생정리', '각질/보습 영양케어'],
  preferredTime: '오후 2시 ~ 4시 사이',
  consentGiven: true,
  consentDate: '2026-08-18',
  savedAt: '2026-08-18'
};

export const INITIAL_ASSESSMENT_SAMPLE: RiskAssessment = {
  id: 'assess-sample-1',
  intakeId: 'intake-sample-1',
  safetyLevel: 'amber',
  safetyLevelTitle: '주의관리 가능 (전문가 사전확인 필수)',
  summary: '당뇨 병력 및 알코올 민감성이 확인되었으나, 현재 출혈·상처·감염 징후가 없어 저자극 비의료 위생 관리가 가능합니다.',
  riskFlags: [
    '당뇨 병력으로 인한 무자극·미세상처 방지 집중 관리 필요',
    '알코올 소독제 대신 비알코올 저자극 멸균 소독제 사용 필수'
  ],
  allowedCare: [
    '두꺼워진 발톱 완만한 길이 조절 및 표면 위생 버핑',
    '굳은 각질 저자극 연화 및 고보습 크림 마사지',
    '발가락 사이 청결 건조 및 통풍 위생 안내'
  ],
  restrictedCare: [
    '큐티클 과도한 니퍼 커팅 및 날카로운 금속 도구 사용 금지',
    '파고드는 부위 무리한 파내기 금지',
    '알코올 성분 고농도 소독약 도포 금지'
  ],
  preparationTips: [
    '전문가 방문 30분 전 따뜻한 물로 가볍게 발을 씻고 수건으로 건조해 주세요.',
    '복용 중인 당뇨약 정보를 전문가 방문 시 다시 한번 구두로 알려주세요.'
  ],
  recommendationText: '감염예방 위생교육을 이수하고 당뇨 어르신 관리 경험이 풍부한 전문 네일아티스트 매칭을 추천합니다.',
  suggestedIntervalWeeks: 6,
  createdAt: '2026-08-18'
};

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'book-101',
    recipientId: 'rec-1',
    recipientName: '김영희 어르신',
    practitionerId: 'pro-1',
    practitionerName: '박서연 전문가',
    practitionerImage: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300',
    date: '2026-08-24',
    timeSlot: '14:00 (60분 소요)',
    targetArea: '발',
    selectedServices: ['발톱 위생정리', '각질·보습 영양케어'],
    safetyLevel: 'amber',
    status: '방문예정',
    address: '서울특별시 마포구 마포대로 14가길 12 102동 405호',
    totalPrice: 45000,
    subscriptionType: '6주정기',
    safetyCheckAcknowledged: true,
    createdAt: '2026-08-18',
    reportId: 'rep-101'
  },
  {
    id: 'book-100',
    recipientId: 'rec-1',
    recipientName: '김영희 어르신',
    practitionerId: 'pro-1',
    practitionerName: '박서연 전문가',
    practitionerImage: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300',
    date: '2026-07-14',
    timeSlot: '14:00',
    targetArea: '발',
    selectedServices: ['발톱 위생정리', '각질·보습 영양케어'],
    safetyLevel: 'amber',
    status: '관리완료',
    address: '서울특별시 마포구 마포대로 14가길 12 102동 405호',
    totalPrice: 45000,
    subscriptionType: '1회성',
    safetyCheckAcknowledged: true,
    createdAt: '2026-07-10',
    reportId: 'rep-100'
  }
];

export const INITIAL_REPORTS: CareReport[] = [
  {
    id: 'rep-100',
    visitRecordId: 'vis-100',
    bookingId: 'book-100',
    recipientName: '김영희',
    recipientAge: 76,
    guardianName: '김민수 (자녀)',
    practitionerName: '박서연 전문가 (경력 12년)',
    visitDate: '2026년 7월 14일 (화) 14:00~15:00',
    durationMinutes: 60,
    targetArea: '양쪽 발 (비의료 생활 위생관리)',
    servicesProvided: [
      '1회용 멸균 파일 발톱 길이/모양 저자극 정돈',
      '비알코올 저자극 폼 소독 및 족욕 연화',
      '발뒤꿈치 굳은 각질 부드러운 버핑 정리',
      '판테놀 & 세라마이드 고보습 풋 배리어 밤 도포'
    ],
    productsUsed: [
      '닥터메디 1회용 멸균 세이프 파일 세트',
      '더마배리어 판테놀 7% 시니어 풋 밤',
      '에코세이프 무알코올 항균 클렌징 미스트'
    ],
    prePhotoUrl: 'https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?auto=format&fit=crop&q=80&w=500',
    postPhotoUrl: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=500',
    keyObservations: [
      '양쪽 엄지발톱의 두께가 다소 완화되어 신발 착용 시 압박감이 크게 줄었습니다.',
      '발뒤꿈치 미세 갈라짐 부위에 고보습 코팅을 완료하여 당김 증상이 개선되었습니다.',
      '염증, 짓무름, 출혈 등 이상 징후는 전혀 관찰되지 않았습니다.'
    ],
    specialPrecautions: [
      '당뇨가 있으시므로 목욕 후 발가락 사이를 완전히 건조시킨 후 면양말을 착용해 주세요.',
      '어르신께서 손으로 발톱 주변 껍질을 뜯지 않도록 보호자분의 따뜻한 당부 부탁드립니다.'
    ],
    practitionerMessage: '어르신께서 관리 내내 편안해하시며 발이 한결 가벼워졌다고 기뻐하셨습니다. 당뇨 피부 특성을 고려하여 자극 없이 순한 보습 위주로 마무리했습니다. 6주 후에 다시 찾아뵙겠습니다.',
    recommendedNextDate: '2026년 8월 24일',
    recommendedIntervalWeeks: 6,
    safetyDisclaimer: '본 리포트는 비의료 위생·보습 생활관리 결과이며, 발톱 통증이나 붓기 등 이상 징후 발생 시 전문 의료기관의 진료를 받으시길 권고합니다.',
    feedbackRating: 5,
    feedbackComment: '어머니께서 발톱 깎는 걸 늘 힘들어하셨는데 정말 정성껏 봐주셔서 감동받았습니다. 정기구독 신청합니다!'
  }
];

export const INSTITUTION_RECIPIENTS: InstitutionRecipient[] = [
  {
    id: 'org-rec-1',
    roomNumber: '301호',
    name: '이순자',
    age: 79,
    gender: '여성',
    careLevel: '노인장기요양 3등급',
    mobility: '휠체어 이동',
    guardianConsentStatus: '동의완료',
    lastCareDate: '2026-07-20',
    riskLevel: 'green'
  },
  {
    id: 'org-rec-2',
    roomNumber: '302호',
    name: '정동원',
    age: 84,
    gender: '남성',
    careLevel: '노인장기요양 2등급',
    mobility: '침상 와상',
    guardianConsentStatus: '동의완료',
    lastCareDate: '2026-07-15',
    riskLevel: 'amber'
  },
  {
    id: 'org-rec-3',
    roomNumber: '305호',
    name: '한미숙',
    age: 72,
    gender: '여성',
    careLevel: '노인장기요양 4등급',
    mobility: '보행기 사용',
    guardianConsentStatus: '동의만료임박',
    lastCareDate: '2026-06-28',
    riskLevel: 'green'
  },
  {
    id: 'org-rec-4',
    roomNumber: '401호',
    name: '강태석',
    age: 88,
    gender: '남성',
    careLevel: '노인장기요양 1등급',
    mobility: '침상 와상',
    guardianConsentStatus: '동의완료',
    lastCareDate: '2026-07-02',
    riskLevel: 'amber'
  },
  {
    id: 'org-rec-5',
    roomNumber: '403호',
    name: '오영임',
    age: 81,
    gender: '여성',
    careLevel: '노인장기요양 3등급',
    mobility: '휠체어 이동',
    guardianConsentStatus: '미동의',
    lastCareDate: '신규 대상자',
    riskLevel: 'green'
  }
];

export const CARE_PRODUCTS: CareProduct[] = [
  {
    id: 'prod-1',
    name: '더마배리어 판테놀 10% 시니어 고보습 풋밤',
    category: '보습크림',
    brand: '케어랩스',
    price: 18500,
    imageUrl: 'https://images.unsplash.com/photo-1608248597359-3a33ca81d9f8?auto=format&fit=crop&q=80&w=300',
    description: '극건조 갈라짐 부위에 끈적임 없이 흡수되는 시니어 전용 무향 저자극 보습 밤',
    recommendedFor: '당뇨성 피부 건조, 발뒤꿈치 각화 완화',
    allergyNotice: 'EWG 그린 등급, 인공색소 및 파라벤 무첨가',
    isSponsored: true
  },
  {
    id: 'prod-2',
    name: '닥터네일 식물성 영양 오일 세럼 (티트리 & 호호바)',
    category: '네일오일',
    brand: '내추럴케어',
    price: 14000,
    imageUrl: 'https://images.unsplash.com/photo-1608248597359-3a33ca81d9f8?auto=format&fit=crop&q=80&w=300',
    description: '두껍고 푸석해진 발톱 주변에 영양을 공급하는 드롭형 위생 스포이드 오일',
    recommendedFor: '손발톱 영양 부족, 큐티클 갈라짐',
    allergyNotice: '천연 너트류(호호바) 함유로 견과류 알레르기 주의',
    isSponsored: true
  },
  {
    id: 'prod-3',
    name: '안심케어 1회용 멸균 세이프 파일 키트 (10회분)',
    category: '발 각질버퍼',
    brand: '모두의네일 공식',
    price: 12000,
    imageUrl: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=300',
    description: '개별 E.O 가스 멸균 포장으로 감염 걱정 없이 가정에서 가볍게 다듬는 전용 버퍼',
    recommendedFor: '가정 내 위생적인 손발톱 마무리',
    allergyNotice: '멸균 의료급 특수 연마 페이퍼 사용',
    isSponsored: false
  }
];
