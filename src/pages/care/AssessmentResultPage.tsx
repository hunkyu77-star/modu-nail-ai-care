import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  AlertOctagon,
  ShieldCheck,
  Ban,
  CalendarCheck,
  RotateCcw,
  ArrowRight,
  PhoneCall,
  Info,
  Clock
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AssessmentResultPage: React.FC = () => {
  const navigate = useNavigate();
  const { latestAssessment, activeRecipient, intakeDraft } = useApp();

  if (!latestAssessment) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <p className="text-sm text-[#5C6F68]">아직 작성된 사전문진 결과가 없습니다.</p>
        <Link
          to="/care/intake"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#176B68] text-white font-bold rounded-xl"
        >
          <span>사전문진 작성하기</span>
        </Link>
      </div>
    );
  }

  const {
    safetyLevel,
    safetyLevelTitle,
    summary,
    riskFlags,
    allowedCare,
    restrictedCare,
    preparationTips,
    recommendationText,
    suggestedIntervalWeeks
  } = latestAssessment;

  // Visual style mappings for the 3 levels
  const levelConfig = {
    green: {
      bg: 'bg-[#EBF7F2]',
      border: 'border-[#8DB7A8]',
      textColor: 'text-[#176B68]',
      badgeBg: 'bg-[#176B68]',
      icon: CheckCircle2,
      badgeText: '초록 (일반 생활관리 가능)'
    },
    amber: {
      bg: 'bg-[#FFF8EE]',
      border: 'border-[#F3B062]',
      textColor: 'text-[#B86B14]',
      badgeBg: 'bg-[#E67E22]',
      icon: AlertTriangle,
      badgeText: '주황 (주의관리 가능 - 사전확인 필수)'
    },
    red: {
      bg: 'bg-[#FFF2F0]',
      border: 'border-[#F59E98]',
      textColor: 'text-[#C93B2B]',
      badgeBg: 'bg-[#D9534F]',
      icon: AlertOctagon,
      badgeText: '빨강 (서비스 보류 - 병원 진료 권고)'
    }
  }[safetyLevel];

  const IconComponent = levelConfig.icon;

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 space-y-6 pb-24 md:pb-12 text-[#253238]">
      {/* Top Non-Medical Disclaimer Header */}
      <div className="bg-[#FAF8F3] border border-[#E2DDD5] p-3 rounded-2xl flex items-center justify-between gap-2 text-xs text-[#5C6F68]">
        <div className="flex items-center gap-1.5 font-medium">
          <Info className="w-4 h-4 text-[#176B68] shrink-0" />
          <span>본 결과는 27년 현장 노하우 기반 비의료 생활관리 AI 가이드이며, <strong>의료 진단이 아닙니다.</strong></span>
        </div>
      </div>

      {/* Safety Level Main Banner Card */}
      <div
        className={`p-6 rounded-3xl border-2 ${levelConfig.bg} ${levelConfig.border} shadow-xs space-y-4 animate-in fade-in duration-200`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`text-xs font-extrabold text-white px-3 py-1 rounded-full flex items-center gap-1.5 ${levelConfig.badgeBg}`}
          >
            <IconComponent className="w-4 h-4" />
            <span>{levelConfig.badgeText}</span>
          </span>
          <span className="text-xs text-[#5C6F68]">
            분석 일자: {latestAssessment.createdAt}
          </span>
        </div>

        <div className="space-y-1.5">
          <h1 className={`text-2xl sm:text-3xl font-extrabold ${levelConfig.textColor}`}>
            {safetyLevelTitle}
          </h1>
          <p className="text-sm sm:text-base font-medium text-[#253238] leading-relaxed pt-1">
            {summary}
          </p>
        </div>

        {/* Suggested Interval Pill */}
        {suggestedIntervalWeeks > 0 && (
          <div className="inline-flex items-center gap-1.5 bg-white/80 border border-black/10 px-3 py-1.5 rounded-xl text-xs font-bold text-[#253238]">
            <Clock className="w-4 h-4 text-[#176B68]" />
            <span>AI 추천 권장 관리주기: {suggestedIntervalWeeks}주 간격</span>
          </div>
        )}
      </div>

      {/* Risk Flags if any */}
      {riskFlags.length > 0 && (
        <div className="bg-white p-5 rounded-2xl border border-[#E2DDD5] shadow-xs space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-bold text-[#B86B14]">
            <AlertTriangle className="w-4 h-4" />
            <span>전문가 사전 확인 주의사항</span>
          </div>
          <ul className="space-y-1.5 text-xs text-[#253238]">
            {riskFlags.map((flag, idx) => (
              <li key={idx} className="flex items-start gap-2 bg-[#FFF8EE] p-2.5 rounded-xl border border-[#F3B062]/30">
                <span className="text-[#E67E22] font-bold shrink-0">•</span>
                <span>{flag}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Allowed Care Scope vs Restricted Scope Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Allowed Care */}
        <div className="bg-white p-5 rounded-2xl border border-[#8DB7A8]/60 shadow-xs space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-[#176B68]">
            <ShieldCheck className="w-4.5 h-4.5 text-[#176B68]" />
            <span>제공 가능한 비의료 생활관리</span>
          </div>
          <ul className="space-y-2 text-xs text-[#253238]">
            {allowedCare.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#176B68] shrink-0 mt-0.5" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Restricted Care */}
        <div className="bg-white p-5 rounded-2xl border border-[#F28C7F]/60 shadow-xs space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-[#D96B5E]">
            <Ban className="w-4.5 h-4.5 text-[#D96B5E]" />
            <span>안전을 위해 제한되는 항목</span>
          </div>
          <ul className="space-y-2 text-xs text-[#253238]">
            {restrictedCare.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="w-4 h-4 rounded-full bg-[#F28C7F]/20 text-[#D96B5E] flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                  ✕
                </span>
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Preparation Tips */}
      <div className="bg-white p-5 rounded-2xl border border-[#E2DDD5] shadow-xs space-y-2">
        <h3 className="text-xs font-bold text-[#5C6F68]">방문 전 보호자·이용자 준비사항</h3>
        <ul className="space-y-1.5 text-xs text-[#5C6F68]">
          {preparationTips.map((tip, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="text-[#176B68] font-bold">✓</span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom Actions based on Safety Level */}
      <div className="pt-2 space-y-3">
        {safetyLevel !== 'red' ? (
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <button
              onClick={() => navigate('/care/intake')}
              className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-5 py-3 rounded-xl border border-[#E2DDD5] bg-white hover:bg-[#FAF8F3] text-xs font-bold text-[#5C6F68] transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>문진 내용 수정</span>
            </button>
            <button
              onClick={() => navigate('/care/experts')}
              className="w-full sm:flex-1 flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#176B68] hover:bg-[#125350] text-white font-bold text-sm sm:text-base shadow-md transition-transform hover:scale-[1.01]"
            >
              <CalendarCheck className="w-5 h-5" />
              <span>추천 전문가 확인 및 예약하기</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="bg-[#FFF2F0] p-4 rounded-2xl border border-[#F59E98] space-y-2">
              <h4 className="font-bold text-sm text-[#C93B2B] flex items-center gap-1.5">
                <AlertOctagon className="w-4 h-4" />
                <span>의료기관 진료 후 다시 확인해 주세요</span>
              </h4>
              <p className="text-xs text-[#5C6F68] leading-relaxed">
                현재 체크된 증상(출혈/상처/열감/통증)은 네일 서비스보다 전문의의 처치가 우선 필요합니다. 치료 완료 후 회복 시점에 다시 문진을 진행해 주시면 안전하게 방문을 도와드리겠습니다.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <button
                onClick={() => navigate('/care/intake')}
                className="w-full sm:w-auto px-5 py-3 rounded-xl border border-[#E2DDD5] bg-white hover:bg-[#FAF8F3] text-xs font-bold text-[#5C6F68]"
              >
                문진 다시 작성
              </button>
              <a
                href="tel:119"
                className="w-full sm:flex-1 flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#D9534F] hover:bg-[#c9302c] text-white font-bold text-sm shadow-md"
              >
                <PhoneCall className="w-4 h-4" />
                <span>긴급 시 119 또는 인근 병원 상담</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
