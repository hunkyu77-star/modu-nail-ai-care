import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  ShieldCheck,
  ClipboardList,
  HeartHandshake,
  Building2,
  UserCheck,
  PhoneCall,
  CheckCircle2,
  ArrowRight,
  Award,
  AlertCircle
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { setRole } = useApp();

  const handleRoleStart = (role: UserRole, targetPath: string) => {
    setRole(role);
    navigate(targetPath);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#253238] pb-24 md:pb-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-8 pb-16 px-4 bg-gradient-to-b from-[#FAF8F3] via-[#F2EDE2] to-[#FAF8F3] border-b border-[#E2DDD5]">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-[#8DB7A8]/20 border border-[#8DB7A8]/40 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold text-[#176B68]">
            <Sparkles className="w-4 h-4 text-[#176B68]" />
            <span>27년 현장 노하우 기반 비의료 손·발 위생관리</span>
          </div>

          {/* Headline & Description */}
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#176B68] leading-tight">
            손끝에서 시작되는<br className="sm:hidden" /> 따뜻한 돌봄
          </h1>
          <p className="text-base sm:text-xl text-[#5C6F68] max-w-2xl mx-auto font-medium leading-relaxed">
            AI 사전문진과 검증된 전문가 매칭으로, 네일숍 방문이 어려운 어르신과 취약계층에 안전한 비의료 손·발 생활관리를 연결합니다.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2 max-w-md mx-auto">
            <button
              onClick={() => handleRoleStart('caregiver', '/care/home')}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#176B68] hover:bg-[#125350] text-white text-base sm:text-lg font-bold px-7 py-3.5 rounded-2xl shadow-lg shadow-[#176B68]/20 hover:scale-[1.02] transition-all cursor-pointer"
            >
              <span>보호자로 시작하기</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => handleRoleStart('caregiver', '/care/intake')}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white hover:bg-[#FAF8F3] border-2 border-[#176B68] text-[#176B68] text-base sm:text-lg font-bold px-6 py-3.5 rounded-2xl transition-all cursor-pointer"
            >
              <span>AI 사전문진 체험</span>
            </button>
          </div>

          {/* Trust Points */}
          <div className="grid grid-cols-3 gap-2 sm:gap-4 max-w-2xl mx-auto pt-6 text-center">
            <div className="bg-white/80 backdrop-blur-xs p-3 rounded-xl border border-[#E2DDD5] shadow-2xs">
              <div className="w-8 h-8 rounded-full bg-[#176B68]/10 text-[#176B68] flex items-center justify-center mx-auto mb-1.5">
                <ClipboardList className="w-4 h-4" />
              </div>
              <p className="font-bold text-xs sm:text-sm text-[#253238]">AI 사전문진</p>
              <p className="text-[11px] text-[#6A7B76] hidden sm:block">안전 등급 3단계 분류</p>
            </div>
            <div className="bg-white/80 backdrop-blur-xs p-3 rounded-xl border border-[#E2DDD5] shadow-2xs">
              <div className="w-8 h-8 rounded-full bg-[#176B68]/10 text-[#176B68] flex items-center justify-center mx-auto mb-1.5">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <p className="font-bold text-xs sm:text-sm text-[#253238]">전문가 검증</p>
              <p className="text-[11px] text-[#6A7B76] hidden sm:block">위생·감염 교육 100% 이수</p>
            </div>
            <div className="bg-white/80 backdrop-blur-xs p-3 rounded-xl border border-[#E2DDD5] shadow-2xs">
              <div className="w-8 h-8 rounded-full bg-[#176B68]/10 text-[#176B68] flex items-center justify-center mx-auto mb-1.5">
                <HeartHandshake className="w-4 h-4" />
              </div>
              <p className="font-bold text-xs sm:text-sm text-[#253238]">보호자 안심리포트</p>
              <p className="text-[11px] text-[#6A7B76] hidden sm:block">전후 사진 및 관찰기록</p>
            </div>
          </div>
        </div>
      </section>

      {/* Role Selection Interactive Grid */}
      <section className="max-w-5xl mx-auto px-4 py-12 space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#253238]">
            역할별 맞춤형 화면 체험
          </h2>
          <p className="text-sm text-[#5C6F68]">
            원하시는 역할을 선택하시면 실제 작동하는 MVP 프로세스를 바로 체험하실 수 있습니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Card 1: Caregiver */}
          <div className="bg-white rounded-2xl p-6 border-2 border-[#176B68]/20 hover:border-[#176B68] shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4 group">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl bg-[#176B68]/10 text-[#176B68] flex items-center justify-center font-bold">
                <UserCheck className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-[#176B68] bg-[#176B68]/10 px-2 py-0.5 rounded-full">
                이용자 및 가족
              </span>
              <h3 className="text-xl font-bold text-[#253238]">이용자·보호자</h3>
              <p className="text-xs sm:text-sm text-[#5C6F68] leading-relaxed">
                어르신의 질환·불편 부위를 AI로 사전문진하고, 가까운 검증 전문가를 예약하여 사진이 담긴 안심리포트를 받습니다.
              </p>
              <ul className="text-xs text-[#5C6F68] space-y-1.5 pt-2">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#176B68]" />
                  <span>5단계 AI 사전문진 & 3단계 안전 분류</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#176B68]" />
                  <span>거리/일정/경력 기반 전문가 비교·정기구독</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#176B68]" />
                  <span>방문 후 전후 사진 슬라이더 안심리포트</span>
                </li>
              </ul>
            </div>
            <button
              onClick={() => handleRoleStart('caregiver', '/care/home')}
              className="w-full py-3 bg-[#176B68] hover:bg-[#125350] text-white font-bold rounded-xl text-sm transition-colors cursor-pointer"
            >
              보호자 화면으로 이동
            </button>
          </div>

          {/* Card 2: Practitioner */}
          <div className="bg-white rounded-2xl p-6 border-2 border-[#F28C7F]/30 hover:border-[#F28C7F] shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4 group">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl bg-[#F28C7F]/20 text-[#D96B5E] flex items-center justify-center font-bold">
                <Award className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-[#D96B5E] bg-[#F28C7F]/20 px-2 py-0.5 rounded-full">
                경력단절 재취업 & 전문인력
              </span>
              <h3 className="text-xl font-bold text-[#253238]">네일 전문가</h3>
              <p className="text-xs sm:text-sm text-[#5C6F68] leading-relaxed">
                매칭 요청 확인, 현장 체크인, 표준 위생 체크리스트, 전후 사진 및 안심리포트 작성으로 안정적인 수익을 창출합니다.
              </p>
              <ul className="text-xs text-[#5C6F68] space-y-1.5 pt-2">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#D96B5E]" />
                  <span>오늘의 방문 일정 & 이용자 최소 주의정보</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#D96B5E]" />
                  <span>1회용 멸균 도구 표준 위생 체크리스트</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#D96B5E]" />
                  <span>현장 이상징후 발견 시 안전 중단 프로세스</span>
                </li>
              </ul>
            </div>
            <button
              onClick={() => handleRoleStart('practitioner', '/pro/home')}
              className="w-full py-3 bg-[#F28C7F] hover:bg-[#e07567] text-white font-bold rounded-xl text-sm transition-colors cursor-pointer"
            >
              전문가 화면으로 이동
            </button>
          </div>

          {/* Card 3: Institution */}
          <div className="bg-white rounded-2xl p-6 border-2 border-[#8DB7A8]/40 hover:border-[#8DB7A8] shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4 group">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl bg-[#8DB7A8]/30 text-[#176B68] flex items-center justify-center font-bold">
                <Building2 className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-[#176B68] bg-[#8DB7A8]/30 px-2 py-0.5 rounded-full">
                복지관·요양시설·병원
              </span>
              <h3 className="text-xl font-bold text-[#253238]">기관 담당자</h3>
              <p className="text-xs sm:text-sm text-[#5C6F68] leading-relaxed">
                시설 내 어르신 다수 일괄 관리, 필요 네일 전문인력 자동 산출, 단체예약 및 위생관리 이력 통계를 한눈에 관리합니다.
              </p>
              <ul className="text-xs text-[#5C6F68] space-y-1.5 pt-2">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#176B68]" />
                  <span>대상자별 보호자 동의상태 및 위험도 모니터링</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#176B68]" />
                  <span>일괄 단체예약 & 필요 전문가 인력 자동 계산</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#176B68]" />
                  <span>월별 방문 통계 및 만족도 리포트</span>
                </li>
              </ul>
            </div>
            <button
              onClick={() => handleRoleStart('institution', '/org/dashboard')}
              className="w-full py-3 bg-[#8DB7A8] hover:bg-[#7ba395] text-[#176B68] font-extrabold rounded-xl text-sm transition-colors cursor-pointer"
            >
              기관 대시보드로 이동
            </button>
          </div>
        </div>
      </section>

      {/* Safety & Non-medical Clear Notice Banner */}
      <section className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-[#FAF8F3] border-2 border-[#E2DDD5] rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-[#F28C7F]/20 text-[#D96B5E] flex items-center justify-center shrink-0">
            <AlertCircle className="w-6 h-6" />
          </div>
          <div className="space-y-1 text-xs sm:text-sm text-[#5C6F68]">
            <h4 className="font-bold text-[#253238] text-base">안전한 비의료 생활관리 원칙</h4>
            <p className="leading-relaxed">
              본 서비스는 의료행위 또는 의료 진단을 제공하지 않으며, 손·발톱 위생 및 건조 피부 보습을 목적으로 합니다.
              상처, 출혈, 화농성 진물, 심한 통증 등의 징후가 있을 경우 서비스를 제공하지 않으며 의료기관 진료를 우선 안내합니다.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
