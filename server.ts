import express, { Request, Response } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

let aiClient: GoogleGenAI | null = null;

function getAIClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    try {
      aiClient = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    } catch (err) {
      console.warn('Failed to initialize GoogleGenAI with key:', err);
    }
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check
  app.get('/api/health', (req: Request, res: Response) => {
    res.json({
      status: 'ok',
      service: '모두의 네일 (Modu Nail) API',
      aiAvailable: !!process.env.GEMINI_API_KEY,
      timestamp: new Date().toISOString()
    });
  });

  // AI Intake Analysis Endpoint
  app.post('/api/ai/analyze-intake', async (req: Request, res: Response) => {
    const { intake, recipientName, recipientAge } = req.body;
    const ai = getAIClient();

    if (!ai) {
      // Return null so client uses high-grade deterministic rule-based generator
      return res.json({ assessment: null, isMock: true });
    }

    try {
      const prompt = `
당신은 27년 경력의 시니어 비의료 네일·풋케어 전문 컨설턴트 및 AI 안전 평가 시스템입니다.
반드시 지켜야 할 원칙:
1. 의료 진단(질환명 확정), 의학적 치료법 지시, 약물 변경/중단은 절대 하지 마십시오.
2. 비의료 위생·보습 생활관리 관점에서만 3단계(green: 일반 생활관리 가능, amber: 주의관리 가능 - 전문가 사전확인 필요, red: 서비스 보류 - 의료기관 진료 권고)로 분류하십시오.
3. 상처, 출혈, 심한 통증, 열감, 감염의심 징후가 있으면 무조건 'red'로 분류하십시오.
4. 당뇨, 혈액응고제 복용, 두꺼운 발톱, 연로한 연령(75세 이상)이 있으나 상처가 없다면 'amber'로 분류하십시오.
5. 특이질환이나 상처가 없다면 'green'으로 분류하십시오.

[입력 데이터]
대상자: ${recipientName || '이용자'} (${recipientAge || 70}세)
관리 부위: ${intake?.targetArea || '손/발'}
호소 불편: ${JSON.stringify(intake?.discomfortAreas || [])}
보유 질환: ${JSON.stringify(intake?.healthConditions || [])}
복용 약물: ${intake?.medications || '없음'}
알레르기: ${intake?.allergies || '없음'}
출혈 위험: ${intake?.bleedingRisk ? '있음' : '없음'}
현재 증상: ${JSON.stringify(intake?.currentSymptoms || {})}
희망 서비스: ${JSON.stringify(intake?.requestedServices || [])}

응답은 반드시 아래 JSON 형식만을 순수 JSON(코드블록 없이)으로 출력하세요:
{
  "safetyLevel": "green" | "amber" | "red",
  "safetyLevelTitle": "분류 제목(예: 주의관리 가능 - 전문가 사전확인 필수)",
  "summary": "안전 분류 요약 설명 (존댓말, 비의료 표현 사용)",
  "riskFlags": ["주의해야 할 사항 리스트 1", "주의사항 2"],
  "allowedCare": ["제공 가능한 비의료 생활관리 항목 1", "항목 2"],
  "restrictedCare": ["안전을 위해 절대 금지되는 항목 1", "항목 2"],
  "preparationTips": ["방문 전 보호자/이용자 준비사항 1", "준비사항 2"],
  "recommendationText": "추천 전문가 유형 및 관리 안내",
  "suggestedIntervalWeeks": 4 또는 6 또는 8 (red일 경우 0)
}
`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json'
        }
      });

      const responseText = response.text || '{}';
      const parsed = JSON.parse(responseText);

      const assessment = {
        id: 'assess-' + Date.now(),
        intakeId: intake?.id || 'intake-gen',
        safetyLevel: parsed.safetyLevel || 'amber',
        safetyLevelTitle: parsed.safetyLevelTitle || '주의관리 가능',
        summary: parsed.summary || '문진 분석이 완료되었습니다.',
        riskFlags: parsed.riskFlags || [],
        allowedCare: parsed.allowedCare || ['기본 위생 정돈', '보습 케어'],
        restrictedCare: parsed.restrictedCare || ['무리한 큐티클 커팅 금지'],
        preparationTips: parsed.preparationTips || ['방문 전 세족 후 건조'],
        recommendationText: parsed.recommendationText || '위생교육 이수 전문가 매칭 권장',
        suggestedIntervalWeeks: parsed.suggestedIntervalWeeks || 6,
        createdAt: new Date().toISOString().split('T')[0]
      };

      return res.json({ assessment, isMock: false });
    } catch (error) {
      console.error('Gemini intake analyze error:', error);
      return res.json({ assessment: null, isMock: true });
    }
  });

  // AI Guardian Report Generation Endpoint
  app.post('/api/ai/generate-report', async (req: Request, res: Response) => {
    const { recipientName, recipientAge, practitionerName, servicesProvided, productsUsed, practitionerNotes, observations } = req.body;
    const ai = getAIClient();

    if (!ai) {
      return res.json({ report: null, isMock: true });
    }

    try {
      const prompt = `
당신은 취약계층 시니어 네일 돌봄 플랫폼 '모두의 네일'의 안심 리포트 작성 도우미입니다.
전문가가 입력한 메모와 체크리스트를 바탕으로, 보호자가 안심하고 이해할 수 있는 정중하고 따뜻한 존댓말 리포트를 작성하세요.

[규칙]
1. 비의료 표현을 엄격히 준수하세요 ("진단됨" -> "관찰됨", "치료" -> "정돈/보습 생활관리").
2. 이상 징후 발생 시 의료기관 상담 권고 문구를 자연스럽게 포함하세요.

[방문 데이터]
이용자: ${recipientName} (${recipientAge}세)
전문가: ${practitionerName}
제공 서비스: ${JSON.stringify(servicesProvided || [])}
사용 제품: ${JSON.stringify(productsUsed || [])}
전문가 메모: ${practitionerNotes || '특이사항 없음'}
관찰 내용: ${observations || '양호함'}

응답은 순수 JSON 형식으로 출력하세요:
{
  "keyObservations": ["보호자에게 알릴 주요 관찰사항 1", "관찰사항 2", "이상 징후 없음 확인"],
  "specialPrecautions": ["가정 내 일상 관리 시 주의사항 1", "주의사항 2"],
  "practitionerMessage": "전문가가 보호자에게 전하는 따뜻한 안심 메시지",
  "safetyDisclaimer": "본 리포트는 비의료 위생·보습 생활관리 결과이며, 통증이나 이상 징후 발생 시 전문 의료기관의 상담을 권고합니다."
}
`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json'
        }
      });

      const parsed = JSON.parse(response.text || '{}');
      return res.json({ report: parsed, isMock: false });
    } catch (err) {
      console.error('Gemini report generation error:', err);
      return res.json({ report: null, isMock: true });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`모두의 네일 서버가 포트 ${PORT}에서 실행 중입니다.`);
  });
}

startServer();
