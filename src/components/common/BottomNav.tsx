import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  Home,
  CalendarCheck,
  FileText,
  User,
  Inbox,
  Calendar,
  Wallet,
  Users,
  Building,
  BarChart3,
  ShieldAlert
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const BottomNav: React.FC = () => {
  const { role } = useApp();

  const renderNavLinks = () => {
    switch (role) {
      case 'caregiver':
        return [
          { to: '/care/home', label: '홈', icon: Home },
          { to: '/care/bookings', label: '예약내역', icon: CalendarCheck },
          { to: '/care/reports/rep-100', label: '안심리포트', icon: FileText },
          { to: '/care/settings', label: '마이페이지', icon: User }
        ];

      case 'practitioner':
        return [
          { to: '/pro/home', label: '홈', icon: Home },
          { to: '/pro/requests', label: '매칭요청', icon: Inbox },
          { to: '/pro/schedule', label: '방문일정', icon: Calendar },
          { to: '/pro/earnings', label: '수익·인증', icon: Wallet }
        ];

      case 'institution':
        return [
          { to: '/org/dashboard', label: '대시보드', icon: Building },
          { to: '/org/recipients', label: '대상자', icon: Users },
          { to: '/org/group-booking', label: '단체예약', icon: CalendarCheck },
          { to: '/org/reports', label: '통계리포트', icon: BarChart3 }
        ];

      case 'admin':
        return [
          { to: '/admin', label: '관리자 대시보드', icon: ShieldAlert },
          { to: '/care/home', label: '보호자뷰', icon: Home },
          { to: '/pro/home', label: '전문가뷰', icon: Wallet },
          { to: '/org/dashboard', label: '기관뷰', icon: Building }
        ];

      default:
        return [];
    }
  };

  const navItems = renderNavLinks();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 bg-[#FAF8F3]/95 backdrop-blur border-t border-[#E2DDD5] md:hidden shadow-lg">
      <div className="flex items-center justify-around h-16 max-w-md mx-auto px-2">
        {navItems.map(item => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center flex-1 h-full min-h-[48px] py-1 text-[11px] font-bold transition-all ${
                  isActive
                    ? 'text-[#176B68] scale-105'
                    : 'text-[#6A7B76] hover:text-[#253238]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <div
                    className={`p-1 rounded-xl transition-all ${
                      isActive ? 'bg-[#176B68]/15 text-[#176B68]' : ''
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="mt-0.5 tracking-tight">{item.label}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};
