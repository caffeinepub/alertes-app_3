import { Toaster } from "@/components/ui/sonner";
import { useEffect, useState } from "react";
import { useActor } from "./hooks/useActor";
import { useContactConfig } from "./hooks/useContactConfig";
import { useGeolocation } from "./hooks/useGeolocation";
import { useTheme } from "./hooks/useTheme";
import AboutView from "./views/AboutView";
import GeoPermissionView from "./views/GeoPermissionView";
import HomeView from "./views/HomeView";
import LandingView from "./views/LandingView";
import SetupView from "./views/SetupView";

type AppView = "landing" | "geo_permission" | "setup" | "home" | "about";

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const geo = useGeolocation();
  const { actor } = useActor();
  const { config, saveConfig, loadFromBackend } = useContactConfig(actor);
  const [view, setView] = useState<AppView>("landing");

  // Initialize theme on document
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  // Load config from backend when actor is ready
  useEffect(() => {
    if (actor) {
      loadFromBackend();
    }
  }, [actor, loadFromBackend]);

  // Determine view based on permission and setup state (only when inside the app)
  useEffect(() => {
    if (view === "landing") return;
    // navigateAfterPermission handles the transition from geo_permission to setup
    // and resets stored data -- let it do its job without interference
    if (view === "geo_permission") return;

    const setupDone = localStorage.getItem("alertes_setup_done") === "true";

    if (geo.permissionState === "granted") {
      const hasContact = !!(config.name && config.phone);
      if (hasContact || setupDone) {
        if (view === "setup") {
          // Only auto-advance to home if setup is not in progress
          // (i.e. config was already saved before entering this view)
        }
      }
    }
  }, [geo.permissionState, config, view]);

  const handleSetupComplete = async (name: string, phone: string) => {
    await saveConfig(name, phone, theme);
    localStorage.setItem("alertes_setup_done", "true");
    setView("home");
  };

  const handleSettingsSave = async (
    name: string,
    phone: string,
    currentTheme: string,
  ) => {
    await saveConfig(name, phone, currentTheme);
  };

  const navigateAfterPermission = () => {
    // Reset stored contact data so the user must re-enter emergency contact info
    localStorage.removeItem("alertes_setup_done");
    localStorage.removeItem("alertes_contact_name");
    localStorage.removeItem("alertes_contact_phone");
    setView("setup");
  };

  // When entering the app from the landing, decide where to start
  const handleEnterApp = () => {
    if (geo.permissionState === "granted") {
      const setupDone = localStorage.getItem("alertes_setup_done") === "true";
      const hasContact = !!(config.name && config.phone);
      if (hasContact || setupDone) {
        setView("home");
      } else {
        setView("setup");
      }
    } else {
      setView("geo_permission");
    }
  };

  return (
    <div
      className="min-h-screen bg-background text-foreground"
      style={{ fontFamily: "Sora, sans-serif" }}
    >
      {view === "landing" && <LandingView onEnterApp={handleEnterApp} />}

      {view === "geo_permission" && (
        <div className="grid-bg scanlines min-h-screen">
          <GeoPermissionView
            geo={geo}
            onPermissionGranted={navigateAfterPermission}
          />
        </div>
      )}

      {view === "setup" && (
        <div className="grid-bg scanlines min-h-screen">
          <SetupView onComplete={handleSetupComplete} geo={geo} />
        </div>
      )}

      {view === "home" && (
        <div className="grid-bg scanlines min-h-screen">
          <HomeView
            geo={geo}
            config={config}
            theme={theme}
            actor={actor}
            onToggleTheme={toggleTheme}
            onNavigateAbout={() => setView("about")}
            onNavigateLanding={() => setView("landing")}
            onSettingsSave={handleSettingsSave}
          />
        </div>
      )}

      {view === "about" && (
        <div className="grid-bg scanlines min-h-screen">
          <AboutView onBack={() => setView("home")} actor={actor} />
        </div>
      )}

      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: "oklch(var(--card))",
            color: "oklch(var(--foreground))",
            border: "1px solid oklch(var(--alert-red) / 0.4)",
          },
        }}
      />
    </div>
  );
}
