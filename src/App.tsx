import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/common/Header';
import { BottomNav } from './components/common/BottomNav';
import { ToastContainer } from './components/common/ToastContainer';

// Pages
import { LandingPage } from './pages/LandingPage';
import { CareHomePage } from './pages/care/CareHomePage';
import { IntakeWizardPage } from './pages/care/IntakeWizardPage';
import { AssessmentResultPage } from './pages/care/AssessmentResultPage';
import { ExpertListPage } from './pages/care/ExpertListPage';
import { ExpertDetailPage } from './pages/care/ExpertDetailPage';
import { BookingStatusPage } from './pages/care/BookingStatusPage';
import { CareReportDetailPage } from './pages/care/CareReportDetailPage';
import { SettingsPage } from './pages/care/SettingsPage';

// Pro Pages
import { ProHomePage } from './pages/pro/ProHomePage';
import { ProRequestsPage } from './pages/pro/ProRequestsPage';
import { ProSchedulePage } from './pages/pro/ProSchedulePage';
import { ProEarningsPage } from './pages/pro/ProEarningsPage';
import { VisitRecordPage } from './pages/pro/VisitRecordPage';

// Org Pages
import { OrgDashboardPage } from './pages/org/OrgDashboardPage';
import { OrgRecipientsPage } from './pages/org/OrgRecipientsPage';
import { OrgGroupBookingPage } from './pages/org/OrgGroupBookingPage';
import { OrgReportsPage } from './pages/org/OrgReportsPage';

// Admin Page
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';

const AppLayout: React.FC = () => {
  const { accessibility } = useApp();

  return (
    <div
      className={`min-h-screen flex flex-col font-sans transition-colors duration-150 ${
        accessibility.highContrast
          ? 'bg-white text-black contrast-125'
          : 'bg-[#F4F1EA] text-[#253238]'
      } ${accessibility.largeText ? 'text-lg [&_button]:text-base [&_input]:text-base' : ''}`}
    >
      <Header />
      <main className="flex-1 w-full max-w-5xl mx-auto">
        <Routes>
          {/* Public Landing */}
          <Route path="/" element={<LandingPage />} />

          {/* Caregiver / Beneficiary Flow */}
          <Route path="/care/home" element={<CareHomePage />} />
          <Route path="/care/intake" element={<IntakeWizardPage />} />
          <Route path="/care/assessment" element={<AssessmentResultPage />} />
          <Route path="/care/experts" element={<ExpertListPage />} />
          <Route path="/care/experts/:id" element={<ExpertDetailPage />} />
          <Route path="/care/bookings" element={<BookingStatusPage />} />
          <Route path="/care/reports/:id" element={<CareReportDetailPage />} />
          <Route path="/care/settings" element={<SettingsPage />} />

          {/* Practitioner Flow */}
          <Route path="/pro/home" element={<ProHomePage />} />
          <Route path="/pro/requests" element={<ProRequestsPage />} />
          <Route path="/pro/schedule" element={<ProSchedulePage />} />
          <Route path="/pro/earnings" element={<ProEarningsPage />} />
          <Route path="/pro/visits/:id" element={<VisitRecordPage />} />

          {/* Institution Flow */}
          <Route path="/org/dashboard" element={<OrgDashboardPage />} />
          <Route path="/org/recipients" element={<OrgRecipientsPage />} />
          <Route path="/org/group-booking" element={<OrgGroupBookingPage />} />
          <Route path="/org/reports" element={<OrgReportsPage />} />

          {/* Admin Flow */}
          <Route path="/admin" element={<AdminDashboardPage />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <BottomNav />
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppLayout />
      </BrowserRouter>
    </AppProvider>
  );
}
