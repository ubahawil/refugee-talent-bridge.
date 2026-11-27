import { useCallback, useEffect, useState } from 'react';
import { Layout } from './components/Layout';
import { ToastContainer } from './components/Toast';
import { useBridgeData } from './hooks/useBridgeData';
import { AboutImpactPage } from './pages/AboutImpactPage';
import { AdminPage } from './pages/AdminPage';
import { DashboardPage } from './pages/DashboardPage';
import { HomePage } from './pages/HomePage';
import { LegalPage } from './pages/LegalPage';
import { MentorshipPage } from './pages/MentorshipPage';
import { NetworkPage } from './pages/NetworkPage';
import { OpportunitiesPage } from './pages/OpportunitiesPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ProfilePage } from './pages/ProfilePage';
import { PageRoute } from './types';

const ROUTE_TO_PATH: Record<PageRoute, string> = {
  home: '/',
  profile: '/profile',
  mentors: '/mentors',
  opportunities: '/opportunities',
  network: '/network',
  portfolio: '/portfolio',
  dashboard: '/dashboard',
  admin: '/admin',
  about: '/about',
  privacy: '/privacy',
  terms: '/terms',
  contact: '/contact',
};

function pathToRoute(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const entry = (Object.entries(ROUTE_TO_PATH) as Array<[PageRoute, string]>).find(
    ([, path]) => path === clean,
  );
  return entry ? entry[0] : 'home';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => pathToRoute(window.location.pathname));
  const {
    state,
    toasts,
    notify,
    dismissToast,
    updateTalentProfile,
    savePortfolioProject,
    deletePortfolioProject,
    submitMentorshipRequest,
    withdrawMentorshipRequest,
    toggleSaveOpportunity,
    submitDemoApplication,
    toggleJoinCommunity,
    toggleRegisterEvent,
    upsertOpportunity,
    deleteOpportunity,
    upsertMentor,
    deleteMentor,
    updateMentorshipRequestStatus,
    resetAllDemoData,
  } = useBridgeData();

  useEffect(() => {
    const onPopState = () => {
      setRoute(pathToRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleNavigate = useCallback((nextRoute: PageRoute, sectionId?: string) => {
    setRoute(nextRoute);
    const targetPath = ROUTE_TO_PATH[nextRoute] ?? '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    if (sectionId) {
      window.requestAnimationFrame(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <Layout currentRoute={route} onNavigate={handleNavigate}>
      {route === 'home' && (
        <HomePage
          state={state}
          onNavigate={handleNavigate}
          onToggleSaveOpportunity={toggleSaveOpportunity}
        />
      )}

      {route === 'profile' && (
        <ProfilePage
          talent={state.activeTalent}
          onSaveProfile={updateTalentProfile}
          onNavigate={handleNavigate}
        />
      )}

      {route === 'mentors' && (
        <MentorshipPage
          talent={state.activeTalent}
          mentors={state.mentors}
          requests={state.mentorshipRequests}
          onSubmitRequest={submitMentorshipRequest}
          onNavigate={handleNavigate}
        />
      )}

      {route === 'opportunities' && (
        <OpportunitiesPage
          talent={state.activeTalent}
          opportunities={state.opportunities}
          savedOpportunityIds={state.savedOpportunityIds}
          applications={state.applications}
          onToggleSave={toggleSaveOpportunity}
          onSubmitApplication={submitDemoApplication}
        />
      )}

      {route === 'network' && (
        <NetworkPage
          peers={state.peerTalents}
          mentors={state.mentors}
          joinedCommunityIds={state.joinedCommunityIds}
          registeredEventIds={state.registeredEventIds}
          onToggleCommunity={toggleJoinCommunity}
          onToggleEvent={toggleRegisterEvent}
          onNavigate={handleNavigate}
        />
      )}

      {route === 'portfolio' && (
        <PortfolioPage
          talent={state.activeTalent}
          onSaveProject={savePortfolioProject}
          onDeleteProject={deletePortfolioProject}
          onUpdateProfile={updateTalentProfile}
          onNavigate={handleNavigate}
        />
      )}

      {route === 'dashboard' && (
        <DashboardPage
          state={state}
          onNavigate={handleNavigate}
          onToggleSaveOpportunity={toggleSaveOpportunity}
          onWithdrawRequest={withdrawMentorshipRequest}
        />
      )}

      {route === 'admin' && (
        <AdminPage
          state={state}
          onUpsertOpportunity={upsertOpportunity}
          onDeleteOpportunity={deleteOpportunity}
          onUpsertMentor={upsertMentor}
          onDeleteMentor={deleteMentor}
          onUpdateRequestStatus={updateMentorshipRequestStatus}
          onResetDemoData={resetAllDemoData}
        />
      )}

      {route === 'about' && (
        <AboutImpactPage state={state} onNavigate={handleNavigate} />
      )}

      {(route === 'privacy' || route === 'terms' || route === 'contact') && (
        <LegalPage
          activeSection={route}
          onNavigate={handleNavigate}
          onNotify={notify}
        />
      )}

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </Layout>
  );
}
