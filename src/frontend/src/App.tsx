import { Toaster } from "@/components/ui/sonner";
import { useEffect, useState } from "react";
import { useActor } from "./hooks/useActor";
import { useContactConfig } from "./hooks/useContactConfig";
import { useGeolocation } from "./hooks/useGeolocation";
import { useTheme } from "./hooks/useTheme";
import AboutView from "./views/AboutView";
import GeoPermissionView from "./views/GeoPermissionView";
import HomeView from "./views/HomeView";
import SetupView from "./views/SetupView";

type AppView = "geo_permission" | "setup" | "home" | "about";

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const geo = useGeolocation();
  const { actor } = useActor();
  const { config, saveConfig, loadFromBackend } = useContactConfig(actor);
  const [view, setView] = useState<AppView>("geo_permission");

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

  // Determine view based on permission and setup state
  useEffect(() => {
    const setupDone = localStorage.getItem("alertes_setup_done") === "true";

    if (geo.permissionState === "granted") {
      const hasContact = !!(config.name && config.phone);
      if (hasContact || setupDone) {
        if (view === "geo_permission" || view === "setup") {
          setView("home");
        }
      } else {
        if (view === "geo_permission") {
          setView("setup");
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
    const setupDone = localStorage.getItem("alertes_setup_done") === "true";
    const hasContact = !!(config.name && config.phone);
    if (hasContact || setupDone) {
      setView("home");
    } else {
      setView("setup");
    }
  };

  return (
    <div
      className="min-h-screen bg-background text-foreground grid-bg scanlines"
      style={{ fontFamily: "Sora, sans-serif" }}
    >
      {view === "geo_permission" && (
        <GeoPermissionView
          geo={geo}
          onPermissionGranted={navigateAfterPermission}
        />
      )}

      {view === "setup" && (
        <SetupView onComplete={handleSetupComplete} geo={geo} />
      )}

      {view === "home" && (
        <HomeView
          geo={geo}
          config={config}
          theme={theme}
          actor={actor}
          onToggleTheme={toggleTheme}
          onNavigateAbout={() => setView("about")}
          onSettingsSave={handleSettingsSave}
        />
      )}

      {view === "about" && (
        <AboutView onBack={() => setView("home")} actor={actor} />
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
