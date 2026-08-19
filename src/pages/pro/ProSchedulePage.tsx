import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, MapPin, ChevronRight, FileEdit } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const ProSchedulePage: React.FC = () => {
  const { bookings } = useApp();
  const [selectedDay, setSelectedDay] = useState<string>('2026-08-24');

  const days = [
    { date: '2026-08-24', dayName: '월', count: 2 },
    { date: '2026-08-25', dayName: '화', count: 1 },
    { date: '2026-08-26', dayName: '수', count: 0 },
    { date: '2026-08-27', dayName: '목', count: 2 },
    { date: '2026-08-28', dayName: '금', count: 3 }
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 space-y-6 pb-28 md:pb-16 text-[#253238]">
      <div className="bg-white p-5 rounded-2xl border border-[#E2DDD5] shadow-xs space-y-1">
        <h1 className="text-xl sm:text-2xl font-extrabold text-[#176B68] flex items-center gap-2">
          <Calendar className="w-6 h-6" />
          <span>전문가 방문 일정표</span>
        </h1>
        <p className="text-xs text-[#5C6F68]">이번 주 확정된 방문 관리 일정을 확인하세요.</p>
      </div>

      {/* Week Day Switcher */}
      <div className="grid grid-cols-5 gap-2">
        {days.map(d => (
          <button
            key={d.date}
            onClick={() => setSelectedDay(d.date)}
            className={`p-3 rounded-2xl border text-center transition-all ${
              selectedDay === d.date
                ? 'bg-[#176B68] text-white border-[#176B68] shadow-xs'
                : 'bg-white text-[#253238] border-[#E2DDD5] hover:bg-gray-50'
            }`}
          >
            <p className="text-xs font-bold opacity-80">{d.dayName}</p>
            <p className="text-base font-extrabold">{d.date.split('-')[2]}</p>
            <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
              selectedDay === d.date ? 'bg-white/20 text-white' : 'bg-[#FAF8F3] text-[#176B68]'
            }`}>
              {d.count}건
            </span>
          </button>
        ))}
      </div>

      {/* Scheduled visits */}
      <div className="space-y-4">
        <h2 className="text-sm font-bold text-[#5C6F68]">{selectedDay} 방문 일정</h2>
        {bookings.map(b => (
          <div
            key={b.id}
            className="bg-white rounded-3xl p-5 border border-[#E2DDD5] shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-extrabold bg-[#176B68] text-white px-2.5 py-0.5 rounded-full">
                  {b.timeSlot}
                </span>
                <span className="text-xs font-bold text-[#253238]">{b.recipientName}</span>
              </div>
              <p className="text-xs text-[#5C6F68] flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#176B68]" />
                <span>{b.address}</span>
              </p>
              <p className="text-xs text-[#5C6F68]">
                서비스: {b.selectedServices.join(', ')}
              </p>
            </div>

            <Link
              to={`/pro/visits/${b.id}`}
              className="flex items-center gap-1 text-xs font-bold bg-[#FAF8F3] hover:bg-[#EFECE6] border border-[#E2DDD5] text-[#176B68] px-4 py-2.5 rounded-xl transition-colors"
            >
              <FileEdit className="w-3.5 h-3.5" />
              <span>현장기록 작성</span>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};
