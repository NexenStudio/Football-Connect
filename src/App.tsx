import { useState } from 'react';
import SplashScreen from './components/SplashScreen';
import OnboardingScreen from './components/OnboardingScreen';
import LoginSignup from './components/LoginSignup';
import HomeScreen from './components/HomeScreen';
import MatchmakingScreen from './components/MatchmakingScreen';
import TeamsScreen from './components/TeamsScreen';
import TournamentsScreen from './components/TournamentsScreen';
import UserProfile from './components/UserProfile';
import TeamRegistration from './components/TeamRegistration';
import MatchRequestConfirmation from './components/MatchRequestConfirmation';
import MatchResultSubmission from './components/MatchResultSubmission';
import LeaderboardScreen from './components/LeaderboardScreen';
import TeamProfile from './components/TeamProfile';
import PlayerRegistration from './components/PlayerRegistration';
import PlayerProfile from './components/PlayerProfile';
import PlayerMarketplace from './components/PlayerMarketplace';
import TeamInvitationSystem from './components/TeamInvitationSystem';
import PlayerNotifications from './components/PlayerNotifications';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('splash');
  const [activeTab, setActiveTab] = useState('home');

  // Show splash for 2 seconds
  useState(() => {
    if (currentScreen === 'splash') {
      setTimeout(() => setCurrentScreen('onboarding'), 2000);
    }
  });

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return <SplashScreen />;
      case 'onboarding':
        return <OnboardingScreen onComplete={() => setCurrentScreen('login')} />;
      case 'login':
        return <LoginSignup onLogin={() => setCurrentScreen('main')} />;
      case 'teamRegistration':
        return <TeamRegistration onBack={() => setCurrentScreen('main')} />;
      case 'matchRequest':
        return <MatchRequestConfirmation onBack={() => setCurrentScreen('main')} />;
      case 'matchResult':
        return <MatchResultSubmission onBack={() => setCurrentScreen('main')} />;
      case 'leaderboard':
        return <LeaderboardScreen onBack={() => setCurrentScreen('main')} />;
      case 'teamProfile':
        return <TeamProfile onBack={() => setCurrentScreen('main')} />;
      case 'playerRegistration':
        return <PlayerRegistration onBack={() => setCurrentScreen('main')} onRegister={() => setCurrentScreen('playerProfile')} />;
      case 'playerProfile':
        return <PlayerProfile onBack={() => setCurrentScreen('main')} onEdit={() => setCurrentScreen('playerRegistration')} onDelete={() => setCurrentScreen('main')} />;
      case 'playerMarketplace':
        return <PlayerMarketplace onBack={() => setCurrentScreen('main')} onViewPlayer={(id) => setCurrentScreen('playerProfile')} onSendRequest={(id) => alert('Request sent to player!')} />;
      case 'teamInvitations':
        return <TeamInvitationSystem onBack={() => setCurrentScreen('main')} onInvitePlayer={(id, type) => alert(`${type === 'team' ? 'Team invitation' : 'Match hire'} sent!`)} />;
      case 'playerNotifications':
        return <PlayerNotifications onBack={() => setCurrentScreen('main')} onAccept={(id) => alert('Request accepted!')} onReject={(id) => alert('Request rejected!')} />;
      case 'main':
        return renderMainApp();
      default:
        return <SplashScreen />;
    }
  };

  const renderMainApp = () => {
    let content;
    switch (activeTab) {
      case 'home':
        content = <HomeScreen 
          onCreateTeam={() => setCurrentScreen('teamRegistration')}
          onCreateMatch={() => setActiveTab('matchmaking')}
          onUpdateResult={() => setCurrentScreen('matchResult')}
          onViewLeaderboard={() => setCurrentScreen('leaderboard')}
          onViewTeamProfile={() => setCurrentScreen('teamProfile')}
        />;
        break;
      case 'matchmaking':
        content = <MatchmakingScreen onRequestMatch={() => setCurrentScreen('matchRequest')} />;
        break;
      case 'teams':
        content = <TeamsScreen 
          onViewTeam={() => setCurrentScreen('teamProfile')}
          onInvitePlayers={() => setCurrentScreen('teamInvitations')}
        />;
        break;
      case 'tournaments':
        content = <TournamentsScreen />;
        break;
      case 'profile':
        content = <UserProfile 
          onLogout={() => setCurrentScreen('login')} 
          onPlayerRegister={() => setCurrentScreen('playerRegistration')}
          onPlayerMarketplace={() => setCurrentScreen('playerMarketplace')}
          onPlayerNotifications={() => setCurrentScreen('playerNotifications')}
        />;
        break;
      default:
        content = <HomeScreen />;
    }

    return (
      <div className="min-h-screen bg-black pb-20">
        {content}
        <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {renderScreen()}
    </div>
  );
}

function BottomNav({ activeTab, onTabChange }: { activeTab: string; onTabChange: (tab: string) => void }) {
  const tabs = [
    { id: 'home', label: 'Home', icon: '⚽' },
    { id: 'matchmaking', label: 'Match', icon: '🎯' },
    { id: 'teams', label: 'Teams', icon: '👥' },
    { id: 'tournaments', label: 'Cups', icon: '🏆' },
    { id: 'profile', label: 'Profile', icon: '👤' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-zinc-900 border-t border-zinc-800 px-4 py-3">
      <div className="max-w-md mx-auto flex justify-around items-center">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex flex-col items-center gap-1 px-3 py-1 rounded-lg transition-all ${
              activeTab === tab.id
                ? 'text-[#00FF57]'
                : 'text-zinc-500'
            }`}
          >
            <span className="text-xl">{tab.icon}</span>
            <span className="text-xs">{tab.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}