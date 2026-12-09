import React, { useEffect, useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { AdminModal } from './components/AdminModal';
import { ContactPage } from './components/ContactPage';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { PortfolioPage } from './components/PortfolioPage';
import { ServicePage } from './components/ServicePage';
import { DesignInquiry, PageId, PortfolioProject } from './types';
import {
  loadInquiries,
  loadProjects,
  resetProjects,
  saveInquiries,
  saveProjects,
} from './utils/storage';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [projects, setProjects] = useState<PortfolioProject[]>(() => loadProjects());
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [inquiries, setInquiries] = useState<DesignInquiry[]>(() => loadInquiries());
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [preselectedMessage, setPreselectedMessage] = useState<string | undefined>(undefined);

  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [isAdminUnlocked, setIsAdminUnlocked] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [activePage, selectedProject]);

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    if (page !== 'portfolio') {
      setSelectedProject(null);
    }
  };

  const handleSelectProject = (project: PortfolioProject | null) => {
    setSelectedProject(project);
    if (project) {
      setActivePage('portfolio');
    }
  };

  const handleSaveProjects = (updated: PortfolioProject[]) => {
    setProjects(updated);
    saveProjects(updated);
    if (selectedProject) {
      const refreshed = updated.find((p) => p.id === selectedProject.id) || null;
      setSelectedProject(refreshed);
    }
  };

  const handleResetProjects = () => {
    const defaults = resetProjects();
    setProjects(defaults);
    if (selectedProject) {
      setSelectedProject(defaults.find((p) => p.id === selectedProject.id) || null);
    }
  };

  const handleSubmitInquiry = (inquiry: DesignInquiry) => {
    const updated = [inquiry, ...inquiries];
    setInquiries(updated);
    saveInquiries(updated);
  };

  const handleUpdateInquiries = (updated: DesignInquiry[]) => {
    setInquiries(updated);
    saveInquiries(updated);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#171513]">
      <Header
        activePage={activePage}
        onNavigate={handleNavigate}
        onOpenAdmin={() => setIsAdminModalOpen(true)}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            projects={projects}
            onNavigate={handleNavigate}
            onSelectProject={handleSelectProject}
          />
        )}

        {activePage === 'about' && <AboutPage onNavigate={handleNavigate} />}

        {activePage === 'portfolio' && (
          <PortfolioPage
            projects={projects}
            selectedProject={selectedProject}
            onSelectProject={handleSelectProject}
            onInquireWithProject={(title) => {
              setPreselectedService('Brand Identity (브랜드 아이덴티티)');
              setPreselectedMessage(
                `포트폴리오의 '${title}' 프로젝트 스타일과 완성도를 참고하여 브랜드 디자인 상담을 문의합니다.`
              );
              handleNavigate('contact');
            }}
            onOpenAdmin={() => setIsAdminModalOpen(true)}
            isAdminUnlocked={isAdminUnlocked}
          />
        )}

        {activePage === 'service' && (
          <ServicePage
            onSelectServiceForInquiry={(serviceLabel) => {
              setPreselectedService(serviceLabel);
              setPreselectedMessage(undefined);
              handleNavigate('contact');
            }}
          />
        )}

        {activePage === 'contact' && (
          <ContactPage
            preselectedService={preselectedService}
            preselectedMessage={preselectedMessage}
            onSubmitInquiry={handleSubmitInquiry}
          />
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenAdmin={() => setIsAdminModalOpen(true)}
        isAdminUnlocked={isAdminUnlocked}
      />

      <AdminModal
        isOpen={isAdminModalOpen}
        isUnlocked={isAdminUnlocked}
        onUnlock={() => setIsAdminUnlocked(true)}
        onLock={() => setIsAdminUnlocked(false)}
        onClose={() => setIsAdminModalOpen(false)}
        projects={projects}
        onSaveProjects={handleSaveProjects}
        onResetProjects={handleResetProjects}
        inquiries={inquiries}
        onUpdateInquiries={handleUpdateInquiries}
      />
    </div>
  );
}
