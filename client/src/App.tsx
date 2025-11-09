import { useState, useEffect } from 'react';
import { Switch, Route, Link, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Settings, Download, Activity, History as HistoryIcon, Menu, X } from "lucide-react";
import Dashboard from "@/pages/Dashboard";
import History from "@/pages/History";
import SetupScreen from "@/components/SetupScreen";
import SettingsModal from "@/components/SettingsModal";
import { getApiBaseUrl, setApiBaseUrl, setUseMockData, isUseMockData } from "@/lib/api";
import { setupPWA, installPWA, registerServiceWorker } from "@/lib/pwa";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/history" component={History} />
      <Route component={() => <div className="text-center py-12">Page not found</div>} />
    </Switch>
  );
}

function App() {
  const [apiConfigured, setApiConfigured] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [canInstall, setCanInstall] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const baseUrl = getApiBaseUrl();
    const useMock = isUseMockData();
    setApiConfigured(!!baseUrl || useMock);
    
    setupPWA(setCanInstall);
    registerServiceWorker();
  }, []);

  const handleSaveApiUrl = (url: string) => {
    setApiBaseUrl(url);
    setApiConfigured(true);
    queryClient.invalidateQueries();
  };

  const handleUseMock = () => {
    setUseMockData(true);
    setApiConfigured(true);
    queryClient.invalidateQueries();
  };

  const handleInstall = async () => {
    const installed = await installPWA();
    if (installed) {
      setCanInstall(false);
    }
  };

  if (!apiConfigured) {
    return (
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <SetupScreen onSave={handleSaveApiUrl} onUseMock={handleUseMock} />
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-background">
          <header className="border-b sticky top-0 bg-background z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between h-16">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                      <Activity className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <h1 className="text-xl font-bold">HealthGuard</h1>
                  </div>
                  
                  {isUseMockData() && (
                    <Badge variant="secondary" className="hidden sm:flex" data-testid="badge-demo-mode">
                      Demo Mode
                    </Badge>
                  )}
                  
                  <nav className="hidden md:flex items-center gap-1">
                    <Link href="/">
                      <Button
                        variant={location === '/' ? 'secondary' : 'ghost'}
                        size="sm"
                        className="gap-2"
                        data-testid="link-dashboard"
                      >
                        <Activity className="w-4 h-4" />
                        Dashboard
                      </Button>
                    </Link>
                    <Link href="/history">
                      <Button
                        variant={location === '/history' ? 'secondary' : 'ghost'}
                        size="sm"
                        className="gap-2"
                        data-testid="link-history"
                      >
                        <HistoryIcon className="w-4 h-4" />
                        History
                      </Button>
                    </Link>
                  </nav>
                </div>

                <div className="flex items-center gap-2">
                  {canInstall && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleInstall}
                      className="gap-2 hidden sm:flex"
                      data-testid="button-install"
                    >
                      <Download className="w-4 h-4" />
                      <span className="hidden lg:inline">Install App</span>
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setSettingsOpen(true)}
                    data-testid="button-settings"
                    className="hidden md:flex"
                  >
                    <Settings className="w-5 h-5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    data-testid="button-mobile-menu"
                    className="md:hidden"
                  >
                    {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                  </Button>
                </div>
              </div>

              {mobileMenuOpen && (
                <div className="md:hidden border-t py-2 space-y-1" data-testid="mobile-menu">
                  <Link href="/">
                    <Button
                      variant={location === '/' ? 'secondary' : 'ghost'}
                      size="sm"
                      className="w-full justify-start gap-2"
                      onClick={() => setMobileMenuOpen(false)}
                      data-testid="link-mobile-dashboard"
                    >
                      <Activity className="w-4 h-4" />
                      Dashboard
                    </Button>
                  </Link>
                  <Link href="/history">
                    <Button
                      variant={location === '/history' ? 'secondary' : 'ghost'}
                      size="sm"
                      className="w-full justify-start gap-2"
                      onClick={() => setMobileMenuOpen(false)}
                      data-testid="link-mobile-history"
                    >
                      <HistoryIcon className="w-4 h-4" />
                      History
                    </Button>
                  </Link>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full justify-start gap-2"
                    onClick={() => {
                      setSettingsOpen(true);
                      setMobileMenuOpen(false);
                    }}
                    data-testid="button-mobile-settings"
                  >
                    <Settings className="w-4 h-4" />
                    Settings
                  </Button>
                  {canInstall && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full justify-start gap-2"
                      onClick={() => {
                        handleInstall();
                        setMobileMenuOpen(false);
                      }}
                      data-testid="button-mobile-install"
                    >
                      <Download className="w-4 h-4" />
                      Install App
                    </Button>
                  )}
                </div>
              )}
            </div>
          </header>

          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
            <Router />
          </main>

          <SettingsModal
            open={settingsOpen}
            onClose={() => setSettingsOpen(false)}
            currentUrl={getApiBaseUrl()}
            onSave={handleSaveApiUrl}
          />
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
