import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  Calendar,
  Clock,
  Sparkles,
  CheckCircle2,
  Building,
  ShieldCheck,
  Award,
  ChevronRight
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const OrgGroupBookingPage: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useApp();

  const [selectedWing, setSelectedWing] = useState('2층 나눔병동');
  const [selectedDate, setSelectedDate] = useState('2026-08-27');
  const [selectedTime, setSelectedTime] = useState('09:30 ~ 13:00 (오전)');
  const [assignedTeam, setAssignedTeam] = useState('박서연 & 이민지 2인 1조 전문가 팀');

  const facilityResidents = [
    { id: 'r1', name: '김영희 어르신 (201호)', checked: true, note: '당뇨 주의' },
    { id: 'r2', name: '이순자 어르신 (202호)', checked: true, note: '각질 보습' },
    { id: 'r3', name: '박정남 어르신 (203호)', checked: true, note: '두꺼운 발톱' },
    { id: 'r4', name: '최봉숙 어르신 (204호)', checked: true, note: '손·발톱 정리' },
    { id: 'r5', name: '황영식 어르신 (205호)', checked: true, note: '손톱 비후' },
    { id: 'r6', name: '조순옥 어르신 (206호)', checked: true, note: '건조성 각질' }
  ];

  const [recipientsList, setRecipientsList] = useState(facilityResidents);

  const selectedCount = recipientsList.filter(r => r.checked).length;
  const baseCostPerPerson = 45000;
  const groupDiscount = 0.15; // 15% group discount
  const totalAmount = Math.round(selectedCount * baseCostPerPerson * (1 - groupDiscount));

  const handleToggle = (id: string) => {
    setRecipientsList(prev =>
      prev.map(r => (r.id === id ? { ...r, checked: !r.checked } : r))
    );
  };

  const handleGroupBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedCount === 0) {
      showToast('최소 1명 이상의 입소 어르신을 선택해 주세요.', 'warning');
      return;
    }
    showToast(`${selectedCount}명의 단체 순회 방문 예약이 완료되었습니다. 담당 전문가 팀에 일정이 전달되었습니다.`, 'success');
    navigate('/org/dashboard');
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 space-y-6 pb-28 md:pb-16 text-[#253238]">
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-[#E2DDD5] shadow-xs space-y-1">
        <h1 className="text-xl sm:text-2xl font-extrabold text-[#176B68] flex items-center gap-2">
          <Building className="w-6 h-6" />
          <span>기관 단체 순회 방문관리 일괄 예약</span>
        </h1>
        <p className="text-xs text-[#5C6F68]">
          병동별 입소 어르신들을 일괄 선택하여 검증된 전문가 2인 1조 팀을 효율적으로 배정합니다.
        </p>
      </div>

      <form onSubmit={handleGroupBookingSubmit} className="space-y-6">
        {/* Step 1: Target Wing & Date */}
        <div className="bg-white rounded-3xl p-6 border border-[#E2DDD5] shadow-xs space-y-4">
          <h2 className="font-bold text-base text-[#253238] flex items-center gap-2">
            <Calendar className="w-5 h-5 text-[#176B68]" />
            <span>1. 방문 병동 및 일정 선택</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div>
              <label className="block font-bold text-[#5C6F68] mb-1">대상 병동</label>
              <select
                value={selectedWing}
                onChange={e => setSelectedWing(e.target.value)}
                className="w-full bg-[#FAF8F3] border border-[#E2DDD5] rounded-xl p-2.5 font-bold text-[#253238]"
              >
                <option value="2층 나눔병동">2층 나눔병동 (6명 거주)</option>
                <option value="3층 희망병동">3층 희망병동 (8명 거주)</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-[#5C6F68] mb-1">방문 희망일</label>
              <select
                value={selectedDate}
                onChange={e => setSelectedDate(e.target.value)}
                className="w-full bg-[#FAF8F3] border border-[#E2DDD5] rounded-xl p-2.5 font-bold text-[#253238]"
              >
                <option value="2026-08-27">2026년 8월 27일 (목요일)</option>
                <option value="2026-09-03">2026년 9월 03일 (목요일)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Step 2: Recipients Selection */}
        <div className="bg-white rounded-3xl p-6 border border-[#E2DDD5] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-base text-[#253238] flex items-center gap-2">
              <Users className="w-5 h-5 text-[#176B68]" />
              <span>2. 단체 관리 대상 어르신 선택 ({selectedCount}명 선택됨)</span>
            </h2>
            <button
              type="button"
              onClick={() =>
                setRecipientsList(prev =>
                  prev.map(r => ({ ...r, checked: prev.some(x => !x.checked) }))
                )
              }
              className="text-xs text-[#176B68] font-bold hover:underline"
            >
              전체 선택 / 해제
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            {recipientsList.map(r => (
              <label
                key={r.id}
                className={`p-3.5 rounded-2xl border flex items-center justify-between cursor-pointer transition-colors ${
                  r.checked ? 'bg-[#EBF7F2] border-[#8DB7A8]' : 'bg-[#FAF8F3] border-[#E2DDD5]'
                }`}
              >
                <div>
                  <p className="font-bold text-[#253238]">{r.name}</p>
                  <p className="text-[11px] text-[#5C6F68]">{r.note}</p>
                </div>
                <input
                  type="checkbox"
                  checked={r.checked}
                  onChange={() => handleToggle(r.id)}
                  className="w-4 h-4 text-[#176B68] rounded"
                />
              </label>
            ))}
          </div>
        </div>

        {/* Step 3: Assigned Expert Team */}
        <div className="bg-white rounded-3xl p-6 border border-[#E2DDD5] shadow-xs space-y-3">
          <h2 className="font-bold text-base text-[#253238] flex items-center gap-2">
            <Award className="w-5 h-5 text-[#176B68]" />
            <span>3. AI 추천 전담 방문팀 배정</span>
          </h2>

          <div className="p-4 bg-[#FAF8F3] rounded-2xl border border-[#E2DDD5] text-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-extrabold text-[#176B68] text-sm">{assignedTeam}</span>
              <span className="bg-[#8DB7A8]/20 text-[#176B68] font-bold px-2 py-0.5 rounded-md">
                위생 1등급 인증팀
              </span>
            </div>
            <p className="text-[#5C6F68]">
              • 1회용 멸균 포장 키트 6세트 지참 방문<br />
              • 어르신 1인당 35분 집중 생활 위생관리 수행 후 개별 리포트 전송
            </p>
          </div>
        </div>

        {/* Summary & Price */}
        <div className="bg-[#FAF8F3] p-5 rounded-3xl border border-[#E2DDD5] space-y-3 text-xs">
          <div className="flex justify-between text-[#5C6F68]">
            <span>선택 인원 및 기본 단가</span>
            <span>{selectedCount}명 × 45,000원 = {(selectedCount * baseCostPerPerson).toLocaleString()}원</span>
          </div>
          <div className="flex justify-between text-[#176B68] font-bold">
            <span>기관 B2B 단체 15% 할인</span>
            <span>-{Math.round(selectedCount * baseCostPerPerson * groupDiscount).toLocaleString()}원</span>
          </div>
          <div className="border-t border-[#E2DDD5] pt-2 flex justify-between text-base font-extrabold text-[#253238]">
            <span>기관 결제 예정 총액</span>
            <span className="text-[#176B68] text-lg">{totalAmount.toLocaleString()}원</span>
          </div>
        </div>

        {/* Submit CTA */}
        <button
          type="submit"
          className="w-full py-4 bg-[#176B68] hover:bg-[#125350] text-white font-extrabold text-base rounded-2xl shadow-lg transition-transform hover:scale-[1.01]"
        >
          {selectedCount}명 단체 순회 예약 확정하기 ({totalAmount.toLocaleString()}원)
        </button>
      </form>
    </div>
  );
};
