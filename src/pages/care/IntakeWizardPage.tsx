import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Save,
  Camera,
  AlertCircle,
  CheckCircle2,
  HelpCircle,
  Upload,
  Trash2,
  ShieldCheck,
  Info
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { IntakeData } from '../../types';
import { analyzeIntakeWithAI } from '../../services/aiService';

export const IntakeWizardPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    activeRecipient,
    intakeDraft,
    setIntakeDraft,
    saveIntakeDraft,
    setLatestAssessment,
    showToast
  } = useApp();

  const [step, setStep] = useState<number>(1);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [photoPreview, setPhotoPreview] = useState<string>(
    intakeDraft.photos.frontUrl || 'https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?auto=format&fit=crop&q=80&w=400'
  );

  const totalSteps = 5;

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    if (step > 1) {
      setStep(step - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSaveDraft = () => {
    saveIntakeDraft(intakeDraft);
    showToast('문진 내용이 임시저장되었습니다.', 'success');
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setPhotoPreview(base64);
        setIntakeDraft(prev => ({
          ...prev,
          photos: {
            ...prev.photos,
            frontUrl: base64
          }
        }));
        showToast('사진이 등록되었습니다.', 'info');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemovePhoto = () => {
    setPhotoPreview('');
    setIntakeDraft(prev => ({
      ...prev,
      photos: {
        ...prev.photos,
        frontUrl: undefined
      }
    }));
  };

  const handleSubmit = async () => {
    if (!intakeDraft.consentGiven) {
      showToast('개인정보 및 민감정보 처리 방침에 동의해 주세요.', 'warning');
      return;
    }

    setIsSubmitting(true);
    showToast('AI가 안전 주의사항을 종합 분석하고 있습니다...', 'info');

    try {
      const assessment = await analyzeIntakeWithAI(
        intakeDraft,
        activeRecipient?.name || '김영희',
        activeRecipient?.age || 76
      );
      setLatestAssessment(assessment);
      navigate('/care/assessment');
    } catch {
      showToast('분석 중 오류가 발생하여 기본 분석 결과로 이동합니다.', 'warning');
      navigate('/care/assessment');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 space-y-6 pb-24 md:pb-12 text-[#253238]">
      {/* Header with Title and Step Progress */}
      <div className="bg-white p-5 rounded-2xl border border-[#E2DDD5] shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-xl bg-[#176B68]/10 text-[#176B68] flex items-center justify-center font-extrabold text-sm">
              {step}
            </span>
            <div>
              <h1 className="font-extrabold text-lg sm:text-xl text-[#176B68]">
                AI 맞춤 안전 사전문진
              </h1>
              <p className="text-xs text-[#5C6F68]">
                돌봄 대상: <strong>{activeRecipient?.name}</strong> 어르신 ({activeRecipient?.age}세)
              </p>
            </div>
          </div>
          <button
            onClick={handleSaveDraft}
            className="flex items-center gap-1 text-xs font-bold text-[#5C6F68] hover:text-[#176B68] bg-[#FAF8F3] px-3 py-1.5 rounded-xl border border-[#E2DDD5] transition-colors"
          >
            <Save className="w-3.5 h-3.5" />
            <span>임시저장</span>
          </button>
        </div>

        {/* 5-Step Bar */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-[11px] font-bold text-[#5C6F68]">
            <span>1. 기본 부위</span>
            <span>2. 건강 주의</span>
            <span>3. 현재 증상</span>
            <span>4. 사진 등록</span>
            <span>5. 희망 서비스</span>
          </div>
          <div className="w-full h-2 bg-[#E2DDD5] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#176B68] transition-all duration-300 rounded-full"
              style={{ width: `${(step / totalSteps) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* STEP 1: Basic Condition */}
      {step === 1 && (
        <div className="bg-white p-6 rounded-2xl border border-[#E2DDD5] shadow-xs space-y-6 animate-in fade-in duration-150">
          <div className="border-b border-[#E2DDD5] pb-3">
            <h2 className="text-lg font-bold text-[#253238]">1단계. 관리 대상 부위 및 불편 사항</h2>
            <p className="text-xs text-[#5C6F68] mt-0.5">
              관리가 필요한 부위와 가장 불편하신 점을 선택해 주세요.
            </p>
          </div>

          {/* Target Area */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-[#5C6F68]">관리 희망 부위 *</label>
            <div className="grid grid-cols-3 gap-3">
              {(['손', '발', '손과 발 모두'] as const).map(area => (
                <button
                  key={area}
                  type="button"
                  onClick={() => setIntakeDraft(prev => ({ ...prev, targetArea: area }))}
                  className={`p-3.5 rounded-xl border-2 font-bold text-sm text-center transition-all ${
                    intakeDraft.targetArea === area
                      ? 'border-[#176B68] bg-[#176B68]/10 text-[#176B68]'
                      : 'border-[#E2DDD5] bg-[#FAF8F3] hover:border-[#176B68]/40 text-[#253238]'
                  }`}
                >
                  {area}
                </button>
              ))}
            </div>
          </div>

          {/* Discomfort Areas */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-[#5C6F68]">주요 불편 증상 (중복 선택 가능)</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                '손발톱이 두꺼워져 직접 깎기 어려움',
                '발뒤꿈치 갈라짐 및 건조함',
                '발톱 가장자리가 살을 누름',
                '큐티클 주변이 거칠고 일어남',
                '허리를 굽히기 힘들어 자가 위생관리 불가',
                '손발톱 표면이 울퉁불퉁함'
              ].map(item => {
                const isSelected = intakeDraft.discomfortAreas.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setIntakeDraft(prev => ({
                        ...prev,
                        discomfortAreas: isSelected
                          ? prev.discomfortAreas.filter(d => d !== item)
                          : [...prev.discomfortAreas, item]
                      }));
                    }}
                    className={`p-3 rounded-xl border text-left text-xs font-bold flex items-center justify-between transition-all ${
                      isSelected
                        ? 'border-[#176B68] bg-[#176B68]/5 text-[#176B68]'
                        : 'border-[#E2DDD5] bg-[#FAF8F3] text-[#5C6F68]'
                    }`}
                  >
                    <span>{item}</span>
                    {isSelected && <CheckCircle2 className="w-4 h-4 text-[#176B68] shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Last care date */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-[#5C6F68]">최근 손·발 정리 시기</label>
            <div className="grid grid-cols-3 gap-2">
              {['1개월 이내', '1~3개월 사이', '3개월 이상 / 기억 안남'].map(dateOption => (
                <button
                  key={dateOption}
                  type="button"
                  onClick={() => setIntakeDraft(prev => ({ ...prev, lastCareDate: dateOption }))}
                  className={`p-2.5 rounded-xl border text-xs font-bold text-center transition-all ${
                    intakeDraft.lastCareDate === dateOption
                      ? 'border-[#176B68] bg-[#176B68]/10 text-[#176B68]'
                      : 'border-[#E2DDD5] bg-[#FAF8F3] text-[#5C6F68]'
                  }`}
                >
                  {dateOption}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* STEP 2: Health Conditions */}
      {step === 2 && (
        <div className="bg-white p-6 rounded-2xl border border-[#E2DDD5] shadow-xs space-y-6 animate-in fade-in duration-150">
          <div className="border-b border-[#E2DDD5] pb-3">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-[#253238]">2단계. 건강 관련 주의정보 확인</h2>
              <span className="text-[11px] bg-[#8DB7A8]/20 text-[#176B68] px-2 py-0.5 rounded font-bold">
                비의료 참고용
              </span>
            </div>
            <p className="text-xs text-[#5C6F68] mt-0.5">
              의료 진단이 아닌 <strong>‘안전한 위생관리 방식(자극 방지, 소독제 선택)’</strong>을 결정하기 위한 질문입니다. 알고 계신 범위에서 편하게 체크해 주세요.
            </p>
          </div>

          {/* Health Conditions Multi-select */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-[#5C6F68]">보유 질환 및 상태 (중복 선택)</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {[
                '당뇨 (혈당 관리중)',
                '고혈압',
                '혈액응고/항응고제 복용',
                '골다공증',
                '치매 / 인지저하',
                '피부알레르기 / 아토피',
                '특이질환 없음'
              ].map(cond => {
                const isSelected = intakeDraft.healthConditions.includes(cond);
                return (
                  <button
                    key={cond}
                    type="button"
                    onClick={() => {
                      if (cond === '특이질환 없음') {
                        setIntakeDraft(prev => ({ ...prev, healthConditions: ['특이질환 없음'] }));
                      } else {
                        setIntakeDraft(prev => ({
                          ...prev,
                          healthConditions: isSelected
                            ? prev.healthConditions.filter(c => c !== cond)
                            : [...prev.healthConditions.filter(c => c !== '특이질환 없음'), cond]
                        }));
                      }
                    }}
                    className={`p-3 rounded-xl border text-left text-xs font-bold transition-all ${
                      isSelected
                        ? 'border-[#176B68] bg-[#176B68]/10 text-[#176B68]'
                        : 'border-[#E2DDD5] bg-[#FAF8F3] text-[#5C6F68]'
                    }`}
                  >
                    {cond}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Medications & Allergies Text */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#5C6F68] mb-1">
                복용 중인 주요 약물 (선택)
              </label>
              <input
                type="text"
                placeholder="예: 당뇨약 아침 1회, 아스피린 등"
                value={intakeDraft.medications}
                onChange={e => setIntakeDraft(prev => ({ ...prev, medications: e.target.value }))}
                className="w-full bg-[#FAF8F3] border border-[#E2DDD5] rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-[#176B68] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#5C6F68] mb-1">
                알레르기 및 피부 민감성 (선택)
              </label>
              <input
                type="text"
                placeholder="예: 알코올 소독제 알레르기, 특정 크림 향료 등"
                value={intakeDraft.allergies}
                onChange={e => setIntakeDraft(prev => ({ ...prev, allergies: e.target.value }))}
                className="w-full bg-[#FAF8F3] border border-[#E2DDD5] rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-[#176B68] focus:outline-none"
              />
            </div>
          </div>

          {/* Bleeding Risk Toggle */}
          <div className="bg-[#FAF8F3] p-4 rounded-xl border border-[#E2DDD5] flex items-center justify-between">
            <div className="space-y-0.5">
              <span className="font-bold text-xs text-[#253238]">작은 자극에도 멍이나 출혈이 쉽게 생기나요?</span>
              <p className="text-[11px] text-[#5C6F68]">체크 시 니퍼 사용을 일체 배제하고 연마 버퍼만 사용합니다.</p>
            </div>
            <button
              type="button"
              onClick={() => setIntakeDraft(prev => ({ ...prev, bleedingRisk: !prev.bleedingRisk }))}
              className={`w-12 h-6 rounded-full transition-colors relative ${
                intakeDraft.bleedingRisk ? 'bg-[#176B68]' : 'bg-gray-300'
              }`}
            >
              <span
                className={`w-5 h-5 rounded-full bg-white absolute top-0.5 transition-transform ${
                  intakeDraft.bleedingRisk ? 'translate-x-6' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: Current Symptoms (Red Flag Triggers) */}
      {step === 3 && (
        <div className="bg-white p-6 rounded-2xl border border-[#E2DDD5] shadow-xs space-y-6 animate-in fade-in duration-150">
          <div className="border-b border-[#E2DDD5] pb-3">
            <h2 className="text-lg font-bold text-[#253238]">3단계. 현재 피부·손발톱 상태 확인</h2>
            <p className="text-xs text-[#5C6F68] mt-0.5">
              안전한 비의료 서비스를 위해 현재 상처나 심한 통증이 있는지 확인합니다.
            </p>
          </div>

          <div className="bg-[#FFF4E5] border border-[#FFD8A8] p-4 rounded-xl text-xs text-[#8C5E00] flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0 text-[#E67E22] mt-0.5" />
            <div>
              <strong>중요 안내:</strong> 상처나 출혈, 진물, 심한 통증이 있을 경우 2차 감염 방지를 위해 방문 서비스가 보류되며 의료기관 진료를 우선 권고합니다.
            </div>
          </div>

          {/* Checklist of symptoms */}
          <div className="space-y-2">
            {[
              {
                key: 'hasWound',
                label: '피부에 찢어지거나 벌어진 상처가 있다',
                sub: '상처가 있는 경우 서비스 보류'
              },
              {
                key: 'hasBleeding',
                label: '최근 출혈이 있었거나 피가 맺혀 있다',
                sub: '출혈 징후가 있을 시 서비스 보류'
              },
              {
                key: 'hasHeatOrFever',
                label: '손발가락 부위에 붉은 열감이나 부기가 있다',
                sub: '급성 염증 의심 시 서비스 보류'
              },
              {
                key: 'suspectedInfection',
                label: '고름, 진물 등 감염이 의심되는 분비물이 있다',
                sub: '화농성 병변 시 서비스 보류'
              },
              {
                key: 'severePain',
                label: '살짝만 스쳐도 찌르는 듯한 극심한 통증이 있다',
                sub: '원인 파악을 위한 병원 진료 권고'
              },
              {
                key: 'thickenedNails',
                label: '손톱 또는 발톱이 심하게 두꺼워져 있다 (노인성 비후)',
                sub: '주의관리 가능 (연마 버퍼 맞춤 진행)'
              },
              {
                key: 'ingrownNail',
                label: '발톱 양쪽 모서리가 살 쪽으로 파고들어가 있다',
                sub: '주의관리 가능 (비의료 정돈 진행)'
              }
            ].map(sym => {
              const checked = !!(intakeDraft.currentSymptoms as any)[sym.key];
              return (
                <div
                  key={sym.key}
                  onClick={() =>
                    setIntakeDraft(prev => ({
                      ...prev,
                      currentSymptoms: {
                        ...prev.currentSymptoms,
                        [sym.key]: !checked
                      }
                    }))
                  }
                  className={`p-3.5 rounded-xl border cursor-pointer flex items-center justify-between transition-all ${
                    checked
                      ? sym.key === 'thickenedNails' || sym.key === 'ingrownNail'
                        ? 'border-[#E67E22] bg-[#FFF8EE]'
                        : 'border-[#D9534F] bg-[#FFF2F0]'
                      : 'border-[#E2DDD5] bg-[#FAF8F3] hover:border-gray-400'
                  }`}
                >
                  <div>
                    <p className={`text-xs font-bold ${checked ? 'text-[#253238]' : 'text-[#5C6F68]'}`}>
                      {sym.label}
                    </p>
                    <p className="text-[11px] text-[#6A7B76]">{sym.sub}</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => {}}
                    className="w-4 h-4 text-[#176B68] rounded"
                  />
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* STEP 4: Photo Upload with Guide Overlay */}
      {step === 4 && (
        <div className="bg-white p-6 rounded-2xl border border-[#E2DDD5] shadow-xs space-y-6 animate-in fade-in duration-150">
          <div className="border-b border-[#E2DDD5] pb-3">
            <h2 className="text-lg font-bold text-[#253238]">4단계. 손·발 상태 사진 등록 (선택)</h2>
            <p className="text-xs text-[#5C6F68] mt-0.5">
              정확한 사전 위험 분석과 전문가 준비를 위해 정면 또는 측면 사진을 등록해 주세요.
            </p>
          </div>

          {/* Guide Overlay info */}
          <div className="bg-[#FAF8F3] p-4 rounded-xl border border-[#E2DDD5] space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-[#176B68]">
              <Camera className="w-4 h-4" />
              <span>촬영 가이드</span>
            </div>
            <ul className="text-[11px] text-[#5C6F68] space-y-1 list-disc list-inside">
              <li>밝은 조명 아래에서 손·발 전체가 잘 보이도록 정면에서 촬영해 주세요.</li>
              <li>발톱의 두께나 갈라짐 부위가 뚜렷하게 보이도록 초점을 맞춰주세요.</li>
              <li>등록된 사진은 <strong>비공개 암호화</strong>되어 배정된 전문가 방문 준비에만 열람됩니다.</li>
            </ul>
          </div>

          {/* Image Upload Box */}
          <div className="space-y-3">
            {photoPreview ? (
              <div className="relative rounded-2xl overflow-hidden border-2 border-[#176B68] aspect-4/3 max-w-sm mx-auto shadow-sm">
                <img
                  src={photoPreview}
                  alt="등록된 손발 상태 사진"
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={handleRemovePhoto}
                  className="absolute top-3 right-3 bg-black/70 hover:bg-black text-white p-2 rounded-xl text-xs flex items-center gap-1"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>사진 삭제</span>
                </button>
              </div>
            ) : (
              <label className="border-2 border-dashed border-[#8DB7A8] hover:border-[#176B68] rounded-2xl p-8 flex flex-col items-center justify-center gap-2 cursor-pointer bg-[#FAF8F3]/50 transition-colors">
                <div className="w-12 h-12 rounded-full bg-[#176B68]/10 text-[#176B68] flex items-center justify-center">
                  <Upload className="w-6 h-6" />
                </div>
                <span className="text-sm font-bold text-[#176B68]">사진 업로드 또는 촬영</span>
                <span className="text-xs text-[#5C6F68]">JPG, PNG 파일 지원</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </label>
            )}

            <div>
              <label className="block text-xs font-bold text-[#5C6F68] mb-1">
                사진 관련 추가 메모 (선택)
              </label>
              <input
                type="text"
                placeholder="예: 엄지발톱에 약간의 변색이 있으나 통증은 없음"
                value={intakeDraft.photos.description || ''}
                onChange={e =>
                  setIntakeDraft(prev => ({
                    ...prev,
                    photos: { ...prev.photos, description: e.target.value }
                  }))
                }
                className="w-full bg-[#FAF8F3] border border-[#E2DDD5] rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-[#176B68] focus:outline-none"
              />
            </div>
          </div>
        </div>
      )}

      {/* STEP 5: Requested Services & Privacy Consent */}
      {step === 5 && (
        <div className="bg-white p-6 rounded-2xl border border-[#E2DDD5] shadow-xs space-y-6 animate-in fade-in duration-150">
          <div className="border-b border-[#E2DDD5] pb-3">
            <h2 className="text-lg font-bold text-[#253238]">5단계. 희망 서비스 & 개인정보 동의</h2>
            <p className="text-xs text-[#5C6F68] mt-0.5">
              원하시는 비의료 생활관리 항목을 선택하시고 민감정보 처리에 동의해 주세요.
            </p>
          </div>

          {/* Requested Services */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-[#5C6F68]">희망 관리 서비스 (복수 선택)</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                { name: '손톱/발톱 위생정리 (길이·모양 다듬기)', active: true },
                { name: '발뒤꿈치 굳은 각질 저자극 보습정리', active: true },
                { name: '큐티클 비의료 오일 마사지 정돈', active: true },
                { name: '영양 보습 코팅 케어', active: true },
                { name: '인조 네일 연장 / 젤 아트 시술', active: false, note: '안전상 서비스 제한' }
              ].map(srv => {
                const isSelected = intakeDraft.requestedServices.includes(srv.name);
                return (
                  <button
                    key={srv.name}
                    type="button"
                    disabled={!srv.active}
                    onClick={() => {
                      if (!srv.active) return;
                      setIntakeDraft(prev => ({
                        ...prev,
                        requestedServices: isSelected
                          ? prev.requestedServices.filter(s => s !== srv.name)
                          : [...prev.requestedServices, srv.name]
                      }));
                    }}
                    className={`p-3 rounded-xl border text-left text-xs font-bold flex items-center justify-between transition-all ${
                      !srv.active
                        ? 'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed'
                        : isSelected
                        ? 'border-[#176B68] bg-[#176B68]/10 text-[#176B68]'
                        : 'border-[#E2DDD5] bg-[#FAF8F3] text-[#5C6F68]'
                    }`}
                  >
                    <span>{srv.name}</span>
                    {srv.note && (
                      <span className="text-[10px] text-red-500 font-normal">{srv.note}</span>
                    )}
                    {isSelected && <CheckCircle2 className="w-4 h-4 text-[#176B68] shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Privacy & Sensitive Health Data Consent */}
          <div className="bg-[#FAF8F3] p-4 rounded-xl border border-[#E2DDD5] space-y-3">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#176B68]">
              <ShieldCheck className="w-4 h-4" />
              <span>개인정보 및 민감정보 수집·이용 동의</span>
            </div>
            <div className="text-[11px] text-[#5C6F68] space-y-1.5 leading-relaxed bg-white p-3 rounded-lg border border-[#E2DDD5]">
              <p>
                <strong>[필수] 민감정보(건강정보 및 신체사진) 수집 및 이용 목적:</strong> AI 안전분류 및 방문 전문가 사전 위생 주의사항 확인
              </p>
              <p>
                <strong>보유 및 이용 기간:</strong> 회원 탈퇴 또는 동의 철회 시 즉시 파기 (마이페이지에서 언제든 삭제 요청 가능)
              </p>
              <p>
                <strong>고지 사항:</strong> 본 동의는 방문 위생관리 목적에 한하며, 의료기관 진단 대용으로 사용되지 않습니다.
              </p>
            </div>

            <label className="flex items-center gap-2 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={intakeDraft.consentGiven}
                onChange={e =>
                  setIntakeDraft(prev => ({ ...prev, consentGiven: e.target.checked }))
                }
                className="w-4 h-4 text-[#176B68] rounded"
              />
              <span className="text-xs font-bold text-[#253238]">
                [필수] 위의 개인정보 및 민감정보 처리에 동의합니다.
              </span>
            </label>
          </div>
        </div>
      )}

      {/* Navigation Buttons (Prev / Next / Submit) */}
      <div className="flex items-center justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={handlePrev}
          disabled={step === 1}
          className={`px-5 py-3 rounded-xl font-bold text-sm flex items-center gap-1 border transition-all ${
            step === 1
              ? 'border-gray-200 text-gray-300 cursor-not-allowed'
              : 'border-[#E2DDD5] bg-white hover:bg-[#FAF8F3] text-[#253238]'
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
          <span>이전</span>
        </button>

        {step < totalSteps ? (
          <button
            type="button"
            onClick={handleNext}
            className="px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-1 bg-[#176B68] hover:bg-[#125350] text-white shadow-xs transition-colors"
          >
            <span>다음 단계</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            disabled={isSubmitting}
            onClick={handleSubmit}
            className="px-7 py-3 rounded-xl font-bold text-sm flex items-center gap-2 bg-[#F28C7F] hover:bg-[#e07567] text-white shadow-md transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>{isSubmitting ? 'AI 분석 중...' : 'AI 안전 분석 결과 보기'}</span>
          </button>
        )}
      </div>
    </div>
  );
};
