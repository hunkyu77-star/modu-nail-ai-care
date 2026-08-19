import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  FileText,
  Sparkles,
  Calendar,
  Clock,
  User,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Download,
  Share2,
  Star,
  ChevronLeft,
  ArrowRight,
  Package,
  Heart
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BeforeAfterSlider } from '../../components/common/BeforeAfterSlider';

export const CareReportDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { reports, showToast } = useApp();

  const report = reports.find(r => r.id === id) || reports[0];
  const [rating, setRating] = useState<number>(report.feedbackRating || 5);
  const [feedback, setFeedback] = useState<string>(report.feedbackComment || '');
  const [isFeedbackSubmitted, setIsFeedbackSubmitted] = useState<boolean>(!!report.feedbackComment);

  const handleDownloadPDF = () => {
    showToast('안심리포트 PDF 저장이 준비되었습니다. (다운로드 완료)', 'success');
  };

  const handleShareGuardian = () => {
    if (navigator.share) {
      navigator.share({
        title: `[모두의 네일] ${report.recipientName} 님 안심리포트`,
        text: `방문관리 결과 및 전후 사진 리포트가 도착했습니다.`,
        url: window.location.href
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast('리포트 열람 링크가 복사되었습니다. 가족과 공유하세요!', 'info');
    }
  };

  const handleSubmitFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    setIsFeedbackSubmitted(true);
    showToast('소중한 후기와 별점이 전문가에게 전달되었습니다. 감사합니다!', 'success');
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 space-y-6 pb-28 md:pb-16 text-[#253238]">
      {/* Back Link & Action Bar */}
      <div className="flex items-center justify-between">
        <Link
          to="/care/home"
          className="inline-flex items-center gap-1 text-xs font-bold text-[#5C6F68] hover:text-[#176B68]"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>보호자 홈으로</span>
        </Link>
        <div className="flex items-center gap-2">
          <button
            onClick={handleDownloadPDF}
            className="flex items-center gap-1 bg-white hover:bg-[#FAF8F3] border border-[#E2DDD5] text-xs font-bold text-[#253238] px-3 py-1.5 rounded-xl shadow-2xs transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-[#176B68]" />
            <span>PDF 저장</span>
          </button>
          <button
            onClick={handleShareGuardian}
            className="flex items-center gap-1 bg-[#176B68] hover:bg-[#125350] text-white text-xs font-bold px-3 py-1.5 rounded-xl shadow-2xs transition-colors"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>가족 공유</span>
          </button>
        </div>
      </div>

      {/* Main Report Card */}
      <div className="bg-white rounded-3xl p-6 border-2 border-[#176B68]/30 shadow-xs space-y-6">
        {/* Header Title */}
        <div className="space-y-1 border-b border-[#E2DDD5] pb-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-extrabold bg-[#8DB7A8]/20 text-[#176B68] px-2.5 py-0.5 rounded-full">
              방문관리 완료 리포트
            </span>
            <span className="text-xs text-[#5C6F68]">{report.visitDate}</span>
          </div>
          <h1 className="text-2xl font-extrabold text-[#253238]">
            {report.recipientName} 어르신 ({report.recipientAge}세) 안심리포트
          </h1>
          <p className="text-xs text-[#5C6F68]">
            담당: <strong>{report.practitionerName}</strong> | 소요시간: {report.durationMinutes}분
          </p>
        </div>

        {/* Interactive Before / After Image Slider */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-[#253238] flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#176B68]" />
              <span>관리 전 / 관리 후 사진 비교</span>
            </h2>
            <span className="text-[11px] text-[#5C6F68]">중앙 바를 좌우로 드래그하세요</span>
          </div>
          <BeforeAfterSlider
            beforeImage={report.prePhotoUrl}
            afterImage={report.postPhotoUrl}
            beforeLabel="관리 전 상태"
            afterLabel="관리 후 정돈"
          />
        </div>

        {/* Provided Services & Used Products */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <div className="bg-[#FAF8F3] p-4 rounded-2xl border border-[#E2DDD5] space-y-2">
            <h3 className="text-xs font-bold text-[#176B68] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              <span>제공된 위생 생활관리</span>
            </h3>
            <ul className="space-y-1.5 text-xs text-[#253238]">
              {report.servicesProvided.map((srv, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#8DB7A8] shrink-0 mt-0.5" />
                  <span>{srv}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#FAF8F3] p-4 rounded-2xl border border-[#E2DDD5] space-y-2">
            <h3 className="text-xs font-bold text-[#176B68] flex items-center gap-1.5">
              <Package className="w-4 h-4" />
              <span>사용된 안전 제품</span>
            </h3>
            <ul className="space-y-1.5 text-xs text-[#253238]">
              {report.productsUsed.map((prod, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <span className="text-[#176B68] font-bold">•</span>
                  <span>{prod}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Key Observations & Precautions */}
        <div className="space-y-3 pt-2">
          <div className="bg-[#EBF7F2] p-4 rounded-2xl border border-[#8DB7A8] space-y-2">
            <h3 className="text-xs font-bold text-[#176B68] flex items-center gap-1.5">
              <FileText className="w-4 h-4" />
              <span>전문가 핵심 관찰 소견</span>
            </h3>
            <ul className="space-y-1.5 text-xs text-[#253238]">
              {report.keyObservations.map((obs, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#176B68] font-bold">✓</span>
                  <span>{obs}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#FFF8EE] p-4 rounded-2xl border border-[#F3B062] space-y-2">
            <h3 className="text-xs font-bold text-[#B86B14] flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4" />
              <span>가정 내 일상 관리 주의사항</span>
            </h3>
            <ul className="space-y-1.5 text-xs text-[#253238]">
              {report.specialPrecautions.map((prec, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#E67E22] font-bold">•</span>
                  <span>{prec}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Practitioner Warm Message */}
        <div className="bg-[#FAF8F3] p-5 rounded-2xl border border-[#E2DDD5] space-y-2">
          <div className="flex items-center gap-2">
            <Heart className="w-4 h-4 text-[#F28C7F]" />
            <h3 className="text-xs font-bold text-[#253238]">전문가의 한마디</h3>
          </div>
          <p className="text-xs sm:text-sm text-[#5C6F68] leading-relaxed italic bg-white p-3.5 rounded-xl border border-[#E2DDD5]">
            "{report.practitionerMessage}"
          </p>
        </div>

        {/* Non-Medical Safety Disclaimer */}
        <div className="text-[11px] text-[#8C7A6B] bg-gray-50 p-3 rounded-xl border border-gray-200">
          ⚠️ <strong>안내:</strong> {report.safetyDisclaimer}
        </div>
      </div>

      {/* Next Appointment Card & CTA */}
      <div className="bg-gradient-to-r from-[#176B68] to-[#1d7d79] text-white p-6 rounded-3xl shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="text-xs font-bold text-[#8DB7A8]">다음 권장 방문일</span>
          <h3 className="text-xl font-extrabold">{report.recommendedNextDate} ({report.recommendedIntervalWeeks}주 주기)</h3>
          <p className="text-xs text-white/80">
            동일 전문가로 편리하게 정기구독하거나 다음 예약을 확정해 보세요.
          </p>
        </div>
        <button
          onClick={() => navigate('/care/experts')}
          className="bg-[#F28C7F] hover:bg-[#e07567] text-white font-extrabold text-sm px-5 py-3 rounded-2xl shadow-md transition-transform hover:scale-105 shrink-0"
        >
          다음 방문 예약하기 &gt;
        </button>
      </div>

      {/* Satisfaction Feedback Form */}
      <div className="bg-white p-6 rounded-3xl border border-[#E2DDD5] shadow-xs space-y-4">
        <h3 className="text-base font-bold text-[#253238]">오늘의 돌봄은 어떠셨나요?</h3>
        {!isFeedbackSubmitted ? (
          <form onSubmit={handleSubmitFeedback} className="space-y-3">
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map(star => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="p-1 text-2xl transition-transform hover:scale-110"
                >
                  <Star
                    className={`w-7 h-7 ${
                      star <= rating ? 'text-[#E67E22] fill-current' : 'text-gray-300'
                    }`}
                  />
                </button>
              ))}
              <span className="text-xs font-bold text-[#5C6F68] ml-2">{rating}점 / 5점</span>
            </div>

            <textarea
              rows={3}
              placeholder="어르신의 반응이나 전문가님께 전하고 싶은 감사의 말씀을 남겨주세요."
              value={feedback}
              onChange={e => setFeedback(e.target.value)}
              className="w-full bg-[#FAF8F3] border border-[#E2DDD5] rounded-2xl p-3 text-xs focus:ring-2 focus:ring-[#176B68] focus:outline-none"
            />

            <button
              type="submit"
              className="px-5 py-2.5 bg-[#176B68] hover:bg-[#125350] text-white font-bold text-xs rounded-xl shadow-xs"
            >
              만족도 평가 제출
            </button>
          </form>
        ) : (
          <div className="p-4 bg-[#EBF7F2] rounded-2xl border border-[#8DB7A8] text-xs text-[#176B68] flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>만족도 평가가 등록되었습니다. 따뜻한 말씀 감사합니다!</span>
          </div>
        )}
      </div>
    </div>
  );
};
