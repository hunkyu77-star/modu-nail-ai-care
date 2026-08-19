import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Sparkles,
  UserCheck,
  Building2,
  ShieldAlert,
  SlidersHorizontal,
  Volume2,
  RefreshCw,
  PhoneCall,
  Menu,
  X,
  ChevronDown
} from 'lucide-react';
import { useApp, getRoleDisplayName } from '../../context/AppContext';
import { UserRole } from '../../types';

export const Header: React.FC = () => {
  const {
    role,
    setRole,
    accessibility,
    updateAccessibility,
    speakText,
    resetDemoData,
    showToast
  } = useApp();
  
  const [showRoleModal, setShowRoleModal] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleRoleChange = (newRole: UserRole) => {
    setRole(newRole);
    setShowRoleModal(false);
    setShowMobileMenu(false);

    // Route to role home
    if (newRole === 'caregiver') navigate('/care/home');
    else if (newRole === 'practitioner') navigate('/pro/home');
    else if (newRole === 'institution') navigate('/org/dashboard');
    else if (newRole === 'admin') navigate('/admin');
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F3]/95 backdrop-blur border-b border-[#E2DDD5] shadow-xs">
      {/* Non-medical safety top banner */}
      <div className="bg-[#176B68] text-white text-xs sm:text-sm py-1.5 px-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 font-medium truncate">
            <span className="bg-[#8DB7A8]/30 px-1.5 py-0.5 rounded text-[11px] font-bold">비의료 생활관리</span>
            <span className="truncate">모두의 네일은 안전한 위생·보습 케어 플랫폼입니다.</span>
          </div>
          <div className="flex items-center gap-3 shrink-0 text-[11px] sm:text-xs">
            <span className="hidden md:inline text-white/80">응급·질환 시 119 또는 의료기관 상담</span>
            <a
              href="tel:119"
              className="flex items-center gap-1 bg-[#F28C7F] hover:bg-[#e07567] text-white font-bold px-2 py-0.5 rounded transition-colors"
              title="119 연결 안내"
            >
              <PhoneCall className="w-3 h-3" />
              <span>119 안내</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Header Bar */}
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo and Brand */}
        <div className="flex items-center gap-3">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#176B68] to-[#125350] flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5 text-[#8DB7A8]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-xl tracking-tight text-[#176B68]">모두의 네일</span>
                <span className="text-[10px] bg-[#8DB7A8]/20 text-[#176B68] px-1.5 py-0.5 rounded-full font-semibold border border-[#8DB7A8]/30">
                  AI 돌봄
                </span>
              </div>
              <p className="text-[11px] text-[#5C6F68] font-medium hidden sm:block">
                질환 정보 기반 찾아가는 네일 위생 돌봄
              </p>
            </div>
          </Link>
        </div>

        {/* Center / Right controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Accessibility Quick Toggles */}
          <div className="hidden lg:flex items-center gap-1.5 bg-[#EFECE6] p-1 rounded-xl text-xs text-[#253238]">
            <button
              onClick={() => updateAccessibility({ largeText: !accessibility.largeText })}
              className={`px-2.5 py-1 rounded-lg font-bold transition-all flex items-center gap-1 ${
                accessibility.largeText ? 'bg-[#176B68] text-white shadow-xs' : 'hover:bg-white/80'
              }`}
              title="글자 크기를 크게 확대합니다"
            >
              <span className="text-sm">가</span>
              <span className="text-xs">큰글씨</span>
            </button>
            <button
              onClick={() => updateAccessibility({ highContrast: !accessibility.highContrast })}
              className={`px-2.5 py-1 rounded-lg font-bold transition-all flex items-center gap-1 ${
                accessibility.highContrast ? 'bg-black text-yellow-300 shadow-xs' : 'hover:bg-white/80'
              }`}
              title="화면 대비를 강화합니다"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>고대비</span>
            </button>
            <button
              onClick={() => {
                const next = !accessibility.voiceGuidance;
                updateAccessibility({ voiceGuidance: next });
                if (next) speakText('음성 안내 모드가 켜졌습니다.');
                else showToast('음성 안내 모드가 꺼졌습니다.');
              }}
              className={`px-2.5 py-1 rounded-lg font-bold transition-all flex items-center gap-1 ${
                accessibility.voiceGuidance ? 'bg-[#176B68] text-white shadow-xs' : 'hover:bg-white/80'
              }`}
              title="음성 안내 기능을 켭니다"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>음성안내</span>
            </button>
          </div>

          {/* Current Role Switcher Button */}
          <button
            onClick={() => setShowRoleModal(true)}
            className="flex items-center gap-2 bg-white hover:bg-[#FAF8F3] border-2 border-[#176B68] text-[#176B68] px-3.5 py-1.5 rounded-xl font-bold text-sm shadow-xs transition-all"
            id="role-switch-btn"
          >
            <div className="w-2 h-2 rounded-full bg-[#176B68] animate-pulse" />
            <span className="hidden sm:inline text-xs text-[#5C6F68]">현재 역할:</span>
            <span>{getRoleDisplayName(role)}</span>
            <ChevronDown className="w-4 h-4 opacity-70" />
          </button>

          {/* Mobile menu button */}
          <button
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="p-2 rounded-xl bg-white border border-[#E2DDD5] text-[#253238] lg:hidden hover:bg-[#EFECE6]"
            aria-label="메뉴 열기"
          >
            {showMobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {showMobileMenu && (
        <div className="lg:hidden border-t border-[#E2DDD5] bg-[#FAF8F3] p-4 space-y-4 shadow-lg animate-in slide-in-from-top-2">
          <div className="space-y-2">
            <p className="text-xs font-bold text-[#5C6F68]">접근성 편의 설정</p>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => updateAccessibility({ largeText: !accessibility.largeText })}
                className={`p-2.5 rounded-xl text-center font-bold text-sm border ${
                  accessibility.largeText
                    ? 'bg-[#176B68] text-white border-[#176B68]'
                    : 'bg-white border-[#E2DDD5]'
                }`}
              >
                큰 글씨 {accessibility.largeText ? 'ON' : 'OFF'}
              </button>
              <button
                onClick={() => updateAccessibility({ highContrast: !accessibility.highContrast })}
                className={`p-2.5 rounded-xl text-center font-bold text-sm border ${
                  accessibility.highContrast
                    ? 'bg-black text-yellow-300 border-black'
                    : 'bg-white border-[#E2DDD5]'
                }`}
              >
                고대비 {accessibility.highContrast ? 'ON' : 'OFF'}
              </button>
              <button
                onClick={() => {
                  const next = !accessibility.voiceGuidance;
                  updateAccessibility({ voiceGuidance: next });
                  if (next) speakText('음성 안내가 켜졌습니다.');
                }}
                className={`p-2.5 rounded-xl text-center font-bold text-sm border ${
                  accessibility.voiceGuidance
                    ? 'bg-[#176B68] text-white border-[#176B68]'
                    : 'bg-white border-[#E2DDD5]'
                }`}
              >
                음성안내 {accessibility.voiceGuidance ? 'ON' : 'OFF'}
              </button>
            </div>
          </div>

          <div className="pt-2 border-t border-[#E2DDD5] flex items-center justify-between">
            <button
              onClick={resetDemoData}
              className="text-xs text-[#5C6F68] flex items-center gap-1 hover:text-[#176B68] py-1"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>데모 데이터 초기화</span>
            </button>
            <Link
              to="/care/settings"
              onClick={() => setShowMobileMenu(false)}
              className="text-xs font-bold text-[#176B68] hover:underline"
            >
              개인정보 및 설정 &gt;
            </Link>
          </div>
        </div>
      )}

      {/* Role Selection Modal */}
      {showRoleModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-[#FAF8F3] w-full max-w-lg rounded-2xl p-6 shadow-2xl border border-[#E2DDD5] space-y-5">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-bold text-[#253238]">체험할 역할을 선택하세요</h3>
                <p className="text-sm text-[#5C6F68] mt-1">
                  모두의 네일은 4가지 권한별 맞춤형 화면을 제공합니다.
                </p>
              </div>
              <button
                onClick={() => setShowRoleModal(false)}
                className="p-1 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Caregiver Role */}
              <button
                onClick={() => handleRoleChange('caregiver')}
                className={`p-4 rounded-xl border-2 text-left transition-all relative ${
                  role === 'caregiver'
                    ? 'border-[#176B68] bg-[#176B68]/5 shadow-xs'
                    : 'border-[#E2DDD5] bg-white hover:border-[#176B68]/50'
                }`}
              >
                {role === 'caregiver' && (
                  <span className="absolute top-3 right-3 text-[11px] font-extrabold bg-[#176B68] text-white px-2 py-0.5 rounded-full">
                    현재 선택
                  </span>
                )}
                <div className="w-10 h-10 rounded-lg bg-[#176B68]/10 text-[#176B68] flex items-center justify-center mb-2 font-bold">
                  <UserCheck className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-[#253238]">이용자·보호자</h4>
                <p className="text-xs text-[#5C6F68] mt-1 leading-relaxed">
                  AI 사전문진, 전문가 추천·예약, 안심리포트 확인
                </p>
              </button>

              {/* Practitioner Role */}
              <button
                onClick={() => handleRoleChange('practitioner')}
                className={`p-4 rounded-xl border-2 text-left transition-all relative ${
                  role === 'practitioner'
                    ? 'border-[#176B68] bg-[#176B68]/5 shadow-xs'
                    : 'border-[#E2DDD5] bg-white hover:border-[#176B68]/50'
                }`}
              >
                {role === 'practitioner' && (
                  <span className="absolute top-3 right-3 text-[11px] font-extrabold bg-[#176B68] text-white px-2 py-0.5 rounded-full">
                    현재 선택
                  </span>
                )}
                <div className="w-10 h-10 rounded-lg bg-[#F28C7F]/20 text-[#D96B5E] flex items-center justify-center mb-2 font-bold">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-[#253238]">네일 전문가</h4>
                <p className="text-xs text-[#5C6F68] mt-1 leading-relaxed">
                  방문 일정, 현장 체크인·전후 사진·체크리스트 작성
                </p>
              </button>

              {/* Institution Role */}
              <button
                onClick={() => handleRoleChange('institution')}
                className={`p-4 rounded-xl border-2 text-left transition-all relative ${
                  role === 'institution'
                    ? 'border-[#176B68] bg-[#176B68]/5 shadow-xs'
                    : 'border-[#E2DDD5] bg-white hover:border-[#176B68]/50'
                }`}
              >
                {role === 'institution' && (
                  <span className="absolute top-3 right-3 text-[11px] font-extrabold bg-[#176B68] text-white px-2 py-0.5 rounded-full">
                    현재 선택
                  </span>
                )}
                <div className="w-10 h-10 rounded-lg bg-[#8DB7A8]/30 text-[#176B68] flex items-center justify-center mb-2 font-bold">
                  <Building2 className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-[#253238]">기관 담당자</h4>
                <p className="text-xs text-[#5C6F68] mt-1 leading-relaxed">
                  복지관·요양원 대상자 관리, 단체예약, 이상징후 통계
                </p>
              </button>

              {/* Admin Role */}
              <button
                onClick={() => handleRoleChange('admin')}
                className={`p-4 rounded-xl border-2 text-left transition-all relative ${
                  role === 'admin'
                    ? 'border-[#176B68] bg-[#176B68]/5 shadow-xs'
                    : 'border-[#E2DDD5] bg-white hover:border-[#176B68]/50'
                }`}
              >
                {role === 'admin' && (
                  <span className="absolute top-3 right-3 text-[11px] font-extrabold bg-[#176B68] text-white px-2 py-0.5 rounded-full">
                    현재 선택
                  </span>
                )}
                <div className="w-10 h-10 rounded-lg bg-gray-200 text-gray-700 flex items-center justify-center mb-2 font-bold">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-[#253238]">플랫폼 관리자</h4>
                <p className="text-xs text-[#5C6F68] mt-1 leading-relaxed">
                  전문가 자격 검증, 안전 중단사고 모니터링, 지표 관리
                </p>
              </button>
            </div>

            <div className="pt-2 flex items-center justify-between text-xs text-[#5C6F68]">
              <span>💡 데모 모드에서는 언제든 자유롭게 역할을 전환할 수 있습니다.</span>
              <button
                onClick={() => setShowRoleModal(false)}
                className="px-4 py-2 bg-[#176B68] text-white font-bold rounded-xl"
              >
                닫기
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
