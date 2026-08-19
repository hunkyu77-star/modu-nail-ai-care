import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Calendar,
  Clock,
  MapPin,
  ShieldAlert,
  Wallet,
  CheckCircle2,
  ChevronRight,
  AlertTriangle,
  FileEdit,
  Award
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const ProHomePage: React.FC = () => {
  const navigate = useNavigate();
  const { bookings, activeRecipient } = useApp();

  const todayBookings = bookings.filter(b => b.status === '방문예정' || b.status === '접수대기');

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6 pb-28 md:pb-16 text-[#253238]">
      {/* Top Pro Greeting & KPI Stats */}
      <div className="bg-gradient-to-r from-[#176B68] to-[#1d7d79] text-white p-6 rounded-3xl shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs bg-[#8DB7A8]/30 px-2.5 py-0.5 rounded-full font-bold">
                박서연 전문가 (경력 12년)
              </span>
              <span className="text-[11px] text-[#8DB7A8]">위생교육 100% 이수</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-1">
              오늘의 방문 일정 (2건)
            </h1>
          </div>

          <Link
            to="/pro/earnings"
            className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-2xl border border-white/20 text-xs font-bold transition-colors"
          >
            <Wallet className="w-4 h-4 text-[#8DB7A8]" />
            <span>이번 달 예상 정산: 1,480,000원</span>
          </Link>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-1">
          <div className="bg-white/10 backdrop-blur-xs p-3 rounded-2xl border border-white/10 text-center">
            <p className="text-[11px] text-white/80">오늘 방문 예정</p>
            <p className="text-lg sm:text-xl font-extrabold">2건</p>
          </div>
          <div className="bg-white/10 backdrop-blur-xs p-3 rounded-2xl border border-white/10 text-center">
            <p className="text-[11px] text-white/80">신규 매칭 요청</p>
            <p className="text-lg sm:text-xl font-extrabold text-[#F28C7F]">1건 대기</p>
          </div>
          <div className="bg-white/10 backdrop-blur-xs p-3 rounded-2xl border border-white/10 text-center">
            <p className="text-[11px] text-white/80">누적 안심 평점</p>
            <p className="text-lg sm:text-xl font-extrabold">★ 4.92</p>
          </div>
        </div>
      </div>

      {/* Mandatory Hygiene & Safety Rules Banner */}
      <div className="bg-[#FFF8EE] border border-[#F3B062] p-4 rounded-2xl flex items-start gap-3 text-xs text-[#8C5E00]">
        <AlertTriangle className="w-4 h-4 text-[#E67E22] shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-bold text-sm">전문가 표준 안전 수칙 안내</p>
          <p className="leading-relaxed">
            1. 모든 방문에는 <strong>1회용 개별 멸균 포장 키트</strong>를 사용해야 합니다.<br />
            2. 현장에서 상처나 진물, 출혈 관찰 시 즉시 서비스를 중단하고 [현장기록 - 서비스 중단]을 등록하세요.
          </p>
        </div>
      </div>

      {/* Today's Schedule Visits List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-[#253238] flex items-center gap-2">
            <Calendar className="w-5 h-5 text-[#176B68]" />
            <span>오늘의 방문 대상자 목록</span>
          </h2>
          <span className="text-xs text-[#5C6F68]">방문 순서대로 정렬됨</span>
        </div>

        {todayBookings.map(booking => (
          <div
            key={booking.id}
            className="bg-white rounded-3xl p-5 sm:p-6 border-2 border-[#176B68]/30 shadow-xs space-y-4"
          >
            {/* Header info */}
            <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#E2DDD5] pb-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-extrabold bg-[#176B68] text-white px-2.5 py-0.5 rounded-full">
                    {booking.timeSlot}
                  </span>
                  <span className="text-xs font-bold text-[#E67E22] bg-[#FFF8EE] px-2 py-0.5 rounded-full border border-[#F3B062]/30">
                    주의등급: 주황 (당뇨 주의)
                  </span>
                </div>
                <h3 className="text-xl font-extrabold text-[#253238]">
                  {booking.recipientName} ({booking.selectedServices.join(', ')})
                </h3>
              </div>

              <span className="text-xs font-bold bg-[#8DB7A8]/20 text-[#176B68] px-3 py-1 rounded-xl">
                {booking.status}
              </span>
            </div>

            {/* Address & Environment details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#FAF8F3] p-4 rounded-2xl border border-[#E2DDD5] text-xs">
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5 text-[#253238] font-bold">
                  <MapPin className="w-4 h-4 text-[#176B68]" />
                  <span>{booking.address}</span>
                </div>
                <p className="text-[#5C6F68]">
                  방문 환경: 엘리베이터 있음 / 반려동물 없음 / 1층 주차 가능
                </p>
              </div>

              <div className="space-y-1 sm:border-l sm:border-[#E2DDD5] sm:pl-3">
                <p className="text-[#5C6F68]">
                  <strong>주의사항:</strong> 당뇨약 복용 중이시므로 니퍼 사용 배제, 부드러운 파일링 및 고보습 밤 케어 진행.
                </p>
              </div>
            </div>

            {/* Actions: Start Onsite Care */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <Link
                to={`/pro/visits/${booking.id}`}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#176B68] hover:bg-[#125350] text-white font-extrabold text-xs sm:text-sm px-6 py-3 rounded-2xl shadow-md transition-transform hover:scale-[1.02]"
              >
                <FileEdit className="w-4 h-4" />
                <span>현장 체크인 및 관리기록 작성 시작 &gt;</span>
              </Link>

              <button
                onClick={() => navigate('/care/bookings')}
                className="text-xs font-bold text-[#5C6F68] hover:text-[#176B68] px-3 py-2"
              >
                보호자 메시지 확인
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
