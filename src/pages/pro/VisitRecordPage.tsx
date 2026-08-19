import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Sparkles,
  Camera,
  CheckCircle2,
  AlertTriangle,
  Clock,
  MapPin,
  FileCheck,
  Ban,
  ShieldCheck,
  ChevronLeft,
  Upload,
  UserCheck,
  AlertOctagon
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CareReport, VisitRecord } from '../../types';

export const VisitRecordPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { bookings, addReport, updateBookingStatus, showToast } = useApp();

  const booking = bookings.find(b => b.id === id) || bookings[0];

  // Visit Workflow Steps State
  const [isCheckedIn, setIsCheckedIn] = useState<boolean>(false);
  const [prePhoto, setPrePhoto] = useState<string>(
    'https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?auto=format&fit=crop&q=80&w=500'
  );
  const [postPhoto, setPostPhoto] = useState<string>(
    'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=500'
  );

  // Hygiene Checklist
  const [hygieneChecklist, setHygieneChecklist] = useState({
    sterilizedToolsUsed: true,
    singleUseFilesDisposed: true,
    handSanitizationDone: true,
    maskAndGlovesWorn: true,
    skinBarrierCreamApplied: true
  });

  // Services & Products
  const [servicesProvided, setServicesProvided] = useState<string[]>([
    '1회용 멸균 파일 발톱 길이/모양 저자극 정돈',
    '비알코올 저자극 폼 소독 및 연화',
    '발뒤꿈치 굳은 각질 부드러운 버핑 정리',
    '판테놀 & 세라마이드 고보습 풋 밤 도포'
  ]);

  const [productsUsed, setProductsUsed] = useState<string[]>([
    '닥터메디 1회용 멸균 세이프 파일 세트',
    '더마배리어 판테놀 7% 시니어 풋 밤'
  ]);

  const [observations, setObservations] = useState<string>(
    '양쪽 엄지발톱의 두께가 다소 완화되었으며, 상처나 출혈, 염증 등의 이상 징후는 전혀 관찰되지 않았습니다.'
  );

  const [practitionerNotes, setPractitionerNotes] = useState<string>(
    '어르신께서 관리 내내 편안해하셨습니다. 당뇨 피부 특성을 고려하여 자극 없는 순한 보습 위주로 마무리했습니다.'
  );

  const [recommendedIntervalWeeks, setRecommendedIntervalWeeks] = useState<number>(6);
  const [signer, setSigner] = useState<'이용자 본인' | '보호자' | '기관 담당자'>('보호자');

  // Abort Service Modal
  const [showAbortModal, setShowAbortModal] = useState<boolean>(false);
  const [abortReason, setAbortReason] = useState<string>('피부 미세 상처 또는 출혈 관찰');

  const handleCheckIn = () => {
    setIsCheckedIn(true);
    updateBookingStatus(booking.id, '방문중');
    showToast('현장 체크인이 완료되었습니다. (위생 절차를 준수해 주세요)', 'success');
  };

  const handleCompleteVisit = () => {
    // Validate all hygiene checked
    const allHygieneDone = Object.values(hygieneChecklist).every(Boolean);
    if (!allHygieneDone) {
      showToast('표준 위생 체크리스트를 모두 완료해야 합니다.', 'warning');
      return;
    }

    const reportId = 'rep-' + Date.now();
    const newReport: CareReport = {
      id: reportId,
      visitRecordId: 'vis-' + Date.now(),
      bookingId: booking.id,
      recipientName: booking.recipientName.replace('어르신', '').trim(),
      recipientAge: 76,
      guardianName: '보호자',
      practitionerName: `${booking.practitionerName} (경력 12년)`,
      visitDate: `${booking.date} (${booking.timeSlot})`,
      durationMinutes: 60,
      targetArea: '양쪽 발 (비의료 생활 위생관리)',
      servicesProvided,
      productsUsed,
      prePhotoUrl: prePhoto,
      postPhotoUrl: postPhoto,
      keyObservations: [
        '발톱 길이가 일상생활에 지장이 없도록 단정하게 정리되었습니다.',
        observations,
        '출혈, 짓무름, 열감 등 특이 이상 징후 없음 확인'
      ],
      specialPrecautions: [
        '당뇨 환우이시므로 목욕 후 발가락 사이를 완전히 건조시킨 후 면양말을 착용해 주세요.',
        '손으로 거스러미를 뜯지 않도록 보호자분의 당부 부탁드립니다.'
      ],
      practitionerMessage: practitionerNotes,
      recommendedNextDate: '2026년 10월 05일',
      recommendedIntervalWeeks,
      safetyDisclaimer: '본 리포트는 비의료 위생·보습 생활관리 결과이며, 통증이나 붓기 등 신체 이상 발생 시 전문 의료기관의 상담을 권고합니다.'
    };

    addReport(newReport);
    updateBookingStatus(booking.id, '관리완료', { reportId });
    showToast('방문관리 기록과 보호자 안심리포트가 자동 생성되었습니다!', 'success');
    navigate(`/care/reports/${reportId}`);
  };

  const handleAbortService = () => {
    updateBookingStatus(booking.id, '서비스중단', {
      abortReason: `[현장 안전 중단] ${abortReason} (의료기관 진료 권고)`
    });
    setShowAbortModal(false);
    showToast('안전을 위해 서비스가 중단되었으며, 보호자/기관에 알림이 전송되었습니다.', 'info');
    navigate('/pro/home');
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 space-y-6 pb-28 md:pb-16 text-[#253238]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Link
          to="/pro/home"
          className="inline-flex items-center gap-1 text-xs font-bold text-[#5C6F68] hover:text-[#176B68]"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>일정으로 돌아가기</span>
        </Link>
        <span className="text-xs font-bold text-[#176B68] bg-[#8DB7A8]/20 px-3 py-1 rounded-full">
          현장 표준 관리기록
        </span>
      </div>

      {/* Target Recipient Banner */}
      <div className="bg-white p-5 rounded-3xl border border-[#E2DDD5] shadow-xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2DDD5] pb-3">
          <div>
            <span className="text-xs text-[#5C6F68]">돌봄 대상:</span>
            <h1 className="text-xl font-extrabold text-[#253238]">{booking.recipientName}</h1>
          </div>
          <div className="text-right">
            <span className="text-xs font-extrabold text-[#176B68] bg-[#FAF8F3] px-3 py-1 rounded-xl border border-[#E2DDD5]">
              {booking.date} {booking.timeSlot}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-[#5C6F68]">
            <MapPin className="w-3.5 h-3.5 text-[#176B68]" />
            <span>{booking.address}</span>
          </div>

          {!isCheckedIn ? (
            <button
              onClick={handleCheckIn}
              className="bg-[#176B68] hover:bg-[#125350] text-white text-xs font-extrabold px-4 py-2 rounded-xl shadow-xs transition-colors"
            >
              📍 현장 체크인 (도착 확인)
            </button>
          ) : (
            <span className="text-xs font-extrabold text-[#176B68] bg-[#EBF7F2] px-3 py-1.5 rounded-xl border border-[#8DB7A8]">
              ✓ 현장 체크인 완료 (관리 진행 중)
            </span>
          )}
        </div>
      </div>

      {/* Step 1: Pre-care Photo */}
      <div className="bg-white p-6 rounded-3xl border border-[#E2DDD5] shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[#253238] flex items-center gap-2">
            <Camera className="w-5 h-5 text-[#176B68]" />
            <span>1. 관리 전 상태 사진 촬영 (필수)</span>
          </h2>
          <span className="text-xs text-[#5C6F68]">보호자 안심 비교용</span>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <img
            src={prePhoto}
            alt="관리 전 사진"
            className="w-40 h-32 rounded-2xl object-cover border-2 border-[#176B68]/30 shadow-xs"
          />
          <div className="space-y-2 text-xs text-[#5C6F68]">
            <p>• 시술 전 손·발톱 길이 및 각질 상태가 명확히 나오도록 촬영합니다.</p>
            <p>• 상처나 멍, 짓무름이 관찰되는 경우 즉시 서비스를 중단하세요.</p>
            <label className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#FAF8F3] hover:bg-[#EFECE6] border border-[#E2DDD5] rounded-xl font-bold text-[#176B68] cursor-pointer">
              <Upload className="w-4 h-4" />
              <span>사진 재촬영 / 교체</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={e => {
                  const f = e.target.files?.[0];
                  if (f) {
                    const r = new FileReader();
                    r.onloadend = () => setPrePhoto(r.result as string);
                    r.readAsDataURL(f);
                  }
                }}
              />
            </label>
          </div>
        </div>
      </div>

      {/* Step 2: Hygiene Checklist */}
      <div className="bg-white p-6 rounded-3xl border border-[#E2DDD5] shadow-xs space-y-4">
        <h2 className="text-base font-bold text-[#253238] flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-[#176B68]" />
          <span>2. 표준 감염예방 위생 체크리스트 (5대 항목)</span>
        </h2>

        <div className="space-y-2 text-xs">
          {[
            { key: 'sterilizedToolsUsed', label: '1회용 멸균 개별 키트 현장 개봉 사용' },
            { key: 'handSanitizationDone', label: '전문가 손 세정 및 손소독 완료' },
            { key: 'maskAndGlovesWorn', label: 'KF94 마스크 및 위생 니트릴 장갑 착용' },
            { key: 'skinBarrierCreamApplied', label: '저자극 연화제 및 고보습 피부장벽 밤 사용' },
            { key: 'singleUseFilesDisposed', label: '사용한 1회용 파일 및 버퍼 즉시 폐기 봉투 밀봉' }
          ].map(item => {
            const checked = (hygieneChecklist as any)[item.key];
            return (
              <label
                key={item.key}
                className={`p-3 rounded-2xl border flex items-center justify-between cursor-pointer transition-colors ${
                  checked ? 'bg-[#EBF7F2] border-[#8DB7A8]' : 'bg-[#FAF8F3] border-[#E2DDD5]'
                }`}
              >
                <span className="font-bold text-[#253238]">{item.label}</span>
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={e =>
                    setHygieneChecklist(prev => ({ ...prev, [item.key]: e.target.checked }))
                  }
                  className="w-4 h-4 text-[#176B68] rounded"
                />
              </label>
            );
          })}
        </div>
      </div>

      {/* Step 3: Post-care Photo */}
      <div className="bg-white p-6 rounded-3xl border border-[#E2DDD5] shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[#253238] flex items-center gap-2">
            <Camera className="w-5 h-5 text-[#176B68]" />
            <span>3. 관리 완료 후 사진 촬영 (필수)</span>
          </h2>
          <span className="text-xs text-[#5C6F68]">리포트 전후 비교에 사용</span>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <img
            src={postPhoto}
            alt="관리 후 사진"
            className="w-40 h-32 rounded-2xl object-cover border-2 border-[#176B68]/30 shadow-xs"
          />
          <div className="space-y-2 text-xs text-[#5C6F68]">
            <p>• 깨끗하게 정돈되고 보습된 손·발 상태를 촬영합니다.</p>
            <label className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#FAF8F3] hover:bg-[#EFECE6] border border-[#E2DDD5] rounded-xl font-bold text-[#176B68] cursor-pointer">
              <Upload className="w-4 h-4" />
              <span>사진 재촬영 / 교체</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={e => {
                  const f = e.target.files?.[0];
                  if (f) {
                    const r = new FileReader();
                    r.onloadend = () => setPostPhoto(r.result as string);
                    r.readAsDataURL(f);
                  }
                }}
              />
            </label>
          </div>
        </div>
      </div>

      {/* Step 4: Notes and Next Cycle */}
      <div className="bg-white p-6 rounded-3xl border border-[#E2DDD5] shadow-xs space-y-4">
        <h2 className="text-base font-bold text-[#253238] flex items-center gap-2">
          <FileCheck className="w-5 h-5 text-[#176B68]" />
          <span>4. 전문가 관찰 소견 및 다음 권장 주기</span>
        </h2>

        <div className="space-y-3 text-xs">
          <div>
            <label className="block font-bold text-[#5C6F68] mb-1">
              관찰 내용 (피부·발톱 상태)
            </label>
            <textarea
              rows={2}
              value={observations}
              onChange={e => setObservations(e.target.value)}
              className="w-full bg-[#FAF8F3] border border-[#E2DDD5] rounded-2xl p-3 focus:ring-2 focus:ring-[#176B68] focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-bold text-[#5C6F68] mb-1">
              보호자에게 전하는 안심 메모
            </label>
            <textarea
              rows={2}
              value={practitionerNotes}
              onChange={e => setPractitionerNotes(e.target.value)}
              className="w-full bg-[#FAF8F3] border border-[#E2DDD5] rounded-2xl p-3 focus:ring-2 focus:ring-[#176B68] focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-between p-3 bg-[#FAF8F3] rounded-2xl border border-[#E2DDD5]">
            <span className="font-bold text-[#253238]">다음 권장 관리주기:</span>
            <select
              value={recommendedIntervalWeeks}
              onChange={e => setRecommendedIntervalWeeks(Number(e.target.value))}
              className="bg-white border border-[#E2DDD5] font-bold text-xs text-[#176B68] rounded-xl px-3 py-1.5"
            >
              <option value={4}>4주 후 (1달)</option>
              <option value={6}>6주 후 (권장)</option>
              <option value={8}>8주 후 (2달)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Checkout and Complete Actions */}
      <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
        <button
          onClick={() => setShowAbortModal(true)}
          className="w-full sm:w-auto px-5 py-3.5 rounded-2xl border border-red-300 bg-red-50 hover:bg-red-100 text-red-600 font-bold text-xs transition-colors flex items-center justify-center gap-1.5"
        >
          <Ban className="w-4 h-4" />
          <span>이상 징후 발견 (서비스 안전 중단)</span>
        </button>

        <button
          onClick={handleCompleteVisit}
          className="w-full sm:flex-1 py-4 bg-[#176B68] hover:bg-[#125350] text-white font-extrabold text-sm sm:text-base rounded-2xl shadow-lg transition-transform hover:scale-[1.01]"
        >
          관리 완료 및 안심리포트 전송 &gt;
        </button>
      </div>

      {/* Abort Service Modal */}
      {showAbortModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FAF8F3] w-full max-w-lg rounded-3xl p-6 shadow-2xl border-2 border-red-300 space-y-4 animate-in fade-in">
            <div className="flex items-center gap-2 text-red-600 font-bold">
              <AlertOctagon className="w-6 h-6" />
              <h3 className="text-lg">서비스 안전 중단 프로토콜</h3>
            </div>

            <p className="text-xs text-[#5C6F68] leading-relaxed">
              취약계층의 2차 감염 방지를 위해, 현장에서 상처나 진물, 극심한 통증 발생 시 즉시 관리를 중단하고 의료기관 진료를 권고해야 합니다.
            </p>

            <div className="space-y-2">
              <label className="block text-xs font-bold text-[#253238]">중단 사유 선택 *</label>
              {[
                '피부 미세 상처 또는 출혈 관찰',
                '고름/진물 등 급성 감염 의심 분비물',
                '어르신의 극심한 통증 호소',
                '발가락 부위 급성 열감 및 부기',
                '이용자 또는 보호자의 중단 요청'
              ].map(reason => (
                <label
                  key={reason}
                  className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-between cursor-pointer ${
                    abortReason === reason
                      ? 'border-red-500 bg-red-50 text-red-700'
                      : 'border-[#E2DDD5] bg-white text-[#5C6F68]'
                  }`}
                >
                  <span>{reason}</span>
                  <input
                    type="radio"
                    name="abortReason"
                    checked={abortReason === reason}
                    onChange={() => setAbortReason(reason)}
                    className="text-red-600"
                  />
                </label>
              ))}
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAbortModal(false)}
                className="flex-1 py-3 bg-gray-200 hover:bg-gray-300 text-[#253238] font-bold rounded-xl text-xs"
              >
                돌아가기
              </button>
              <button
                type="button"
                onClick={handleAbortService}
                className="flex-1 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl text-xs"
              >
                중단 등록 및 알림 발송
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
