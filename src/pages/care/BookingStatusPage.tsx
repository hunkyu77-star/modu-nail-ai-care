import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  CalendarCheck,
  Clock,
  MapPin,
  MessageSquare,
  FileText,
  AlertCircle,
  CheckCircle2,
  XCircle,
  Phone,
  Send,
  X
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Booking } from '../../types';

export const BookingStatusPage: React.FC = () => {
  const navigate = useNavigate();
  const { bookings, cancelBooking, showToast } = useApp();

  const [activeMessageBooking, setActiveMessageBooking] = useState<Booking | null>(null);
  const [messageInput, setMessageInput] = useState<string>('');
  const [chatMessages, setChatMessages] = useState<
    { sender: 'user' | 'pro'; text: string; time: string }[]
  >([
    {
      sender: 'pro',
      text: '안녕하세요 보호자님, 박서연 전문가입니다. 8월 24일 오후 2시 예약 확인하였습니다. 방문 시 멸균 개별 키트로 안전하게 찾아뵙겠습니다.',
      time: '10:15'
    }
  ]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageInput.trim()) return;

    setChatMessages(prev => [
      ...prev,
      {
        sender: 'user',
        text: messageInput,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
    setMessageInput('');

    setTimeout(() => {
      setChatMessages(prev => [
        ...prev,
        {
          sender: 'pro',
          text: '소중한 말씀 감사합니다. 어르신께서 편안하게 관리받으실 수 있도록 꼼꼼히 챙기겠습니다.',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }, 1200);
  };

  const timelineSteps: Booking['status'][] = [
    '접수대기',
    '전문가확인',
    '방문예정',
    '방문중',
    '관리완료'
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 space-y-6 pb-28 md:pb-16 text-[#253238]">
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-[#E2DDD5] shadow-xs space-y-1">
        <h1 className="text-xl sm:text-2xl font-extrabold text-[#176B68] flex items-center gap-2">
          <CalendarCheck className="w-6 h-6" />
          <span>예약 및 방문 진행 현황</span>
        </h1>
        <p className="text-xs text-[#5C6F68]">
          신청하신 방문관리의 실시간 진행 상태와 안심 메시지를 확인하세요.
        </p>
      </div>

      {/* Bookings List */}
      <div className="space-y-5">
        {bookings.map(booking => {
          const currentStepIndex = timelineSteps.indexOf(booking.status);

          return (
            <div
              key={booking.id}
              className="bg-white rounded-3xl p-6 border-2 border-[#E2DDD5] shadow-xs space-y-5"
            >
              {/* Header Info */}
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E2DDD5] pb-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#176B68] bg-[#8DB7A8]/20 px-2.5 py-0.5 rounded-full">
                      예약번호: {booking.id}
                    </span>
                    {booking.subscriptionType && (
                      <span className="text-[11px] font-bold text-[#E67E22] bg-[#FFF8EE] px-2 py-0.5 rounded-full border border-[#F3B062]/30">
                        {booking.subscriptionType}
                      </span>
                    )}
                  </div>
                  <h2 className="text-lg font-bold text-[#253238]">
                    {booking.recipientName} ({booking.selectedServices.join(', ')})
                  </h2>
                </div>

                <div className="text-right">
                  <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-[#176B68] text-white">
                    {booking.status}
                  </span>
                  <p className="text-xs font-bold text-[#176B68] mt-1">
                    {booking.totalPrice.toLocaleString()}원
                  </p>
                </div>
              </div>

              {/* Step Timeline */}
              {booking.status !== '서비스중단' ? (
                <div className="py-2">
                  <div className="flex items-center justify-between relative">
                    <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-200 -translate-y-1/2 z-0" />
                    <div
                      className="absolute top-1/2 left-0 h-1 bg-[#176B68] -translate-y-1/2 z-0 transition-all"
                      style={{
                        width: `${(Math.max(0, currentStepIndex) / (timelineSteps.length - 1)) * 100}%`
                      }}
                    />

                    {timelineSteps.map((stepName, sIdx) => {
                      const isCompleted = sIdx <= currentStepIndex;
                      const isCurrent = sIdx === currentStepIndex;

                      return (
                        <div key={stepName} className="relative z-10 flex flex-col items-center">
                          <div
                            className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                              isCompleted
                                ? 'bg-[#176B68] text-white'
                                : 'bg-white border-2 border-gray-300 text-gray-400'
                            } ${isCurrent ? 'ring-4 ring-[#176B68]/20 scale-110' : ''}`}
                          >
                            {isCompleted ? '✓' : sIdx + 1}
                          </div>
                          <span
                            className={`text-[11px] mt-1.5 font-bold ${
                              isCurrent ? 'text-[#176B68]' : 'text-[#6A7B76]'
                            }`}
                          >
                            {stepName}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="p-3 bg-[#FFF2F0] rounded-xl border border-[#F59E98] text-xs text-[#C93B2B]">
                  <strong>예약 취소/중단됨:</strong> {booking.abortReason || '보호자 요청으로 취소'}
                </div>
              )}

              {/* Schedule & Address Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#FAF8F3] p-4 rounded-2xl border border-[#E2DDD5] text-xs">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-[#253238] font-bold">
                    <Clock className="w-3.5 h-3.5 text-[#176B68]" />
                    <span>일정: {booking.date} {booking.timeSlot}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[#5C6F68]">
                    <MapPin className="w-3.5 h-3.5 text-[#176B68]" />
                    <span>주소: {booking.address}</span>
                  </div>
                </div>
                <div className="space-y-1 sm:border-l sm:border-[#E2DDD5] sm:pl-3">
                  <p className="text-[#5C6F68]">
                    담당 전문가: <strong className="text-[#253238]">{booking.practitionerName}</strong>
                  </p>
                  <p className="text-[#5C6F68]">
                    신청 일자: {booking.createdAt}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <button
                  onClick={() => setActiveMessageBooking(booking)}
                  className="flex items-center gap-1.5 text-xs font-bold bg-white hover:bg-[#FAF8F3] text-[#176B68] border border-[#176B68] px-4 py-2.5 rounded-xl transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>안심 메시지 대화</span>
                </button>

                <div className="flex items-center gap-2">
                  {booking.status === '관리완료' ? (
                    <Link
                      to={`/care/reports/${booking.reportId || 'rep-100'}`}
                      className="flex items-center gap-1.5 text-xs font-bold bg-[#176B68] text-white px-4 py-2.5 rounded-xl shadow-xs hover:bg-[#125350] transition-colors"
                    >
                      <FileText className="w-4 h-4" />
                      <span>안심리포트 보기</span>
                    </Link>
                  ) : booking.status !== '서비스중단' ? (
                    <button
                      onClick={() => cancelBooking(booking.id)}
                      className="text-xs text-red-500 hover:text-red-700 px-3 py-2"
                    >
                      예약 취소
                    </button>
                  ) : null}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* In-app Privacy Messaging Modal */}
      {activeMessageBooking && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FAF8F3] w-full max-w-md rounded-3xl overflow-hidden shadow-2xl border border-[#E2DDD5] flex flex-col h-[520px] animate-in fade-in">
            {/* Chat Header */}
            <div className="p-4 bg-[#176B68] text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center font-bold">
                  {activeMessageBooking.practitionerName.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-sm">{activeMessageBooking.practitionerName}</h3>
                  <span className="text-[10px] text-[#8DB7A8]">개인정보 안심 보호 번호 적용</span>
                </div>
              </div>
              <button
                onClick={() => setActiveMessageBooking(null)}
                className="p-1 rounded-lg text-white/80 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Body */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[#FAF8F3]">
              <div className="text-center text-[10px] text-gray-500 bg-white/80 py-1 px-3 rounded-full mx-auto w-fit border border-gray-200">
                개인 휴대폰 번호 노출 없이 앱 내에서 안전하게 소통됩니다.
              </div>

              {chatMessages.map((msg, mIdx) => (
                <div
                  key={mIdx}
                  className={`flex flex-col ${
                    msg.sender === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-2xl text-xs leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-[#176B68] text-white rounded-tr-none'
                        : 'bg-white text-[#253238] border border-[#E2DDD5] rounded-tl-none shadow-2xs'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[10px] text-gray-400 mt-0.5 px-1">{msg.time}</span>
                </div>
              ))}
            </div>

            {/* Chat Input */}
            <form onSubmit={handleSendMessage} className="p-3 bg-white border-t border-[#E2DDD5] flex gap-2">
              <input
                type="text"
                placeholder="전문가에게 전달할 메모를 입력하세요..."
                value={messageInput}
                onChange={e => setMessageInput(e.target.value)}
                className="flex-1 bg-[#FAF8F3] border border-[#E2DDD5] rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-[#176B68] focus:outline-none"
              />
              <button
                type="submit"
                className="p-2.5 bg-[#176B68] hover:bg-[#125350] text-white rounded-xl"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
