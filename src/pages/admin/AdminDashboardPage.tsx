import React, { useState } from 'react';
import {
  ShieldAlert,
  UserCheck,
  Activity,
  Award,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  FileCheck,
  TrendingUp,
  Search
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AdminDashboardPage: React.FC = () => {
  const { practitioners, showToast } = useApp();

  const [verificationQueue, setVerificationQueue] = useState([
    {
      id: 'app-501',
      name: '윤혜경',
      experience: 8,
      licenseNo: '제2018-00492호 (국가공인 네일미용사)',
      hygieneScore: '100점 (2026 이수)',
      appliedDate: '2026-08-22',
      status: '심사대기'
    },
    {
      id: 'app-502',
      name: '송지훈',
      experience: 5,
      licenseNo: '제2021-00812호 (국가공인 네일미용사)',
      hygieneScore: '95점 (2026 이수)',
      appliedDate: '2026-08-23',
      status: '심사대기'
    }
  ]);

  const handleApprovePro = (id: string, name: string) => {
    setVerificationQueue(prev => prev.filter(p => p.id !== id));
    showToast(`${name} 전문가의 면허 및 위생교육 검증이 승인되었습니다.`, 'success');
  };

  const handleRejectPro = (id: string) => {
    setVerificationQueue(prev => prev.filter(p => p.id !== id));
    showToast('전문가 신청이 반려되었습니다 (서류 보완 요청).', 'info');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-6 pb-28 md:pb-16 text-[#253238]">
      {/* Admin Top Banner */}
      <div className="bg-[#176B68] text-white p-6 rounded-3xl shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs bg-white/20 px-2.5 py-0.5 rounded-full font-bold">
                플랫폼 통합 관제
              </span>
              <span className="text-[11px] text-[#8DB7A8]">비의료 생활돌봄 품질 안전 센터</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-1">
              모두의 네일 관리자 대시보드
            </h1>
          </div>
          <span className="text-xs bg-white/10 px-3 py-1.5 rounded-xl border border-white/20">
            실시간 시스템 정상 가동 중
          </span>
        </div>

        {/* High-level KPIs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          <div className="bg-white/10 backdrop-blur-xs p-3.5 rounded-2xl border border-white/10">
            <p className="text-[11px] text-white/80">누적 안전 방문 완료</p>
            <p className="text-xl font-extrabold">1,284건</p>
          </div>
          <div className="bg-white/10 backdrop-blur-xs p-3.5 rounded-2xl border border-white/10">
            <p className="text-[11px] text-white/80">활동 검증 전문가</p>
            <p className="text-xl font-extrabold">48명</p>
          </div>
          <div className="bg-white/10 backdrop-blur-xs p-3.5 rounded-2xl border border-white/10">
            <p className="text-[11px] text-white/80">AI 문진 보류/경고율</p>
            <p className="text-xl font-extrabold text-[#F3B062]">3.8% (안전 차단)</p>
          </div>
          <div className="bg-white/10 backdrop-blur-xs p-3.5 rounded-2xl border border-white/10">
            <p className="text-[11px] text-white/80">감염 사고 발생률</p>
            <p className="text-xl font-extrabold text-[#8DB7A8]">0.00% (무사고)</p>
          </div>
        </div>
      </div>

      {/* Verification Queue Section */}
      <div className="bg-white rounded-3xl p-6 border border-[#E2DDD5] shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-[#E2DDD5] pb-3">
          <div className="flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-[#176B68]" />
            <h2 className="font-bold text-base text-[#253238]">
              전문가 자격 및 위생교육 심사 대기 ({verificationQueue.length}명)
            </h2>
          </div>
          <span className="text-xs text-[#5C6F68]">면허 및 멸균소독 과정 검증</span>
        </div>

        {verificationQueue.length > 0 ? (
          <div className="space-y-3">
            {verificationQueue.map(item => (
              <div
                key={item.id}
                className="p-4 bg-[#FAF8F3] rounded-2xl border border-[#E2DDD5] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-[#253238]">{item.name} 지원자</span>
                    <span className="text-[#176B68] bg-[#8DB7A8]/20 px-2 py-0.5 rounded-md font-bold">
                      경력 {item.experience}년
                    </span>
                  </div>
                  <p className="text-[#5C6F68]">{item.licenseNo}</p>
                  <p className="text-[#176B68] font-bold">위생 시험: {item.hygieneScore}</p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleRejectPro(item.id)}
                    className="px-3.5 py-2 bg-white hover:bg-gray-100 border border-[#E2DDD5] text-red-600 font-bold rounded-xl"
                  >
                    반려
                  </button>
                  <button
                    onClick={() => handleApprovePro(item.id, item.name)}
                    className="px-4 py-2 bg-[#176B68] hover:bg-[#125350] text-white font-bold rounded-xl shadow-xs"
                  >
                    자격 승인
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-[#5C6F68] py-4 text-center">
            현재 대기 중인 전문가 심사 요청이 없습니다.
          </p>
        )}
      </div>

      {/* Incident & Safety Monitor */}
      <div className="bg-white rounded-3xl p-6 border border-[#E2DDD5] shadow-xs space-y-4">
        <div className="flex items-center gap-2 border-b border-[#E2DDD5] pb-3">
          <ShieldAlert className="w-5 h-5 text-[#E67E22]" />
          <h2 className="font-bold text-base text-[#253238]">이상 징후 및 서비스 중단 모니터링 로그</h2>
        </div>

        <div className="space-y-3 text-xs">
          {[
            {
              time: '2026-08-21 14:35',
              type: '사전문진 빨강 등급 (차단)',
              recipient: '최○○ (81세)',
              reason: '당뇨발 궤양 초기 의심 및 발가락 출혈 보고',
              action: '인근 마포 피부과의원 유선 진료 권고 완료'
            },
            {
              time: '2026-08-18 11:20',
              type: '현장 안전 프로토콜 가동',
              recipient: '김○○ (78세)',
              reason: '발톱 주위 미세 열감 호소로 비의료 관리 즉시 중단',
              action: '보호자 안심 알림 전송 및 전액 환불 조치 완료'
            }
          ].map((log, idx) => (
            <div key={idx} className="p-3.5 bg-[#FFF8EE] rounded-2xl border border-[#F3B062]/30 space-y-1">
              <div className="flex items-center justify-between font-bold">
                <span className="text-[#C93B2B] flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>{log.type}</span>
                </span>
                <span className="text-gray-400 font-normal">{log.time}</span>
              </div>
              <p className="text-[#253238]">
                <strong>대상:</strong> {log.recipient} | <strong>원인:</strong> {log.reason}
              </p>
              <p className="text-[#176B68] font-medium">조치 내역: {log.action}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
