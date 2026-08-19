import React from 'react';
import { CheckCircle2, AlertTriangle, AlertCircle, Info, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-20 md:bottom-6 right-4 left-4 md:left-auto md:max-w-sm z-50 flex flex-col gap-2 pointer-events-none">
      {toasts.map(toast => {
        let bgColor = 'bg-[#176B68] text-white';
        let Icon = Info;

        if (toast.type === 'success') {
          bgColor = 'bg-[#176B68] text-white';
          Icon = CheckCircle2;
        } else if (toast.type === 'warning') {
          bgColor = 'bg-[#E67E22] text-white';
          Icon = AlertTriangle;
        } else if (toast.type === 'error') {
          bgColor = 'bg-[#D9534F] text-white';
          Icon = AlertCircle;
        }

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center justify-between p-3.5 rounded-2xl shadow-xl border border-white/20 text-sm font-medium ${bgColor} animate-in slide-in-from-bottom-2 fade-in duration-200`}
            role="alert"
          >
            <div className="flex items-center gap-2.5">
              <Icon className="w-5 h-5 shrink-0 opacity-90" />
              <span>{toast.message}</span>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="p-1 rounded-lg hover:bg-white/20 ml-2 shrink-0"
              aria-label="닫기"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
