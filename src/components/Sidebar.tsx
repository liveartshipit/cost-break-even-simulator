import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useAppStore } from "@/stores/appStore";
import { LayoutDashboardIcon, DollarSignIcon, TrendingUpIcon, DownloadIcon, BookOpenIcon, SettingsIcon, UserIcon, LogOutIcon, MenuIcon, XIcon } from "lucide-react";

export function Sidebar() {
  const { sidebarCollapsed, setSidebarCollapsed, currentView, setCurrentView } = useAppStore();

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboardIcon },
    { id: 'cost-inputs', label: 'Cost Inputs', icon: DollarSignIcon },
    { id: 'chart', label: 'Break-even Chart', icon: TrendingUpIcon },
    { id: 'exports', label: 'Exports', icon: DownloadIcon },
    { id: 'learning', label: 'Learning Hub', icon: BookOpenIcon },
  ] as const;

  const utilityItems = [
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
    { id: 'profile', label: 'Profile', icon: UserIcon },
    { id: 'logout', label: 'Logout', icon: LogOutIcon },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {!sidebarCollapsed && (
        <div 
          className="fixed inset-0 bg-foreground/20 z-40 lg:hidden"
          onClick={() => setSidebarCollapsed(true)}
        />
      )}
      
      {/* Sidebar */}
      <aside 
        className={`
          fixed top-0 left-0 h-full bg-primary text-primary-foreground z-50
          transition-all duration-200 ease-in-out
          ${sidebarCollapsed ? '-translate-x-full lg:translate-x-0 lg:w-20' : 'translate-x-0 w-64'}
        `}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 min-h-[80px]">
            {!sidebarCollapsed && (
              <div className="flex items-center gap-3">
                <TrendingUpIcon className="w-8 h-8" strokeWidth={2} />
                <h1 className="font-heading font-semibold text-lg text-primary-foreground">
                  Break-even Simulator
                </h1>
              </div>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
            >
              {sidebarCollapsed ? <MenuIcon className="w-6 h-6" strokeWidth={2} /> : <XIcon className="w-6 h-6" strokeWidth={2} />}
            </Button>
          </div>

          <Separator className="bg-primary-foreground/20" />

          {/* Main Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              
              return (
                <Button
                  key={item.id}
                  variant="ghost"
                  className={`
                    w-full justify-start gap-3 font-normal
                    ${sidebarCollapsed ? 'px-3' : 'px-4'}
                    ${isActive 
                      ? 'bg-secondary text-secondary-foreground hover:bg-secondary/90 hover:text-secondary-foreground' 
                      : 'bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground'
                    }
                  `}
                  onClick={() => {
                    setCurrentView(item.id);
                    if (window.innerWidth < 1024) {
                      setSidebarCollapsed(true);
                    }
                  }}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" strokeWidth={2} />
                  {!sidebarCollapsed && <span className="text-primary-foreground">{item.label}</span>}
                </Button>
              );
            })}
          </nav>

          <Separator className="bg-primary-foreground/20" />

          {/* Utility Navigation */}
          <div className="p-4 space-y-2">
            {utilityItems.map((item) => {
              const Icon = item.icon;
              
              return (
                <Button
                  key={item.id}
                  variant="ghost"
                  className={`
                    w-full justify-start gap-3 font-normal
                    ${sidebarCollapsed ? 'px-3' : 'px-4'}
                    bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground
                  `}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" strokeWidth={2} />
                  {!sidebarCollapsed && <span className="text-primary-foreground">{item.label}</span>}
                </Button>
              );
            })}
          </div>
        </div>
      </aside>
    </>
  );
}
