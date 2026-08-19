import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Inbox,
  Clock,
  MapPin,
  CheckCircle2,
  XCircle,
  Sparkles,
  User,
  ShieldAlert
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const ProRequestsPage: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useApp();

  const [requests, setRequests] = useState([
    {
      id: 'req-201',
      recipientName: '이순자 어르신 (79세, 여성)',
      guardianName: '이진호 (자녀)',
      date: '2026-08-27 (목)',
      timeSlot: '11:00',
      address: '서울특별시 마포구 월드컵북로 400',
      distance: '1.2km (도보 15분)',
      services: ['발톱 위생정리', '각질 보습'],
      safetyLevel: 'amber',
      safetyNote: '골다공증 및 노인성 비후 발톱 (상처 없음)',
      estimatedEarning: 45000
    }
  ]);

  const handleAccept = (id: string) => {
    setRequests(prev => prev.filter(r => r.id !== id));
    showToast('매칭 요청을 수락하였습니다. 방문 일정에 추가되었습니다.', 'success');
  };

  const handleDecline = (id: string) => {
    setRequests(prev => prev.filter(r => r.id !== id));
    showToast('매칭 요청을 거절하였습니다.', 'info');
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 space-y-6 pb-28 md:pb-16 text-[#253238]">
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-[#E2DDD5] shadow-xs space-y-1">
        <h1 className="text-xl sm:text-2xl font-extrabold text-[#176B68] flex items-center gap-2">
          <Inbox className="w-6 h-6" />
          <span>신규 매칭 요청 ({requests.length}건)</span>
        </h1>
        <p className="text-xs text-[#5C6F68]">
          AI 알고리즘이 전문가님의 활동 반경 및 전문성을 바탕으로 추천한 요청입니다.
        </p>
      </div>

      {requests.length > 0 ? (
        <div className="space-y-4">
          {requests.map(req => (
            <div
              key={req.id}
              className="bg-white rounded-3xl p-6 border-2 border-[#176B68]/30 shadow-xs space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2DDD5] pb-3">
                <div>
                  <span className="text-xs font-bold text-[#E67E22] bg-[#FFF8EE] px-2.5 py-0.5 rounded-full border border-[#F3B062]/30">
                    주의등급: 주황
                  </span>
                  <h3 className="text-lg font-bold text-[#253238] mt-1">{req.recipientName}</h3>
                </div>
                <div className="text-right">
                  <span className="text-sm font-extrabold text-[#176B68]">
                    예상 수익: {req.estimatedEarning.toLocaleString()}원
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#FAF8F3] p-4 rounded-2xl border border-[#E2DDD5] text-xs">
                <div className="space-y-1">
                  <p className="flex items-center gap-1.5 font-bold text-[#253238]">
                    <Clock className="w-3.5 h-3.5 text-[#176B68]" />
                    <span>희망 일정: {req.date} {req.timeSlot}</span>
                  </p>
                  <p className="flex items-center gap-1.5 text-[#5C6F68]">
                    <MapPin className="w-3.5 h-3.5 text-[#176B68]" />
                    <span>{req.address} ({req.distance})</span>
                  </p>
                </div>
                <div className="space-y-1 sm:border-l sm:border-[#E2DDD5] sm:pl-3">
                  <p className="text-[#5C6F68]">
                    <strong>희망 서비스:</strong> {req.services.join(', ')}
                  </p>
                  <p className="text-[#5C6F68]">
                    <strong>AI 문진 요약:</strong> {req.safetyNote}
                  </p>
                </div>
              </div>

              <div className="flex gap-3 pt-1">
                <button
                  onClick={() => handleDecline(req.id)}
                  className="flex-1 py-3 bg-gray-100 hover:bg-gray-200 text-[#5C6F68] font-bold rounded-2xl text-xs transition-colors flex items-center justify-center gap-1.5"
                >
                  <XCircle className="w-4 h-4" />
                  <span>요청 거절</span>
                </button>
                <button
                  onClick={() => handleAccept(req.id)}
                  className="flex-1 py-3 bg-[#176B68] hover:bg-[#125350] text-white font-bold rounded-2xl text-xs transition-colors shadow-md flex items-center justify-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>수락 및 일정 확정</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-3xl p-12 text-center border border-[#E2DDD5] space-y-2">
          <CheckCircle2 className="w-10 h-10 text-[#8DB7A8] mx-auto" />
          <p className="font-bold text-[#253238]">현재 대기 중인 신규 요청이 없습니다.</p>
          <p className="text-xs text-[#5C6F68]">새로운 매칭 요청이 도착하면 푸시 알림으로 안내해 드립니다.</p>
        </div>
      )}
    </div>
  );
};
