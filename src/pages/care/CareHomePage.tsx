import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Sparkles,
  CalendarCheck,
  ClipboardCheck,
  ChevronRight,
  UserPlus,
  Clock,
  MapPin,
  FileText,
  AlertTriangle,
  ShoppingBag,
  Heart,
  CheckCircle,
  ExternalLink
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CARE_PRODUCTS } from '../../data/mockData';

export const CareHomePage: React.FC = () => {
  const navigate = useNavigate();
  const {
    recipients,
    selectedRecipientId,
    setSelectedRecipientId,
    activeRecipient,
    bookings,
    reports,
    showToast
  } = useApp();

  const [showAddRecipientModal, setShowAddRecipientModal] = useState(false);
  const [newRecipientName, setNewRecipientName] = useState('');
  const [newRecipientAge, setNewRecipientAge] = useState(75);
  const [newRecipientRelation, setNewRecipientRelation] = useState('모친');
  const { addRecipient } = useApp();

  const upcomingBooking = bookings.find(b => b.status === '방문예정' || b.status === '접수대기');
  const latestReport = reports[0];

  const handleCreateRecipient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRecipientName.trim()) {
      showToast('성함을 입력해 주세요.', 'warning');
      return;
    }
    addRecipient({
      name: newRecipientName,
      age: Number(newRecipientAge),
      gender: '여성',
      relationship: newRecipientRelation,
      guardianName: '보호자',
      guardianPhone: '010-0000-0000',
      address: '서울특별시 마포구 백범로 123',
      addressDetail: '101동',
      mobilityNeeds: '자립보행',
      homeEnvironment: {
        hasElevator: true,
        hasStairsOnly: false,
        parkingAvailable: true,
        hasPets: false,
        isInstitution: false
      }
    });
    setShowAddRecipientModal(false);
    setNewRecipientName('');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6 pb-24 md:pb-12 text-[#253238]">
      {/* Top Recipient Switcher Bar */}
      <div className="bg-white p-4 rounded-2xl border border-[#E2DDD5] shadow-2xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-[#5C6F68]">현재 돌봄 대상:</span>
          <select
            value={selectedRecipientId}
            onChange={e => setSelectedRecipientId(e.target.value)}
            className="bg-[#FAF8F3] border border-[#E2DDD5] font-bold text-sm text-[#176B68] rounded-xl px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#176B68]"
          >
            {recipients.map(r => (
              <option key={r.id} value={r.id}>
                {r.name} 님 ({r.age}세, {r.relationship})
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={() => setShowAddRecipientModal(true)}
          className="flex items-center gap-1 text-xs font-bold text-[#176B68] bg-[#8DB7A8]/20 hover:bg-[#8DB7A8]/30 px-3 py-1.5 rounded-xl transition-colors"
        >
          <UserPlus className="w-3.5 h-3.5" />
          <span>새 대상자 등록</span>
        </button>
      </div>

      {/* Greeting Banner */}
      <div className="bg-gradient-to-r from-[#176B68] to-[#1d7d79] text-white p-6 rounded-3xl shadow-sm space-y-3 relative overflow-hidden">
        <div className="relative z-10 space-y-1">
          <p className="text-xs font-bold text-[#8DB7A8]">안녕하세요, 보호자님</p>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {activeRecipient?.name} 어르신의<br />
            편안한 손·발 건강을 돕습니다.
          </h1>
          <p className="text-xs sm:text-sm text-white/80 pt-1">
            27년 노하우 AI 사전문진으로 맞춤형 안전 등급을 확인하고 신뢰할 수 있는 전문가를 만나보세요.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="relative z-10 pt-3 flex flex-wrap gap-2.5">
          <Link
            to="/care/intake"
            className="flex items-center gap-2 bg-[#F28C7F] hover:bg-[#e07567] text-white font-bold text-sm px-4 py-2.5 rounded-xl shadow-xs transition-colors"
          >
            <Sparkles className="w-4 h-4" />
            <span>AI 사전문진 시작</span>
          </Link>
          <Link
            to="/care/experts"
            className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold text-sm px-4 py-2.5 rounded-xl border border-white/20 transition-colors"
          >
            <CalendarCheck className="w-4 h-4" />
            <span>방문관리 예약</span>
          </Link>
        </div>
      </div>

      {/* Next Upcoming Booking Card */}
      {upcomingBooking && (
        <div className="bg-white rounded-2xl p-5 border-2 border-[#176B68]/30 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#176B68] animate-pulse" />
              <span className="font-bold text-sm text-[#176B68]">다음 방문 관리 일정</span>
            </div>
            <span className="text-xs font-bold bg-[#176B68]/10 text-[#176B68] px-2.5 py-0.5 rounded-full">
              {upcomingBooking.status}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-1">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-base font-extrabold text-[#253238]">
                <Clock className="w-4 h-4 text-[#176B68]" />
                <span>{upcomingBooking.date} {upcomingBooking.timeSlot}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#5C6F68]">
                <MapPin className="w-3.5 h-3.5" />
                <span>{upcomingBooking.address}</span>
              </div>
              <p className="text-xs text-[#5C6F68]">
                담당 전문가: <strong className="text-[#253238]">{upcomingBooking.practitionerName}</strong> ({upcomingBooking.selectedServices.join(', ')})
              </p>
            </div>

            <Link
              to="/care/bookings"
              className="flex items-center gap-1 text-xs font-bold bg-[#FAF8F3] hover:bg-[#EFECE6] border border-[#E2DDD5] text-[#176B68] px-3.5 py-2 rounded-xl transition-colors shrink-0"
            >
              <span>예약 상세·메시지</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      )}

      {/* Quick Access Section: AI Intake & Recent Report */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Left: AI Intake Card */}
        <div className="bg-white rounded-2xl p-5 border border-[#E2DDD5] shadow-xs flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="w-9 h-9 rounded-xl bg-[#8DB7A8]/20 text-[#176B68] flex items-center justify-center font-bold">
              <ClipboardCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-lg text-[#253238]">AI 안전 사전문진</h3>
            <p className="text-xs text-[#5C6F68] leading-relaxed">
              어르신의 질환, 복용약, 출혈 위험과 손·발 사진을 분석하여 3단계 안전 관리 가능 여부를 즉시 산출합니다.
            </p>
          </div>
          <Link
            to="/care/intake"
            className="flex items-center justify-between text-xs font-bold text-[#176B68] bg-[#FAF8F3] hover:bg-[#EFECE6] p-3 rounded-xl border border-[#E2DDD5] transition-colors"
          >
            <span>사전문진 작성 / 수정하기</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Right: Guardian Report Card */}
        <div className="bg-white rounded-2xl p-5 border border-[#E2DDD5] shadow-xs flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="w-9 h-9 rounded-xl bg-[#F28C7F]/20 text-[#D96B5E] flex items-center justify-center font-bold">
              <FileText className="w-5 h-5" />
            </div>
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-lg text-[#253238]">최근 안심리포트</h3>
              <span className="text-[11px] text-[#5C6F68]">{latestReport?.visitDate.split(' ')[0]}</span>
            </div>
            <p className="text-xs text-[#5C6F68] leading-relaxed">
              전문가의 관리 전후 사진 비교, 관찰 소견, 권장 관리주기(6주)를 투명하게 확인하실 수 있습니다.
            </p>
          </div>
          <Link
            to={`/care/reports/${latestReport?.id || 'rep-100'}`}
            className="flex items-center justify-between text-xs font-bold text-[#D96B5E] bg-[#FAF8F3] hover:bg-[#EFECE6] p-3 rounded-xl border border-[#E2DDD5] transition-colors"
          >
            <span>전후 사진 안심리포트 열람</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Recommended Care Products (Sponsored notice & allergy guidance) */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <ShoppingBag className="w-4 h-4 text-[#176B68]" />
            <h2 className="font-bold text-base text-[#253238]">어르신 맞춤 추천 위생·보습 용품</h2>
          </div>
          <span className="text-[11px] text-[#6A7B76] bg-gray-100 px-2 py-0.5 rounded">광고 포함</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {CARE_PRODUCTS.map(product => (
            <div
              key={product.id}
              className="bg-white rounded-2xl p-4 border border-[#E2DDD5] shadow-2xs space-y-2 flex flex-col justify-between"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-[#176B68] bg-[#8DB7A8]/20 px-1.5 py-0.5 rounded">
                    {product.category}
                  </span>
                  <span className="text-xs font-bold text-[#253238]">
                    {product.price.toLocaleString()}원
                  </span>
                </div>
                <h4 className="text-xs font-bold text-[#253238] line-clamp-1">{product.name}</h4>
                <p className="text-[11px] text-[#5C6F68] line-clamp-2">{product.description}</p>
              </div>

              <div className="pt-2 border-t border-[#E2DDD5] text-[10px] text-[#8C7A6B]">
                <p>⚠️ <strong>성분 주의:</strong> {product.allergyNotice}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 119 & Non-medical fixed reminder */}
      <div className="bg-[#FAF8F3] border border-[#E2DDD5] p-4 rounded-2xl flex items-center justify-between gap-3 text-xs text-[#5C6F68]">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-[#F28C7F] shrink-0" />
          <span>
            모두의 네일은 <strong>비의료 생활관리</strong>입니다. 피부 상처·출혈·염증 발생 시 119 또는 의료기관 상담을 권고합니다.
          </span>
        </div>
        <a
          href="tel:119"
          className="shrink-0 bg-[#F28C7F] text-white font-bold px-2.5 py-1 rounded-lg hover:bg-[#e07567] transition-colors"
        >
          119 안내
        </a>
      </div>

      {/* Add Recipient Modal */}
      {showAddRecipientModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FAF8F3] w-full max-w-md rounded-2xl p-6 shadow-xl border border-[#E2DDD5] space-y-4">
            <h3 className="text-lg font-bold text-[#253238]">새 돌봄 대상자 등록</h3>
            <form onSubmit={handleCreateRecipient} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-[#5C6F68] mb-1">
                  대상자 성함 *
                </label>
                <input
                  type="text"
                  required
                  placeholder="예: 홍길동"
                  value={newRecipientName}
                  onChange={e => setNewRecipientName(e.target.value)}
                  className="w-full bg-white border border-[#E2DDD5] rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-[#176B68] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold text-[#5C6F68] mb-1">
                    연령 (만 나이)
                  </label>
                  <input
                    type="number"
                    value={newRecipientAge}
                    onChange={e => setNewRecipientAge(Number(e.target.value))}
                    className="w-full bg-white border border-[#E2DDD5] rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-[#176B68] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#5C6F68] mb-1">
                    보호자와의 관계
                  </label>
                  <select
                    value={newRecipientRelation}
                    onChange={e => setNewRecipientRelation(e.target.value)}
                    className="w-full bg-white border border-[#E2DDD5] rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-[#176B68] focus:outline-none"
                  >
                    <option value="모친">모친</option>
                    <option value="부친">부친</option>
                    <option value="본인">본인</option>
                    <option value="배우자">배우자</option>
                    <option value="기타">기타</option>
                  </select>
                </div>
              </div>

              <div className="pt-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddRecipientModal(false)}
                  className="flex-1 py-2.5 bg-gray-200 hover:bg-gray-300 text-[#253238] font-bold rounded-xl text-sm"
                >
                  취소
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-[#176B68] hover:bg-[#125350] text-white font-bold rounded-xl text-sm"
                >
                  등록 완료
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
