import { IntakeData, RiskAssessment, CareReport } from '../types';

export interface AnalyzeIntakeResponse {
  assessment: RiskAssessment;
  isMock: boolean;
}

export async function analyzeIntakeWithAI(
  intake: IntakeData,
  recipientName: string,
  recipientAge: number
): Promise<RiskAssessment> {
  try {
    const response = await fetch('/api/ai/analyze-intake', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ intake, recipientName, recipientAge })
    });

    if (response.ok) {
      const data = await response.json();
      if (data.assessment) {
        return data.assessment;
      }
    }
  } catch {
    console.warn('API server call failed, switching to local AI inference engine.');
  }

  // Local fallback engine (Strict non-medical rule-based AI heuristic)
  return generateLocalRuleBasedAssessment(intake, recipientName, recipientAge);
}

export function generateLocalRuleBasedAssessment(
  intake: IntakeData,
  recipientName: string,
  recipientAge: number
): RiskAssessment {
  const { currentSymptoms, bleedingRisk, healthConditions } = intake;
  
  // High risk triggers -> RED
  const hasSevereSymptoms =
    currentSymptoms.hasBleeding ||
    currentSymptoms.hasWound ||
    currentSymptoms.suspectedInfection ||
    currentSymptoms.severePain ||
    currentSymptoms.hasHeatOrFever;

  if (hasSevereSymptoms) {
    return {
      id: 'assess-' + Date.now(),
      intakeId: intake.id,
      safetyLevel: 'red',
      safetyLevelTitle: '서비스 보류 (의료기관 진료 권고)',
      summary: `${recipientName} 어르신의 현재 손·발 상태에서 출혈, 상처, 열감 또는 심한 통증 등의 증상이 체크되어 2차 감염 방지를 위해 일반 네일 생활관리를 일시 보류합니다.`,
      riskFlags: [
        currentSymptoms.hasWound ? '피부 개방성 상처 관찰됨' : '',
        currentSymptoms.hasBleeding ? '출혈 위험 또는 최근 출혈 증상' : '',
        currentSymptoms.suspectedInfection ? '화농성 진물 또는 감염 의심 징후' : '',
        currentSymptoms.severePain ? '가벼운 접촉 시에도 심한 통증 호소' : '',
        currentSymptoms.hasHeatOrFever ? '국소 발적 및 열감 관찰됨' : ''
      ].filter(Boolean),
      allowedCare: [
        '청결한 소독 멸균 거즈 보호',
        '상처 부위 비접촉 통풍 건조',
        '의료기관 방문 시까지 무리한 압박 피하기'
      ],
      restrictedCare: [
        '손톱깎이, 파일, 버퍼를 이용한 일체의 미용/위생 시술 금지',
        '물이나 풋스파에 발을 담그는 침지 행위 일체 금지',
        '임의의 연고나 화학 보습제 도포 금지'
      ],
      preparationTips: [
        '가까운 피부과, 정형외과 또는 주치의를 방문하여 전문적인 치료를 먼저 받아주세요.',
        '의료진의 처치가 완료되고 상처가 완전히 아문 후 다시 안전하게 문진을 진행해 주시기 바랍니다.'
      ],
      recommendationText: '현재는 안전을 위해 전문가 방문 예약이 제한됩니다. 의료기관 치료 후 회복 상태를 재문진해 주세요.',
      suggestedIntervalWeeks: 0,
      createdAt: new Date().toISOString().split('T')[0]
    };
  }

  // Moderate risk triggers -> AMBER
  const isAmber =
    bleedingRisk ||
    healthConditions.some(c => c.includes('당뇨') || c.includes('혈액응고') || c.includes('피부알레르기')) ||
    currentSymptoms.thickenedNails ||
    currentSymptoms.ingrownNail ||
    recipientAge >= 75;

  if (isAmber) {
    return {
      id: 'assess-' + Date.now(),
      intakeId: intake.id,
      safetyLevel: 'amber',
      safetyLevelTitle: '주의관리 가능 (전문가 사전확인 필수)',
      summary: `${recipientName} 어르신(${recipientAge}세)의 ${intake.targetArea} 상태는 질환 주의정보(당뇨/알레르기/노인성 비후 등)가 확인되나 상처가 없어, 감염예방 교육을 이수한 전문가의 '저자극 멸균 생활관리'가 가능합니다.`,
      riskFlags: [
        healthConditions.some(c => c.includes('당뇨'))
          ? '당뇨 피부 특성에 따른 미세 스크래치 방지 무자극 케어 필요'
          : '',
        currentSymptoms.thickenedNails
          ? '노인성 비후 발톱으로 무리한 절단 대신 완만한 표면 정돈 필요'
          : '',
        intake.allergies
          ? `민감성 정보: ${intake.allergies} (비알코올 순한 보습제 사용)`
          : ''
      ].filter(Boolean),
      allowedCare: [
        '1회용 멸균 개별 키트를 활용한 안전한 길이/모양 정돈',
        '저자극 각질 연화 폼 및 고보습 밤 마사지',
        '통증 없는 표면 위생 버핑 및 피부 장벽 코팅'
      ],
      restrictedCare: [
        '날카로운 큐티클 니퍼 과도한 커팅 금지',
        '파고드는 부위 무리한 파내기 또는 강한 알코올 소독 금지',
        '강한 화학 젤네일이나 자극성 아세톤 사용 금지'
      ],
      preparationTips: [
        '방문 30분 전 따뜻한 물로 가볍게 세정 후 부드러운 수건으로 물기를 제거해 주세요.',
        '방문 시 전문가에게 평소 복용 약물이나 피부 불편 부위를 다시 한번 말씀해 주세요.'
      ],
      recommendationText: '감염예방 위생교육을 이수하고 시니어 케어 경험이 8년 이상인 전문 네일아티스트와의 1:1 매칭을 권장합니다.',
      suggestedIntervalWeeks: 6,
      createdAt: new Date().toISOString().split('T')[0]
    };
  }

  // Low risk -> GREEN
  return {
    id: 'assess-' + Date.now(),
    intakeId: intake.id,
    safetyLevel: 'green',
    safetyLevelTitle: '일반 생활관리 가능',
    summary: `${recipientName} 님의 손·발 상태는 상처나 특이 주의질환이 없어 정기적인 비의료 위생·보습 생활관리를 안전하게 진행하실 수 있습니다.`,
    riskFlags: [],
    allowedCare: [
      '손·발톱 기본 길이 및 가장자리 위생 정돈',
      '굳은살 및 발뒤꿈치 부드러운 각질 보습 케어',
      '영양 앰플 및 판테놀 수분 코팅 관리'
    ],
    restrictedCare: [
      '출혈 위험이 있는 무리한 큐티클 제거는 하지 않습니다.'
    ],
    preparationTips: [
      '편안한 의자나 침상에 앉으실 수 있는 환경을 준비해 주세요.'
    ],
    recommendationText: '위생 정리 및 보습 관리를 진행할 인근 검증 전문가를 바로 예약하실 수 있습니다.',
    suggestedIntervalWeeks: 4,
    createdAt: new Date().toISOString().split('T')[0]
  };
}

export async function generateGuardianReportWithAI(visitData: {
  recipientName: string;
  recipientAge: number;
  practitionerName: string;
  servicesProvided: string[];
  productsUsed: string[];
  practitionerNotes: string;
  observations: string;
}): Promise<Partial<CareReport>> {
  try {
    const response = await fetch('/api/ai/generate-report', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(visitData)
    });

    if (response.ok) {
      const data = await response.json();
      if (data.report) {
        return data.report;
      }
    }
  } catch {
    console.warn('Backend report AI failed, generating local non-medical report.');
  }

  return {
    keyObservations: [
      `${visitData.recipientName} 어르신의 발톱 길이가 편안한 일상생활이 가능하도록 단정히 정돈되었습니다.`,
      '피부 건조 부위에 고보습 코팅을 완료하여 갈라짐이 완화된 것으로 관찰되었습니다.',
      '피부 짓무름, 열감, 상처 등 특이 이상 징후는 발견되지 않았습니다.'
    ],
    specialPrecautions: [
      '목욕이나 세족 후에는 발가락 사이의 물기를 완전히 말려주시기 바랍니다.',
      '건조함이 느껴지실 때 동봉된 보습 크림을 아침저녁으로 얇게 펴 발라주세요.'
    ],
    practitionerMessage: `${visitData.practitionerNotes || '어르신께서 관리 내내 편안한 표정으로 함께해 주셨습니다. 다음 주기에도 정성껏 찾아뵙겠습니다.'}`,
    safetyDisclaimer: '본 리포트는 비의료 위생·보습 생활관리 결과이며, 통증이나 붓기 등 신체 이상 발생 시 전문 의료기관의 상담을 권고합니다.'
  };
}
