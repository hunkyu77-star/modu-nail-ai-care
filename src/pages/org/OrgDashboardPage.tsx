import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Building2,
  Users,
  CalendarCheck,
  AlertTriangle,
  FileSpreadsheet,
  PlusCircle,
  ChevronRight,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const OrgDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useApp();

  const handleBatchReportExport = () => {
    showToast('2026년 8월 시설 입소자 네일 위생관리 통합 리포트(Excel/PDF)가 다운로드되었습니다.', 'success');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6 pb-28 md:pb-16 text-[#253238]">
      {/* Facility Header Banner */}
      <div className="bg-gradient-to-r from-[#176B68] to-[#125350] text-white p-6 rounded-3xl shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs bg-[#8DB7A8]/30 px-2.5 py-0.5 rounded-full font-bold">
                서울시니어케어 마포센터
              </span>
              <span className="text-[11px] text-[#8DB7A8]">기관 B2B 파트너십 인증</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-1">
              시설 입소 어르신 위생관리 현황
            </h1>
          </div>

          <Link
            to="/org/group-booking"
            className="flex items-center gap-2 bg-[#F28C7F] hover:bg-[#e07567] text-white px-4 py-2.5 rounded-2xl text-xs font-extrabold shadow-md transition-transform hover:scale-105"
          >
            <PlusCircle className="w-4 h-4" />
            <span>단체 방문관리 일괄 예약</span>
          </Link>
        </div>

        {/* Facility KPIs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          <div className="bg-white/10 backdrop-blur-xs p-3.5 rounded-2xl border border-white/10">
            <p className="text-[11px] text-white/80">등록 수급자</p>
            <p className="text-xl font-extrabold">24명</p>
          </div>
          <div className="bg-white/10 backdrop-blur-xs p-3.5 rounded-2xl border border-white/10">
            <p className="text-[11px] text-white/80">이번 달 관리 완료</p>
            <p className="text-xl font-extrabold">18명 (75%)</p>
          </div>
          <div className="bg-white/10 backdrop-blur-xs p-3.5 rounded-2xl border border-white/10">
            <p className="text-[11px] text-white/80">이번 주 방문 예정</p>
            <p className="text-xl font-extrabold text-[#8DB7A8]">6명 (목요일)</p>
          </div>
          <div className="bg-white/10 backdrop-blur-xs p-3.5 rounded-2xl border border-white/10">
            <p className="text-[11px] text-white/80">주의 관찰 대상</p>
            <p className="text-xl font-extrabold text-[#F28C7F]">2명 (당뇨/비후)</p>
          </div>
        </div>
      </div>

      {/* Quick Action Navigation Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Link
          to="/org/recipients"
          className="bg-white p-5 rounded-2xl border border-[#E2DDD5] shadow-xs hover:border-[#176B68] transition-all flex items-center justify-between group"
        >
          <div className="space-y-1">
            <h3 className="font-bold text-sm text-[#253238]">수급자 명단 관리</h3>
            <p className="text-[11px] text-[#5C6F68]">입소자 24명 질환 및 문진 현황</p>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-[#176B68] transition-colors" />
        </Link>

        <Link
          to="/org/group-booking"
          className="bg-white p-5 rounded-2xl border border-[#E2DDD5] shadow-xs hover:border-[#176B68] transition-all flex items-center justify-between group"
        >
          <div className="space-y-1">
            <h3 className="font-bold text-sm text-[#253238]">단체 순회 예약</h3>
            <p className="text-[11px] text-[#5C6F68]">층별/병동별 전문가 팀 배정</p>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-[#176B68] transition-colors" />
        </Link>

        <Link
          to="/org/reports"
          className="bg-white p-5 rounded-2xl border border-[#E2DDD5] shadow-xs hover:border-[#176B68] transition-all flex items-center justify-between group"
        >
          <div className="space-y-1">
            <h3 className="font-bold text-sm text-[#253238]">통합 리포트 & 보호자 발송</h3>
            <p className="text-[11px] text-[#5C6F68]">전후 사진 및 소견 일괄 확인</p>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-[#176B68] transition-colors" />
        </Link>
      </div>

      {/* Upcoming Facility Care Schedule */}
      <div className="bg-white rounded-3xl p-6 border border-[#E2DDD5] shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CalendarCheck className="w-5 h-5 text-[#176B68]" />
            <h2 className="font-bold text-base text-[#253238]">이번 주 정기 순회 방문 일정</h2>
          </div>
          <button
            onClick={handleBatchReportExport}
            className="flex items-center gap-1.5 text-xs font-bold text-[#176B68] bg-[#FAF8F3] hover:bg-[#EFECE6] border border-[#E2DDD5] px-3 py-1.5 rounded-xl transition-colors"
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>월간 리포트 일괄 출력</span>
          </button>
        </div>

        <div className="space-y-3 text-xs">
          {[
            {
              team: '박서연 & 이민지 전문가 팀 (2인 1조)',
              date: '2026년 8월 27일 (목) 09:30 ~ 13:00',
              target: '2층 나눔병동 6명 (각 30~40분 소요)',
              status: '방문 확정됨'
            },
            {
              team: '최수진 전문가',
              date: '2026년 9월 03일 (목) 14:00 ~ 17:30',
              target: '3층 희망병동 4명',
              status: '배정 완료'
            }
          ].map((item, idx) => (
            <div
              key={idx}
              className="p-4 bg-[#FAF8F3] rounded-2xl border border-[#E2DDD5] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="space-y-1">
                <p className="font-bold text-sm text-[#253238]">{item.team}</p>
                <p className="text-[#176B68] font-medium">{item.date}</p>
                <p className="text-[#5C6F68]">{item.target}</p>
              </div>
              <span className="self-start sm:self-center text-xs font-bold bg-[#8DB7A8]/20 text-[#176B68] px-3 py-1 rounded-xl">
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
