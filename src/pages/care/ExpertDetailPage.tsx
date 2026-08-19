import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Sparkles,
  Star,
  MapPin,
  Clock,
  ShieldCheck,
  Award,
  Calendar,
  CheckCircle2,
  AlertCircle,
  ChevronLeft,
  HeartHandshake
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const ExpertDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { practitioners, activeRecipient, latestAssessment, addBooking, showToast } = useApp();

  const pro = practitioners.find(p => p.id === id) || practitioners[0];

  const [selectedDate, setSelectedDate] = useState<string>('2026-08-24');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>(pro.availableTimeSlots[2] || '14:00');
  const [subscriptionType, setSubscriptionType] = useState<'1회성' | '4주정기' | '6주정기' | '8주정기'>('6주정기');
  const [showConfirmModal, setShowConfirmModal] = useState<boolean>(false);
  const [safetyCheckConfirmed, setSafetyCheckConfirmed] = useState<boolean>(false);

  const basePrice = pro.hourlyRate;
  const visitFee = pro.visitFee;
  const discountRate = subscriptionType !== '1회성' ? 0.1 : 0;
  const discountAmount = Math.round(basePrice * discountRate);
  const finalPrice = basePrice + visitFee - discountAmount;

  const handleBookingSubmit = () => {
    if (!safetyCheckConfirmed) {
      showToast('안전 관리 유의사항을 확인하고 체크해 주세요.', 'warning');
      return;
    }

    addBooking({
      recipientId: activeRecipient?.id || 'rec-1',
      recipientName: activeRecipient?.name || '김영희',
      practitionerId: pro.id,
      practitionerName: pro.name,
      practitionerImage: pro.profileImage,
      date: selectedDate,
      timeSlot: `${selectedTimeSlot} (60분 소요)`,
      targetArea: '발',
      selectedServices: ['발톱 위생정리', '각질·보습 영양케어'],
      safetyLevel: latestAssessment?.safetyLevel || 'amber',
      status: '방문예정',
      address: `${activeRecipient?.address || '서울특별시 마포구'} ${activeRecipient?.addressDetail || ''}`,
      totalPrice: finalPrice,
      subscriptionType,
      safetyCheckAcknowledged: true
    });

    setShowConfirmModal(false);
    navigate('/care/bookings');
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 space-y-6 pb-28 md:pb-16 text-[#253238]">
      {/* Back Button */}
      <Link
        to="/care/experts"
        className="inline-flex items-center gap-1 text-xs font-bold text-[#5C6F68] hover:text-[#176B68]"
      >
        <ChevronLeft className="w-4 h-4" />
        <span>전문가 목록으로 돌아가기</span>
      </Link>

      {/* Main Profile Card */}
      <div className="bg-white rounded-3xl p-6 border border-[#E2DDD5] shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
          <img
            src={pro.profileImage}
            alt={pro.name}
            className="w-24 h-24 rounded-2xl object-cover border-2 border-[#176B68]/20 shadow-xs"
          />
          <div className="space-y-1.5 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-extrabold text-[#253238]">{pro.name} 전문가</h1>
              <span className="text-xs bg-[#8DB7A8]/20 text-[#176B68] px-2.5 py-0.5 rounded-full font-bold">
                경력 {pro.experienceYears}년 베테랑
              </span>
            </div>
            <div className="flex items-center gap-4 text-xs text-[#5C6F68]">
              <span className="flex items-center gap-1 text-[#E67E22] font-bold">
                <Star className="w-4 h-4 fill-current" />
                <span>{pro.rating} ({pro.reviewCount}건의 안심 후기)</span>
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#176B68]" />
                <span>활동 지역: {pro.serviceAreas.join(', ')}</span>
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#5C6F68] leading-relaxed pt-1">
              "{pro.introduction}"
            </p>
          </div>
        </div>

        {/* Certifications & Badges */}
        <div className="bg-[#FAF8F3] p-4 rounded-2xl border border-[#E2DDD5] space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-[#176B68]">
            <ShieldCheck className="w-4 h-4" />
            <span>자격 및 공식 위생 교육 이수 내역</span>
          </div>
          <ul className="space-y-1.5 text-xs text-[#253238]">
            {pro.certifications.map((cert, idx) => (
              <li key={idx} className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#8DB7A8] shrink-0" />
                <span>{cert}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Date & Time Slot Picker */}
      <div className="bg-white rounded-3xl p-6 border border-[#E2DDD5] shadow-xs space-y-5">
        <h2 className="text-lg font-bold text-[#253238] flex items-center gap-2">
          <Calendar className="w-5 h-5 text-[#176B68]" />
          <span>방문 일정 선택</span>
        </h2>

        {/* Date Selection */}
        <div className="space-y-2">
          <label className="block text-xs font-bold text-[#5C6F68]">방문 희망일</label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: '8월 24일 (월)', val: '2026-08-24' },
              { label: '8월 25일 (화)', val: '2026-08-25' },
              { label: '8월 26일 (수)', val: '2026-08-26' }
            ].map(d => (
              <button
                key={d.val}
                type="button"
                onClick={() => setSelectedDate(d.val)}
                className={`py-3 px-2 rounded-xl text-xs font-bold border transition-all ${
                  selectedDate === d.val
                    ? 'border-[#176B68] bg-[#176B68] text-white shadow-xs'
                    : 'border-[#E2DDD5] bg-[#FAF8F3] hover:bg-gray-100 text-[#253238]'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        {/* Time Slot Selection */}
        <div className="space-y-2">
          <label className="block text-xs font-bold text-[#5C6F68]">방문 가능 시간대</label>
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
            {pro.availableTimeSlots.map(slot => (
              <button
                key={slot}
                type="button"
                onClick={() => setSelectedTimeSlot(slot)}
                className={`py-2.5 rounded-xl text-xs font-bold border transition-all ${
                  selectedTimeSlot === slot
                    ? 'border-[#176B68] bg-[#176B68] text-white'
                    : 'border-[#E2DDD5] bg-[#FAF8F3] hover:bg-gray-100 text-[#253238]'
                }`}
              >
                {slot}
              </button>
            ))}
          </div>
        </div>

        {/* Subscription Choice */}
        <div className="space-y-2 pt-2 border-t border-[#E2DDD5]">
          <label className="block text-xs font-bold text-[#5C6F68]">관리 주기 및 구독 선택</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { type: '1회성', desc: '체험 1회' },
              { type: '4주정기', desc: '10% 할인' },
              { type: '6주정기', desc: 'AI 추천 (10% 할인)' },
              { type: '8주정기', desc: '10% 할인' }
            ].map(sub => (
              <button
                key={sub.type}
                type="button"
                onClick={() => setSubscriptionType(sub.type as any)}
                className={`p-3 rounded-xl border text-left transition-all ${
                  subscriptionType === sub.type
                    ? 'border-[#176B68] bg-[#176B68]/10 text-[#176B68] font-bold'
                    : 'border-[#E2DDD5] bg-[#FAF8F3] text-[#5C6F68]'
                }`}
              >
                <p className="text-xs font-bold text-[#253238]">{sub.type}</p>
                <p className="text-[10px] text-[#176B68] font-medium">{sub.desc}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Itemized Price Breakdown */}
        <div className="bg-[#FAF8F3] p-4 rounded-2xl border border-[#E2DDD5] space-y-2 text-xs">
          <div className="flex justify-between text-[#5C6F68]">
            <span>60분 표준 위생관리비</span>
            <span>{basePrice.toLocaleString()}원</span>
          </div>
          <div className="flex justify-between text-[#5C6F68]">
            <span>방문 출장 및 1회용 멸균 키트비</span>
            <span>+{visitFee.toLocaleString()}원</span>
          </div>
          {discountAmount > 0 && (
            <div className="flex justify-between text-[#176B68] font-bold">
              <span>정기구독 할인 (10%)</span>
              <span>-{discountAmount.toLocaleString()}원</span>
            </div>
          )}
          <div className="border-t border-[#E2DDD5] pt-2 flex justify-between text-sm font-extrabold text-[#253238]">
            <span>최종 결제 예정 금액</span>
            <span className="text-[#176B68] text-base">{finalPrice.toLocaleString()}원</span>
          </div>
        </div>
      </div>

      {/* Big Action CTA */}
      <button
        onClick={() => setShowConfirmModal(true)}
        className="w-full py-4 bg-[#176B68] hover:bg-[#125350] text-white font-extrabold text-base rounded-2xl shadow-lg transition-transform hover:scale-[1.01]"
      >
        방문 관리 예약하기 ({finalPrice.toLocaleString()}원)
      </button>

      {/* Safety Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FAF8F3] w-full max-w-lg rounded-3xl p-6 shadow-2xl border border-[#E2DDD5] space-y-5 animate-in fade-in">
            <div className="space-y-1">
              <span className="text-xs font-bold text-[#176B68] bg-[#8DB7A8]/20 px-2.5 py-0.5 rounded-full">
                예약 전 최종 안전 확인
              </span>
              <h3 className="text-xl font-bold text-[#253238]">
                안전한 돌봄을 위한 확인 사항
              </h3>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-[#E2DDD5] space-y-2.5 text-xs text-[#5C6F68] leading-relaxed">
              <p className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#176B68] shrink-0 mt-0.5" />
                <span>
                  <strong>비의료 생활관리:</strong> 의료행위나 의학적 치료가 아니며, 현장에서 상처나 감염 의심 시 서비스가 중단될 수 있음을 이해했습니다.
                </span>
              </p>
              <p className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#176B68] shrink-0 mt-0.5" />
                <span>
                  <strong>개인정보 보호:</strong> 방문 수행을 위해 전문가에게 주소와 최소 건강정보가 전달됩니다.
                </span>
              </p>
            </div>

            <div className="p-3 bg-[#FFF8EE] rounded-xl border border-[#F3B062]/40 text-xs text-[#8C5E00]">
              <p><strong>방문 예정:</strong> {selectedDate} {selectedTimeSlot} ({pro.name} 전문가)</p>
              <p><strong>돌봄 대상:</strong> {activeRecipient?.name} 님 ({activeRecipient?.address})</p>
            </div>

            <label className="flex items-center gap-2 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={safetyCheckConfirmed}
                onChange={e => setSafetyCheckConfirmed(e.target.checked)}
                className="w-4 h-4 text-[#176B68] rounded"
              />
              <span className="text-xs font-bold text-[#253238]">
                위 내용을 모두 확인하였으며 방문 관리를 예약합니다.
              </span>
            </label>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowConfirmModal(false)}
                className="flex-1 py-3 bg-gray-200 hover:bg-gray-300 text-[#253238] font-bold rounded-xl text-sm"
              >
                취소
              </button>
              <button
                type="button"
                onClick={handleBookingSubmit}
                className="flex-1 py-3 bg-[#176B68] hover:bg-[#125350] text-white font-bold rounded-xl text-sm shadow-md"
              >
                예약 완료하기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
