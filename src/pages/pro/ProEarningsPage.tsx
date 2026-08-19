import React from 'react';
import {
  Wallet,
  TrendingUp,
  Award,
  CalendarCheck,
  Star,
  CheckCircle2,
  Download
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const ProEarningsPage: React.FC = () => {
  const { showToast } = useApp();

  const handleDownloadTaxInvoice = () => {
    showToast('2026년 8월 정산 명세서가 PDF로 다운로드되었습니다.', 'success');
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 space-y-6 pb-28 md:pb-16 text-[#253238]">
      <div className="bg-white p-5 rounded-2xl border border-[#E2DDD5] shadow-xs space-y-1">
        <h1 className="text-xl sm:text-2xl font-extrabold text-[#176B68] flex items-center gap-2">
          <Wallet className="w-6 h-6" />
          <span>수익 정산 및 자격 관리</span>
        </h1>
        <p className="text-xs text-[#5C6F68]">
          주간/월간 방문관리 수익 정산 내역과 위생 보수 교육 이수 현황을 확인하세요.
        </p>
      </div>

      {/* Monthly Settlement Banner */}
      <div className="bg-gradient-to-r from-[#176B68] to-[#125350] text-white p-6 rounded-3xl shadow-sm space-y-4">
        <div className="flex justify-between items-start">
          <div>
            <span className="text-xs text-[#8DB7A8]">2026년 8월 예상 정산액 (익월 5일 입금)</span>
            <p className="text-3xl font-extrabold mt-1">1,480,000원</p>
          </div>
          <button
            onClick={handleDownloadTaxInvoice}
            className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-xl border border-white/20 text-xs font-bold transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>정산서 다운로드</span>
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10 text-xs">
          <div>
            <p className="text-white/70">완료한 방문</p>
            <p className="font-bold text-sm">32건</p>
          </div>
          <div>
            <p className="text-white/70">정기구독 고객</p>
            <p className="font-bold text-sm">18명 (56%)</p>
          </div>
          <div>
            <p className="text-white/70">고객 만족도</p>
            <p className="font-bold text-sm text-[#F3B062]">★ 4.92 / 5.0</p>
          </div>
        </div>
      </div>

      {/* Itemized Settlement History */}
      <div className="bg-white rounded-3xl p-6 border border-[#E2DDD5] shadow-xs space-y-4">
        <h2 className="font-bold text-base text-[#253238]">최근 정산 내역</h2>
        <div className="space-y-3 text-xs">
          {[
            { date: '2026-08-24', name: '김영희 어르신 (발 위생관리 60분)', amount: 45000, fee: 4500, net: 40500 },
            { date: '2026-08-22', name: '이순자 어르신 (정기구독 발 관리)', amount: 40500, fee: 4050, net: 36450 },
            { date: '2026-08-19', name: '박정남 어르신 (손·발 종합 위생)', amount: 65000, fee: 6500, net: 58500 }
          ].map((item, idx) => (
            <div
              key={idx}
              className="p-3.5 bg-[#FAF8F3] rounded-2xl border border-[#E2DDD5] flex items-center justify-between"
            >
              <div>
                <p className="font-bold text-[#253238]">{item.name}</p>
                <p className="text-[11px] text-[#5C6F68]">{item.date} | 수수료 공제: {item.fee.toLocaleString()}원</p>
              </div>
              <div className="text-right">
                <span className="font-bold text-[#176B68] text-sm">+{item.net.toLocaleString()}원</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hygiene and Safety Certifications */}
      <div className="bg-white rounded-3xl p-6 border border-[#E2DDD5] shadow-xs space-y-4">
        <div className="flex items-center gap-2">
          <Award className="w-5 h-5 text-[#176B68]" />
          <h2 className="font-bold text-base text-[#253238]">나의 인증 및 위생 보수 교육 이수 현황</h2>
        </div>

        <div className="space-y-2 text-xs">
          {[
            { name: '국가공인 미용사(네일) 종합 면허증', status: '인증 완료', date: '2014.03 취득' },
            { name: '시니어·고위험군 감염예방 소독 멸균 과정 (2026)', status: '이수 완료', date: '2026.01 갱신' },
            { name: '시니어 당뇨발·문제성 손발톱 비의료 생활케어 전문 수료', status: '이수 완료', date: '2025.10 갱신' }
          ].map((c, idx) => (
            <div key={idx} className="p-3 bg-[#FAF8F3] rounded-xl border border-[#E2DDD5] flex items-center justify-between">
              <div>
                <p className="font-bold text-[#253238]">{c.name}</p>
                <p className="text-[11px] text-[#5C6F68]">{c.date}</p>
              </div>
              <span className="text-[11px] bg-[#8DB7A8]/20 text-[#176B68] font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{c.status}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
