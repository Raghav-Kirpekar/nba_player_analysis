import React, { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import OmniSearch from './components/OmniSearch';
import PlayerHero from './components/PlayerHero';
import SmartStatCard from './components/SmartStatCard';
import ShotChart from './components/ShotChart';
import DataDensityTable from './components/DataDensityTable';
import Breadcrumbs from './components/Breadcrumbs';
import ComparisonOverlay from './components/ComparisonOverlay';
import PossessionPlayer from './components/PossessionPlayer';

const queryClient = new QueryClient();

function App() {
  const [currentView, setCurrentView] = useState('home'); // home, player, team
  const [selectedData, setSelectedData] = useState(null);
  const [isComparisonOpen, setIsComparisonOpen] = useState(false);
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  const handleSearchSelect = (item) => {
    setSelectedData(item);
    setCurrentView(item.type);
  };

  const handleBreadcrumbClick = (view) => {
    setCurrentView(view);
    if (view === 'home') setSelectedData(null);
  };

  const renderContent = () => {
    switch (currentView) {
      case 'home':
        return (
          <div className="flex flex-col items-center justify-center min-h-[80vh] space-y-8 px-4">
            <div className="text-center space-y-4 max-w-2xl">
              <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-text-primary">
                STATS <span className="text-nba-red">REDEFINED</span>
              </h1>
              <p className="text-text-secondary text-lg font-medium">
                Professional grade analytics for the modern game.
              </p>
            </div>
            <div className="w-full max-w-xl">
              <OmniSearch onSelect={handleSearchSelect} />
            </div>
            <div className="flex flex-wrap justify-center gap-3 mt-8">
              {['LeBron James', 'Stephen Curry', 'Jayson Tatum'].map(name => (
                <button
                  key={name}
                  onClick={() => handleSearchSelect({ type: 'player', name, subtext: 'NBA Star' })}
                  className="px-4 py-2 bg-bg-surface hover:bg-bg-surface-hover border border-slate-700 rounded-full text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
                >
                  {name}
                </button>
              ))}
            </div>
          </div>
        );

      case 'team':
        return (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
            <div className="bg-bg-surface border border-slate-800 rounded-xl p-8 flex items-center gap-6">
              <div className="w-24 h-24 bg-nba-navy rounded-full flex items-center justify-center text-3xl font-bold text-white border-4 border-white">
                {selectedData?.name?.substring(0, 3).toUpperCase() || 'TEA'}
              </div>
              <div>
                <h1 className="text-4xl font-bold text-text-primary">{selectedData?.name || 'Team Name'}</h1>
                <p className="text-text-secondary text-lg">{selectedData?.subtext || 'Conference'}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <SmartStatCard label="Win %" value="65.4%" percentile={80} trend={4.2} />
              <SmartStatCard label="Offensive Rtg" value="118.2" percentile={92} trend={1.5} />
              <SmartStatCard label="Defensive Rtg" value="110.5" percentile={60} trend={-0.8} />
            </div>

            <div className="bg-bg-surface border border-slate-800 rounded-xl p-6">
              <h2 className="text-xl font-bold mb-4 text-text-primary">Roster Performance</h2>
              <DataDensityTable />
            </div>
          </div>
        );

      case 'player':
      default:
        return (
          <>
            <PlayerHero player={selectedData} />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-8">

              {/* KPI Grid */}
              <section>
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-text-primary">
                  Key Performance Indicators
                  <span className="text-xs font-normal text-text-muted bg-slate-800 px-2 py-0.5 rounded-full">Last 10 Games</span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <SmartStatCard label="True Shooting %" value="62.4%" percentile={94} trend={2.1} />
                  <SmartStatCard label="Usage Rate" value="31.2%" percentile={88} trend={-0.5} />
                  <SmartStatCard label="Assist %" value="24.8%" percentile={76} trend={1.2} />
                  <SmartStatCard label="Rebound %" value="12.5%" percentile={65} trend={0.0} />
                </div>
              </section>

              {/* Main Content Grid: Shot Chart & Game Log */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Left Column: Shot Chart */}
                <div className="lg:col-span-1 space-y-6">
                  <section>
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-xl font-bold text-text-primary">Shot Profile</h2>
                      <button className="text-sm text-brand-primary hover:text-brand-accent font-medium">View Zones</button>
                    </div>
                    <ShotChart />
                  </section>
                </div>

                {/* Right Column: Game Log Table */}
                <div className="lg:col-span-2 space-y-6">
                  <section>
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-xl font-bold text-text-primary">Recent Games</h2>
                      <button className="text-sm text-brand-primary hover:text-brand-accent font-medium">Full Log</button>
                    </div>
                    <DataDensityTable />
                  </section>
                </div>

              </div>
            </div>
          </>
        );
    }
  };

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-bg-base text-text-primary font-sans selection:bg-brand-primary/30">

        {/* Header / Navigation */}
        <header className="sticky top-0 z-40 w-full border-b border-slate-800 bg-bg-base/80 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
            <div className="flex items-center gap-8">
              <button onClick={() => handleBreadcrumbClick('home')} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                <div className="w-8 h-8 bg-nba-blue rounded-lg flex items-center justify-center font-bold text-white">
                  NBA
                </div>
                <span className="font-bold text-lg tracking-tight hidden sm:block">ScoutPro</span>
              </button>
              <div className="hidden md:block">
                <Breadcrumbs items={[
                  { label: 'League', href: '#' },
                  { label: currentView === 'home' ? 'Home' : currentView === 'team' ? 'Teams' : 'Players', href: '#' },
                  ...(selectedData ? [{ label: selectedData.name, href: '#' }] : [])
                ]} />
              </div>
            </div>
            <div className="flex-1 max-w-md flex justify-end">
              {currentView !== 'home' && <OmniSearch onSelect={handleSearchSelect} />}
            </div>
          </div>
        </header>

        <main className="pb-20">
          {renderContent()}
        </main>

        {/* Modals */}
        <ComparisonOverlay
          isOpen={isComparisonOpen}
          onClose={() => setIsComparisonOpen(false)}
        />

        <PossessionPlayer
          isOpen={isVideoOpen}
          onClose={() => setIsVideoOpen(false)}
          playId="mock-play-123"
        />

        {/* Floating Action Button for Demo */}
        {currentView === 'player' && (
          <div className="fixed bottom-6 right-6 flex flex-col gap-2">
            <button
              onClick={() => setIsComparisonOpen(true)}
              className="bg-slate-800 hover:bg-slate-700 text-white p-3 rounded-full shadow-lg border border-slate-600 transition-all"
              title="Open Comparison Demo"
            >
              Compare
            </button>
            <button
              onClick={() => setIsVideoOpen(true)}
              className="bg-brand-primary hover:bg-blue-600 text-white p-3 rounded-full shadow-lg shadow-blue-900/20 transition-all"
              title="Open Video Demo"
            >
              Video
            </button>
          </div>
        )}

      </div>
    </QueryClientProvider>
  );
}

export default App;
