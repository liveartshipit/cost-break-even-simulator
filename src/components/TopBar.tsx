import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useAppStore } from "@/stores/appStore";
import { MoonIcon, SunIcon, MenuIcon } from "lucide-react";
import { useEffect } from "react";

export function TopBar() {
  const { darkMode, toggleDarkMode, sidebarCollapsed, setSidebarCollapsed } = useAppStore();

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <header className="sticky top-0 z-30 bg-card border-b border-border">
      <div className="flex items-center justify-between px-6 py-4 min-h-[80px]">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          >
            <MenuIcon className="w-6 h-6" strokeWidth={2} />
          </Button>
          <h2 className="font-heading font-semibold text-xl text-foreground">
            Cost & Break-even Analysis
          </h2>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <SunIcon className="w-5 h-5 text-foreground" strokeWidth={2} />
            <Switch
              checked={darkMode}
              onCheckedChange={toggleDarkMode}
            />
            <MoonIcon className="w-5 h-5 text-foreground" strokeWidth={2} />
          </div>
        </div>
      </div>
    </header>
  );
}
