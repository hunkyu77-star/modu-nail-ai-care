import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Star,
  MapPin,
  Clock,
  ShieldCheck,
  CheckCircle2,
  SlidersHorizontal,
  ChevronRight,
  UserCheck,
  X,
  Award
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Practitioner } from '../../types';

export const ExpertListPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    practitioners,
    comparisonIds,
    toggleComparison,
    clearComparison,
    activeRecipient,
    latestAssessment
  } = useApp();

  const [filterSpecialty, setFilterSpecialty] = useState<string>('all');
  const [filterDistance, setFilterDistance] = useState<number>(5);

  const filteredPractitioners = practitioners.filter(pro => {
    if (pro.distanceKm > filterDistance) return false;
    if (filterSpecialty !== 'all' && !pro.specialties.includes(filterSpecialty as any)) {
      return false;
    }
    return true;
  });

  const comparedPros = practitioners.filter(p => comparisonIds.includes(p.id));

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6 pb-32 md:pb-16 text-[#253238]">
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-[#E2DDD5] shadow-xs space-y-2">
        <div className="flex items-center justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-[#8DB7A8]/20 px-2.5 py-0.5 rounded-full text-xs font-bold text-[#176B68]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI 알고리즘 맞춤 추천</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#253238] mt-1">
              {activeRecipient?.name} 님을 위한 검증 전문가
            </h1>
          </div>
          <span className="text-xs font-bold text-[#5C6F68] bg-[#FAF8F3] px-3 py-1 rounded-xl border border-[#E2DDD5]">
            총 {filteredPractitioners.length}명 매칭됨
          </span>
        </div>
        <p className="text-xs text-[#5C6F68]">
          거리(25%), 일정 적합성(20%), 관련 경력(20%), 감염예방 위생교육(20%), 만족도(15%)를 종합 산출한 안전 순위입니다.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="bg-[#FAF8F3] p-3 rounded-2xl border border-[#E2DDD5] flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-bold text-[#5C6F68] flex items-center gap-1">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>전문 분야:</span>
          </span>
          {['all', '발 위생관리', '손 위생관리', '파키오니키아(두꺼운 발톱)', '각질 보습'].map(spec => (
            <button
              key={spec}
              onClick={() => setFilterSpecialty(spec)}
              className={`px-3 py-1.5 rounded-xl font-bold transition-colors ${
                filterSpecialty === spec
                  ? 'bg-[#176B68] text-white'
                  : 'bg-white text-[#5C6F68] border border-[#E2DDD5] hover:bg-gray-100'
              }`}
            >
              {spec === 'all' ? '전체 보기' : spec}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="font-bold text-[#5C6F68]">반경:</span>
          <select
            value={filterDistance}
            onChange={e => setFilterDistance(Number(e.target.value))}
            className="bg-white border border-[#E2DDD5] rounded-xl px-2.5 py-1 text-xs font-bold text-[#176B68]"
          >
            <option value={2}>2km 이내</option>
            <option value={3}>3km 이내</option>
            <option value={5}>5km 이내</option>
          </select>
        </div>
      </div>

      {/* Practitioner Cards List */}
      <div className="space-y-4">
        {filteredPractitioners.map((pro, index) => {
          const isCompared = comparisonIds.includes(pro.id);
          return (
            <div
              key={pro.id}
              className={`bg-white rounded-3xl p-5 sm:p-6 border-2 transition-all shadow-xs hover:shadow-md flex flex-col justify-between space-y-4 relative ${
                index === 0
                  ? 'border-[#176B68] ring-4 ring-[#176B68]/5'
                  : 'border-[#E2DDD5] hover:border-[#176B68]/50'
              }`}
            >
              {/* Top Best Match Ribbon */}
              {index === 0 && (
                <div className="absolute -top-3 left-6 bg-[#176B68] text-white text-[11px] font-extrabold px-3 py-0.5 rounded-full shadow-xs flex items-center gap-1">
                  <Award className="w-3.5 h-3.5 text-[#8DB7A8]" />
                  <span>AI 최적 1순위 추천 ({pro.matchScore}점)</span>
                </div>
              )}

              {/* Main Card Content */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-1">
                <div className="flex items-center gap-4">
                  <img
                    src={pro.profileImage}
                    alt={`${pro.name} 전문가 프로필`}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border border-[#E2DDD5] shrink-0"
                  />
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-extrabold text-lg sm:text-xl text-[#253238]">
                        {pro.name} 전문가
                      </h3>
                      <span className="text-xs bg-[#8DB7A8]/20 text-[#176B68] px-2 py-0.5 rounded-full font-bold">
                        경력 {pro.experienceYears}년
                      </span>
                    </div>

                    <div className="flex items-center gap-3 text-xs text-[#5C6F68]">
                      <span className="flex items-center gap-1 text-[#E67E22] font-bold">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        <span>{pro.rating} ({pro.reviewCount})</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#176B68]" />
                        <span>{pro.distanceKm}km ({pro.estimatedTransitMin}분 거리)</span>
                      </span>
                    </div>

                    {/* Specialties pills */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {pro.specialties.map(spec => (
                        <span
                          key={spec}
                          className="text-[11px] font-medium bg-[#FAF8F3] text-[#5C6F68] px-2 py-0.5 rounded-md border border-[#E2DDD5]"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Price and Action */}
                <div className="text-right sm:self-center w-full sm:w-auto border-t sm:border-t-0 pt-3 sm:pt-0 border-[#E2DDD5]">
                  <p className="text-xs text-[#5C6F68]">예상 60분 관리비</p>
                  <p className="text-lg sm:text-xl font-extrabold text-[#176B68]">
                    {(pro.hourlyRate + pro.visitFee).toLocaleString()}원
                  </p>
                  <p className="text-[10px] text-[#8C7A6B]">방문출장비 포함</p>
                </div>
              </div>

              {/* Natural Language Match Reasons */}
              <div className="bg-[#FAF8F3] p-3.5 rounded-2xl border border-[#E2DDD5] space-y-1 text-xs">
                <p className="font-bold text-[#176B68] flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>추천 사유</span>
                </p>
                <ul className="space-y-1 text-[#5C6F68]">
                  {pro.matchReasons.map((reason, rIdx) => (
                    <li key={rIdx} className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#8DB7A8] shrink-0" />
                      <span>{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card Footer: Compare & Select */}
              <div className="flex items-center justify-between pt-1 gap-2">
                <button
                  onClick={() => toggleComparison(pro.id)}
                  className={`text-xs font-bold px-3 py-2 rounded-xl border transition-colors ${
                    isCompared
                      ? 'bg-[#176B68] text-white border-[#176B68]'
                      : 'bg-white text-[#5C6F68] border-[#E2DDD5] hover:bg-gray-50'
                  }`}
                >
                  {isCompared ? '✓ 비교함에 담김' : '+ 비교함 담기'}
                </button>

                <button
                  onClick={() => navigate(`/care/experts/${pro.id}`)}
                  className="flex items-center gap-1.5 bg-[#176B68] hover:bg-[#125350] text-white font-bold text-xs sm:text-sm px-4 py-2 rounded-xl transition-all"
                >
                  <span>프로필 및 예약</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Comparison Bottom Sheet (if items selected) */}
      {comparedPros.length > 0 && (
        <div className="fixed bottom-16 md:bottom-4 left-4 right-4 max-w-2xl mx-auto z-40 bg-[#FAF8F3] rounded-3xl p-4 shadow-2xl border-2 border-[#176B68] animate-in slide-in-from-bottom-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#176B68] animate-pulse" />
              <span className="font-bold text-sm text-[#176B68]">
                전문가 비교 ({comparedPros.length}/3)
              </span>
            </div>
            <button
              onClick={clearComparison}
              className="text-xs text-gray-500 hover:text-gray-800 flex items-center gap-1"
            >
              <X className="w-3.5 h-3.5" />
              <span>전체 비우기</span>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {comparedPros.map(cp => (
              <div
                key={cp.id}
                className="bg-white p-3 rounded-2xl border border-[#E2DDD5] text-xs space-y-1 relative"
              >
                <button
                  onClick={() => toggleComparison(cp.id)}
                  className="absolute top-1.5 right-1.5 text-gray-400 hover:text-black"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
                <p className="font-bold text-[#253238]">{cp.name} (경력 {cp.experienceYears}년)</p>
                <p className="text-[11px] text-[#E67E22] font-bold">★ {cp.rating}</p>
                <p className="text-[11px] text-[#5C6F68]">{cp.distanceKm}km ({cp.estimatedTransitMin}분)</p>
                <p className="text-xs font-bold text-[#176B68] pt-1">
                  {(cp.hourlyRate + cp.visitFee).toLocaleString()}원
                </p>
                <button
                  onClick={() => navigate(`/care/experts/${cp.id}`)}
                  className="w-full mt-2 py-1.5 bg-[#176B68] text-white text-[11px] font-bold rounded-lg"
                >
                  선택하기
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
