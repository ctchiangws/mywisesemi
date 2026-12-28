
import React from 'react';
import Header from '@/components/Header';
import DepartmentsList from '@/components/DepartmentsList';
import ProjectsList from '@/components/ProjectsList';
import Announcements from '@/components/Announcements';
import EventCalendar from '@/components/EventCalendar';
import SharedDocuments from '@/components/SharedDocuments';
import TopCalendar from '@/components/TopCalendar';
import ISODocuments from '@/components/ISODocuments';
import DailyTools from '@/components/DailyTools';
import ProjectTools from '@/components/ProjectTools';
import WiseFormSummary from '@/components/WiseFormSummary';
import QualityPolicy from '@/components/QualityPolicy';
import { useLanguage } from '@/contexts/LanguageContext';

const Index = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-6">
        <QualityPolicy />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Left Column - Daily Tools, Project Tools, Project Management, Departments */}
          <div className="flex flex-col space-y-6">
            <DailyTools />
            <ProjectTools />
            <ProjectsList />
            <DepartmentsList />
          </div>

          {/* Middle Column - Announcements and Calendar */}
          <div className="flex flex-col space-y-6">
            <div className="flex-1">
              <Announcements />
            </div>
            <div className="flex-1">
              <EventCalendar />
            </div>
          </div>

          {/* Right Column - Calendar, WiseForm, Shared Documents, ISO 9001 */}
          <div className="flex flex-col space-y-6">
            <div>
              <TopCalendar />
            </div>
            <div>
              <WiseFormSummary />
            </div>
            <div>
              <SharedDocuments />
            </div>
            <div className="flex-1">
              <ISODocuments />
            </div>
          </div>
        </div>
      </main>
      
      <footer className="bg-wisesemi-dark text-white/80 p-5 text-center text-xs tracking-wide">
        <p>{t('footer.copyright')}</p>
      </footer>
    </div>
  );
};

export default Index;
