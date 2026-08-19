import React, { useState } from 'react';
import {
  FileText,
  Download,
  Share2,
  CheckCircle2,
  Calendar,
  Send,
  Eye,
  Sparkles
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Link } from 'react-router-dom';

export const OrgReportsPage: React.FC = () => {
  const { reports, showToast } = useApp();

  const [transmittedIds, setTransmittedIds] = useState<string[]>(['rep-100']);

  const handleSendToFamily = (id: string, name: string) => {
    if (!transmittedIds.includes(id)) {
      setTransmittedIds(prev => [...prev, id]);
    }
    showToast(`${name} 님 보호자(자녀)에게 안심 리포트 알림톡/문자가 발송되었습니다.`, 'success');
  };

  const handleBatchSend = () => {
    setTransmittedIds(reports.map(r => r.id));
    showToast('모든 입소자 보호자에게 안심 리포트가 일괄 발송되었습니다.', 'success');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6 pb-28 md:pb-16 text-[#253238]">
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-[#E2DDD5] shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-[#176B68] flex items-center gap-2">
            <FileText className="w-6 h-6" />
            <span>시설 관리 리포트 및 보호자 안심 발송</span>
          </h1>
          <p className="text-xs text-[#5C6F68]">
            전문가가 작성한 입소자별 관리 전후 사진과 소견을 검토하고 가족 보호자에게 발송합니다.
          </p>
        </div>

        <button
          onClick={handleBatchSend}
          className="flex items-center gap-1.5 bg-[#176B68] hover:bg-[#125350] text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-xs transition-colors"
        >
          <Send className="w-4 h-4" />
          <span>보호자 일괄 발송하기</span>
        </button>
      </div>

      {/* Reports List */}
      <div className="space-y-4">
        {reports.map(rep => {
          const isSent = transmittedIds.includes(rep.id);
          return (
            <div
              key={rep.id}
              className="bg-white rounded-3xl p-6 border border-[#E2DDD5] shadow-xs space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2DDD5] pb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-extrabold bg-[#176B68] text-white px-2.5 py-0.5 rounded-full">
                      {rep.visitDate}
                    </span>
                    <span className="text-xs text-[#5C6F68]">
                      담당: {rep.practitionerName}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#253238] mt-1">
                    {rep.recipientName} 어르신 ({rep.recipientAge}세) - {rep.targetArea}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 ${
                      isSent
                        ? 'bg-[#EBF7F2] text-[#176B68]'
                        : 'bg-[#FFF8EE] text-[#E67E22]'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{isSent ? '보호자 발송완료' : '발송 대기중'}</span>
                  </span>
                </div>
              </div>

              {/* Photos & Notes preview */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#FAF8F3] p-4 rounded-2xl border border-[#E2DDD5] text-xs">
                <div className="flex gap-2 items-center">
                  <img
                    src={rep.prePhotoUrl}
                    alt="전"
                    className="w-16 h-16 rounded-xl object-cover border border-[#E2DDD5]"
                  />
                  <span className="text-[11px] font-bold text-gray-400">→</span>
                  <img
                    src={rep.postPhotoUrl}
                    alt="후"
                    className="w-16 h-16 rounded-xl object-cover border border-[#8DB7A8]"
                  />
                </div>

                <div className="sm:col-span-2 space-y-1">
                  <p className="font-bold text-[#253238]">핵심 관찰 소견:</p>
                  <p className="text-[#5C6F68]">{rep.keyObservations.join(' / ')}</p>
                  <p className="text-[11px] text-[#176B68] font-medium pt-1">
                    다음 권장 관리일: {rep.recommendedNextDate} ({rep.recommendedIntervalWeeks}주 주기)
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <Link
                  to={`/care/reports/${rep.id}`}
                  className="flex items-center gap-1 text-xs font-bold text-[#176B68] bg-[#FAF8F3] hover:bg-[#EFECE6] border border-[#E2DDD5] px-3.5 py-2 rounded-xl transition-colors"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>전체 상세 리포트 열람</span>
                </Link>

                <button
                  onClick={() => handleSendToFamily(rep.id, rep.recipientName)}
                  className="flex items-center gap-1 text-xs font-bold bg-[#176B68] hover:bg-[#125350] text-white px-4 py-2 rounded-xl transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isSent ? '보호자 재발송' : '가족 보호자에게 전송'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
