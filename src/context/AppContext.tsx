import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  UserRole,
  CareRecipient,
  IntakeData,
  RiskAssessment,
  Practitioner,
  Booking,
  CareReport,
  AccessibilitySettings,
  InstitutionRecipient,
  VisitRecord
} from '../types';
import {
  INITIAL_RECIPIENTS,
  PRACTITIONERS,
  INITIAL_INTAKE_SAMPLE,
  INITIAL_ASSESSMENT_SAMPLE,
  INITIAL_BOOKINGS,
  INITIAL_REPORTS,
  INSTITUTION_RECIPIENTS
} from '../data/mockData';

interface ToastMessage {
  id: string;
  message: string;
  type?: 'info' | 'success' | 'warning' | 'error';
}

interface AppContextType {
  role: UserRole;
  setRole: (role: UserRole) => void;
  recipients: CareRecipient[];
  selectedRecipientId: string;
  setSelectedRecipientId: (id: string) => void;
  activeRecipient: CareRecipient | undefined;
  addRecipient: (rec: Omit<CareRecipient, 'id'>) => string;
  
  intakeDraft: IntakeData;
  setIntakeDraft: React.Dispatch<React.SetStateAction<IntakeData>>;
  saveIntakeDraft: (data: Partial<IntakeData>) => void;
  latestAssessment: RiskAssessment | null;
  setLatestAssessment: (assessment: RiskAssessment | null) => void;
  
  practitioners: Practitioner[];
  comparisonIds: string[];
  toggleComparison: (id: string) => void;
  clearComparison: () => void;
  
  bookings: Booking[];
  addBooking: (bookingData: Omit<Booking, 'id' | 'createdAt'>) => Booking;
  updateBookingStatus: (id: string, status: Booking['status'], extra?: Partial<Booking>) => void;
  cancelBooking: (id: string) => void;
  
  reports: CareReport[];
  addReport: (report: CareReport) => void;
  
  institutionRecipients: InstitutionRecipient[];
  addInstitutionRecipients: (recs: InstitutionRecipient[]) => void;
  
  accessibility: AccessibilitySettings;
  updateAccessibility: (settings: Partial<AccessibilitySettings>) => void;
  speakText: (text: string) => void;
  
  toasts: ToastMessage[];
  showToast: (message: string, type?: ToastMessage['type']) => void;
  removeToast: (id: string) => void;
  
  resetDemoData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEY_PREFIX = 'modu_nail_';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load role
  const [role, setRoleState] = useState<UserRole>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_PREFIX + 'role');
    return (saved as UserRole) || 'caregiver';
  });

  // Recipients
  const [recipients, setRecipients] = useState<CareRecipient[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_PREFIX + 'recipients');
    return saved ? JSON.parse(saved) : INITIAL_RECIPIENTS;
  });

  const [selectedRecipientId, setSelectedRecipientId] = useState<string>(() => {
    return recipients[0]?.id || 'rec-1';
  });

  // Intake draft
  const [intakeDraft, setIntakeDraft] = useState<IntakeData>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_PREFIX + 'intakeDraft');
    return saved ? JSON.parse(saved) : INITIAL_INTAKE_SAMPLE;
  });

  // Assessment
  const [latestAssessment, setLatestAssessment] = useState<RiskAssessment | null>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_PREFIX + 'assessment');
    return saved ? JSON.parse(saved) : INITIAL_ASSESSMENT_SAMPLE;
  });

  // Practitioners
  const [practitioners] = useState<Practitioner[]>(PRACTITIONERS);
  const [comparisonIds, setComparisonIds] = useState<string[]>([]);

  // Bookings
  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_PREFIX + 'bookings');
    return saved ? JSON.parse(saved) : INITIAL_BOOKINGS;
  });

  // Reports
  const [reports, setReports] = useState<CareReport[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_PREFIX + 'reports');
    return saved ? JSON.parse(saved) : INITIAL_REPORTS;
  });

  // Institution recipients
  const [institutionRecipients, setInstitutionRecipients] = useState<InstitutionRecipient[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_PREFIX + 'inst_recipients');
    return saved ? JSON.parse(saved) : INSTITUTION_RECIPIENTS;
  });

  // Accessibility
  const [accessibility, setAccessibility] = useState<AccessibilitySettings>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_PREFIX + 'accessibility');
    return saved ? JSON.parse(saved) : { largeText: false, highContrast: false, voiceGuidance: false };
  });

  // Toasts
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_PREFIX + 'role', role);
  }, [role]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_PREFIX + 'recipients', JSON.stringify(recipients));
  }, [recipients]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_PREFIX + 'intakeDraft', JSON.stringify(intakeDraft));
  }, [intakeDraft]);

  useEffect(() => {
    if (latestAssessment) {
      localStorage.setItem(STORAGE_KEY_PREFIX + 'assessment', JSON.stringify(latestAssessment));
    }
  }, [latestAssessment]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_PREFIX + 'bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_PREFIX + 'reports', JSON.stringify(reports));
  }, [reports]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_PREFIX + 'accessibility', JSON.stringify(accessibility));
    
    // Apply classes to document element
    if (accessibility.largeText) {
      document.documentElement.classList.add('large-text-mode');
    } else {
      document.documentElement.classList.remove('large-text-mode');
    }

    if (accessibility.highContrast) {
      document.documentElement.classList.add('high-contrast-mode');
    } else {
      document.documentElement.classList.remove('high-contrast-mode');
    }
  }, [accessibility]);

  const setRole = (newRole: UserRole) => {
    setRoleState(newRole);
    showToast(`${getRoleDisplayName(newRole)} 모드로 전환되었습니다.`, 'info');
  };

  const showToast = (message: string, type: ToastMessage['type'] = 'info') => {
    const id = 'toast-' + Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const addRecipient = (data: Omit<CareRecipient, 'id'>) => {
    const id = 'rec-' + (recipients.length + 1);
    const newRec: CareRecipient = { ...data, id };
    setRecipients(prev => [newRec, ...prev]);
    setSelectedRecipientId(id);
    showToast(`${data.name} 님이 돌봄 대상자로 등록되었습니다.`, 'success');
    return id;
  };

  const saveIntakeDraft = (partial: Partial<IntakeData>) => {
    setIntakeDraft(prev => ({
      ...prev,
      ...partial,
      savedAt: new Date().toISOString().split('T')[0]
    }));
  };

  const toggleComparison = (id: string) => {
    setComparisonIds(prev => {
      if (prev.includes(id)) {
        return prev.filter(item => item !== id);
      }
      if (prev.length >= 3) {
        showToast('전문가 비교는 최대 3명까지 가능합니다.', 'warning');
        return prev;
      }
      return [...prev, id];
    });
  };

  const clearComparison = () => {
    setComparisonIds([]);
  };

  const addBooking = (bookingData: Omit<Booking, 'id' | 'createdAt'>) => {
    const id = 'book-' + Math.floor(1000 + Math.random() * 9000);
    const newBooking: Booking = {
      ...bookingData,
      id,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setBookings(prev => [newBooking, ...prev]);
    showToast('방문관리 예약이 성공적으로 접수되었습니다!', 'success');
    return newBooking;
  };

  const updateBookingStatus = (id: string, status: Booking['status'], extra?: Partial<Booking>) => {
    setBookings(prev =>
      prev.map(b => (b.id === id ? { ...b, status, ...(extra || {}) } : b))
    );
  };

  const cancelBooking = (id: string) => {
    updateBookingStatus(id, '서비스중단', { abortReason: '보호자 요청으로 인한 예약 취소' });
    showToast('예약이 취소되었습니다.', 'info');
  };

  const addReport = (report: CareReport) => {
    setReports(prev => [report, ...prev]);
    showToast('새로운 안심리포트가 등록되었습니다.', 'success');
  };

  const addInstitutionRecipients = (newRecs: InstitutionRecipient[]) => {
    setInstitutionRecipients(prev => [...newRecs, ...prev]);
  };

  const updateAccessibility = (settings: Partial<AccessibilitySettings>) => {
    setAccessibility(prev => {
      const next = { ...prev, ...settings };
      return next;
    });
  };

  const speakText = (text: string) => {
    if (!accessibility.voiceGuidance && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      // If voice guidance is turned on or explicitly clicked
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ko-KR';
      utterance.rate = 0.9; // clear, steady rate for seniors
      window.speechSynthesis.speak(utterance);
      showToast('음성 안내를 재생합니다.', 'info');
    }
  };

  const resetDemoData = () => {
    localStorage.clear();
    setRecipients(INITIAL_RECIPIENTS);
    setSelectedRecipientId(INITIAL_RECIPIENTS[0].id);
    setIntakeDraft(INITIAL_INTAKE_SAMPLE);
    setLatestAssessment(INITIAL_ASSESSMENT_SAMPLE);
    setBookings(INITIAL_BOOKINGS);
    setReports(INITIAL_REPORTS);
    setInstitutionRecipients(INSTITUTION_RECIPIENTS);
    setAccessibility({ largeText: false, highContrast: false, voiceGuidance: false });
    showToast('데모 데이터가 초기화되었습니다.', 'info');
  };

  const activeRecipient = recipients.find(r => r.id === selectedRecipientId) || recipients[0];

  return (
    <AppContext.Provider
      value={{
        role,
        setRole,
        recipients,
        selectedRecipientId,
        setSelectedRecipientId,
        activeRecipient,
        addRecipient,
        intakeDraft,
        setIntakeDraft,
        saveIntakeDraft,
        latestAssessment,
        setLatestAssessment,
        practitioners,
        comparisonIds,
        toggleComparison,
        clearComparison,
        bookings,
        addBooking,
        updateBookingStatus,
        cancelBooking,
        reports,
        addReport,
        institutionRecipients,
        addInstitutionRecipients,
        accessibility,
        updateAccessibility,
        speakText,
        toasts,
        showToast,
        removeToast,
        resetDemoData
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export function getRoleDisplayName(role: UserRole): string {
  switch (role) {
    case 'caregiver':
      return '이용자·보호자';
    case 'practitioner':
      return '네일 전문가';
    case 'institution':
      return '기관 담당자';
    case 'admin':
      return '관리자';
    default:
      return '';
  }
}
