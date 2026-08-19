import React, { useState } from 'react';
import {
  Users,
  Search,
  Plus,
  AlertTriangle,
  CheckCircle2,
  FileText,
  Building,
  Sparkles
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const OrgRecipientsPage: React.FC = () => {
  const { showToast } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedWing, setSelectedWing] = useState('all');

  const facilityRecipients = [
    {
      id: 'rec-org-1',
      name: '김영희',
      age: 76,
      room: '2층 201호',
      conditions: ['당뇨', '손발톱 비후'],
      safetyLevel: 'amber',
      lastCareDate: '2026-07-15',
      nextRecommendedDate: '2026-08-27',
      guardianPhone: '010-3344-****'
    },
    {
      id: 'rec-org-2',
      name: '이순자',
      age: 82,
      room: '2층 202호',
      conditions: ['골다공증', '각질 건조'],
      safetyLevel: 'green',
      lastCareDate: '2026-07-20',
      nextRecommendedDate: '2026-08-27',
      guardianPhone: '010-5566-****'
    },
    {
      id: 'rec-org-3',
      name: '박정남',
      age: 79,
      room: '3층 301호',
      conditions: ['혈액응고제 복용', '파키오니키아'],
      safetyLevel: 'amber',
      lastCareDate: '2026-06-30',
      nextRecommendedDate: '2026-08-27',
      guardianPhone: '010-7788-****'
    },
    {
      id: 'rec-org-4',
      name: '정순복',
      age: 85,
      room: '3층 304호',
      conditions: ['침상안정(와상)', '건조피부'],
      safetyLevel: 'green',
      lastCareDate: '2026-08-01',
      nextRecommendedDate: '2026-09-12',
      guardianPhone: '010-9900-****'
    }
  ];

  const filtered = facilityRecipients.filter(r => {
    if (searchTerm && !r.name.includes(searchTerm) && !r.room.includes(searchTerm)) {
      return false;
    }
    if (selectedWing === '2f' && !r.room.includes('2층')) return false;
    if (selectedWing === '3f' && !r.room.includes('3층')) return false;
    return true;
  });

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6 pb-28 md:pb-16 text-[#253238]">
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-[#E2DDD5] shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-[#176B68] flex items-center gap-2">
            <Users className="w-6 h-6" />
            <span>입소 어르신 수급자 관리 ({facilityRecipients.length}명)</span>
          </h1>
          <p className="text-xs text-[#5C6F68]">
            호실별 입소자의 질환 정보, 주의 등급 및 이전 관리 주기를 통합 관리합니다.
          </p>
        </div>

        <button
          onClick={() => showToast('신규 입소 어르신 등록 폼이 열립니다.', 'info')}
          className="flex items-center gap-1.5 bg-[#176B68] hover:bg-[#125350] text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-xs transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>신규 수급자 등록</span>
        </button>
      </div>

      {/* Filter and Search */}
      <div className="bg-[#FAF8F3] p-3.5 rounded-2xl border border-[#E2DDD5] flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <span className="font-bold text-[#5C6F68]">병동 필터:</span>
          {['all', '2f', '3f'].map(w => (
            <button
              key={w}
              onClick={() => setSelectedWing(w)}
              className={`px-3 py-1.5 rounded-xl font-bold transition-colors ${
                selectedWing === w
                  ? 'bg-[#176B68] text-white'
                  : 'bg-white text-[#5C6F68] border border-[#E2DDD5]'
              }`}
            >
              {w === 'all' ? '전체 병동' : w === '2f' ? '2층 나눔병동' : '3층 희망병동'}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="이름 또는 호실 검색..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="bg-white border border-[#E2DDD5] rounded-xl pl-8 pr-3 py-1.5 text-xs focus:ring-2 focus:ring-[#176B68] focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Recipients Cards */}
      <div className="space-y-3">
        {filtered.map(r => (
          <div
            key={r.id}
            className="bg-white p-5 rounded-3xl border border-[#E2DDD5] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-base text-[#253238]">
                  {r.name} 어르신 ({r.age}세)
                </span>
                <span className="text-xs bg-gray-100 text-[#5C6F68] px-2 py-0.5 rounded-md font-bold">
                  {r.room}
                </span>
                <span
                  className={`text-xs px-2.5 py-0.5 rounded-full font-bold ${
                    r.safetyLevel === 'green'
                      ? 'bg-[#EBF7F2] text-[#176B68]'
                      : 'bg-[#FFF8EE] text-[#E67E22] border border-[#F3B062]/30'
                  }`}
                >
                  {r.safetyLevel === 'green' ? '초록 (일반)' : '주황 (사전주의)'}
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {r.conditions.map(c => (
                  <span
                    key={c}
                    className="text-[11px] bg-[#FAF8F3] text-[#5C6F68] border border-[#E2DDD5] px-2 py-0.5 rounded-md"
                  >
                    {c}
                  </span>
                ))}
              </div>

              <p className="text-[11px] text-[#5C6F68]">
                이전 관리: {r.lastCareDate} | 권장 주기: {r.nextRecommendedDate} | 보호자: {r.guardianPhone}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => showToast(`${r.name} 님의 이전 관리 상세 리포트를 조회합니다.`, 'info')}
                className="flex items-center gap-1 text-xs font-bold text-[#176B68] bg-[#FAF8F3] hover:bg-[#EFECE6] border border-[#E2DDD5] px-3.5 py-2 rounded-xl transition-colors"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>문진/리포트 이력</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
