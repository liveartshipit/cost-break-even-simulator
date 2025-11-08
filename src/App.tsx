import { useEffect } from 'react';
import { useAppStore } from './stores/appStore';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { Dashboard } from './components/Dashboard';
import { CostInputs } from './components/CostInputs';
import { BreakEvenChart } from './components/BreakEvenChart';
import { Exports } from './components/Exports';
import { LearningHub } from './components/LearningHub';

function App() {
  const { currentView, sidebarCollapsed } = useAppStore();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView]);

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'cost-inputs':
        return <CostInputs />;
      case 'chart':
        return <BreakEvenChart />;
      case 'exports':
        return <Exports />;
      case 'learning':
        return <LearningHub />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      
      <div 
        className={`
          transition-all duration-200 ease-in-out
          ${sidebarCollapsed ? 'lg:ml-20' : 'lg:ml-64'}
        `}
      >
        <TopBar />
        
        <main className="p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            {renderView()}
          </div>
        </main>

        <footer className="border-t border-border mt-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-sm text-muted-foreground">
                Cost & Break-even Simulator v1.0
              </p>
              <p className="text-sm text-muted-foreground">
                Built with React, Recharts, and ShadCN UI
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
