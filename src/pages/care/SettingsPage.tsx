import React, { useState } from 'react';
import {
  User,
  SlidersHorizontal,
  Volume2,
  Download,
  Trash2,
  ShieldCheck,
  RefreshCw,
  Bell,
  CheckCircle2,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const SettingsPage: React.FC = () => {
  const {
    accessibility,
    updateAccessibility,
    speakText,
    recipients,
    resetDemoData,
    showToast
  } = useApp();

  const [notificationEnabled, setNotificationEnabled] = useState(true);

  const handleDownloadPersonalData = () => {
    const exportData = {
      recipients,
      exportDate: new Date().toISOString(),
      service: '모두의 네일'
    };
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `modu_nail_personal_data_${Date.now()}.json`;
    a.click();
    showToast('개인정보 및 관리 이력 데이터가 다운로드되었습니다.', 'success');
  };

  const handleDeletePersonalData = () => {
    if (window.confirm('정말로 모든 개인정보와 등록된 문진 사진을 영구 파기하시겠습니까?')) {
      resetDemoData();
      showToast('개인정보 및 임시 저장 데이터가 안전하게 파기되었습니다.', 'info');
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 space-y-6 pb-28 md:pb-16 text-[#253238]">
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-[#E2DDD5] shadow-xs space-y-1">
        <h1 className="text-xl sm:text-2xl font-extrabold text-[#176B68] flex items-center gap-2">
          <User className="w-6 h-6" />
          <span>마이페이지 및 설정</span>
        </h1>
        <p className="text-xs text-[#5C6F68]">
          돌봄 대상자 관리, 시니어 접근성 편의 설정 및 개인정보 권리를 관리하세요.
        </p>
      </div>

      {/* Accessibility Controls */}
      <div className="bg-white rounded-3xl p-6 border border-[#E2DDD5] shadow-xs space-y-4">
        <div className="flex items-center gap-2 border-b border-[#E2DDD5] pb-3">
          <SlidersHorizontal className="w-5 h-5 text-[#176B68]" />
          <h2 className="font-bold text-base text-[#253238]">시니어 친화 접근성 설정</h2>
        </div>

        <div className="space-y-3 text-xs">
          {/* Large text */}
          <div className="flex items-center justify-between p-3.5 bg-[#FAF8F3] rounded-2xl border border-[#E2DDD5]">
            <div>
              <p className="font-bold text-[#253238] text-sm">큰 글씨 모드</p>
              <p className="text-[11px] text-[#5C6F68]">전체 화면의 글씨와 버튼 크기를 확대합니다.</p>
            </div>
            <button
              onClick={() => updateAccessibility({ largeText: !accessibility.largeText })}
              className={`w-12 h-6 rounded-full transition-colors relative ${
                accessibility.largeText ? 'bg-[#176B68]' : 'bg-gray-300'
              }`}
            >
              <span
                className={`w-5 h-5 rounded-full bg-white absolute top-0.5 transition-transform ${
                  accessibility.largeText ? 'translate-x-6' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>

          {/* High contrast */}
          <div className="flex items-center justify-between p-3.5 bg-[#FAF8F3] rounded-2xl border border-[#E2DDD5]">
            <div>
              <p className="font-bold text-[#253238] text-sm">고대비 모드</p>
              <p className="text-[11px] text-[#5C6F68]">시인성을 높이기 위해 배경과 글자의 대비를 극대화합니다.</p>
            </div>
            <button
              onClick={() => updateAccessibility({ highContrast: !accessibility.highContrast })}
              className={`w-12 h-6 rounded-full transition-colors relative ${
                accessibility.highContrast ? 'bg-[#176B68]' : 'bg-gray-300'
              }`}
            >
              <span
                className={`w-5 h-5 rounded-full bg-white absolute top-0.5 transition-transform ${
                  accessibility.highContrast ? 'translate-x-6' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>

          {/* Voice Guidance */}
          <div className="flex items-center justify-between p-3.5 bg-[#FAF8F3] rounded-2xl border border-[#E2DDD5]">
            <div>
              <p className="font-bold text-[#253238] text-sm">음성 안내 (TTS)</p>
              <p className="text-[11px] text-[#5C6F68]">핵심 안전 가이드와 문진 결과를 한국어 음성으로 들려줍니다.</p>
            </div>
            <button
              onClick={() => {
                const next = !accessibility.voiceGuidance;
                updateAccessibility({ voiceGuidance: next });
                if (next) speakText('음성 안내 기능이 켜졌습니다.');
              }}
              className={`w-12 h-6 rounded-full transition-colors relative ${
                accessibility.voiceGuidance ? 'bg-[#176B68]' : 'bg-gray-300'
              }`}
            >
              <span
                className={`w-5 h-5 rounded-full bg-white absolute top-0.5 transition-transform ${
                  accessibility.voiceGuidance ? 'translate-x-6' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Connected Recipients List */}
      <div className="bg-white rounded-3xl p-6 border border-[#E2DDD5] shadow-xs space-y-4">
        <h2 className="font-bold text-base text-[#253238] border-b border-[#E2DDD5] pb-3">
          등록된 돌봄 대상자 ({recipients.length}명)
        </h2>
        <div className="space-y-2">
          {recipients.map(r => (
            <div
              key={r.id}
              className="p-4 bg-[#FAF8F3] rounded-2xl border border-[#E2DDD5] flex items-center justify-between text-xs"
            >
              <div>
                <p className="font-bold text-[#253238] text-sm">
                  {r.name} 님 ({r.age}세, {r.relationship})
                </p>
                <p className="text-[11px] text-[#5C6F68]">{r.address} {r.addressDetail}</p>
                <p className="text-[11px] text-[#176B68] font-medium mt-0.5">이동 상태: {r.mobilityNeeds}</p>
              </div>
              <span className="text-[11px] bg-[#8DB7A8]/20 text-[#176B68] px-2.5 py-1 rounded-full font-bold">
                보호자 연결됨
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Privacy and Data Rights */}
      <div className="bg-white rounded-3xl p-6 border border-[#E2DDD5] shadow-xs space-y-4">
        <div className="flex items-center gap-2 border-b border-[#E2DDD5] pb-3">
          <ShieldCheck className="w-5 h-5 text-[#176B68]" />
          <h2 className="font-bold text-base text-[#253238]">개인정보 관리 및 데이터 권리</h2>
        </div>

        <div className="text-xs text-[#5C6F68] space-y-2 leading-relaxed">
          <p>
            모두의 네일은 개인정보보호법에 따라 민감정보를 안전하게 보호하며 언제든 열람, 다운로드 또는 영구 삭제를 요청하실 수 있습니다.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <button
            onClick={handleDownloadPersonalData}
            className="flex items-center justify-center gap-2 p-3 bg-[#FAF8F3] hover:bg-[#EFECE6] border border-[#E2DDD5] rounded-2xl text-xs font-bold text-[#176B68] transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>내 개인정보·이력 다운로드</span>
          </button>
          <button
            onClick={handleDeletePersonalData}
            className="flex items-center justify-center gap-2 p-3 bg-red-50 hover:bg-red-100 border border-red-200 rounded-2xl text-xs font-bold text-red-600 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            <span>개인정보 영구 삭제 요청</span>
          </button>
        </div>
      </div>

      {/* Reset Demo Data */}
      <div className="pt-2 text-center">
        <button
          onClick={resetDemoData}
          className="inline-flex items-center gap-1.5 text-xs text-[#6A7B76] hover:text-[#176B68] underline"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>전체 데모 데이터 초기화하기</span>
        </button>
      </div>
    </div>
  );
};
