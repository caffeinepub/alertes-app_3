import { Button } from "@/components/ui/button";
import {
  ExternalLink,
  Info,
  MapPin,
  Moon,
  Settings,
  Sun,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useState } from "react";
import { toast } from "sonner";
import type { backendInterface } from "../backend.d";
import SettingsModal from "../components/SettingsModal";
import type { ContactConfig } from "../hooks/useContactConfig";
import type { GeolocationState } from "../hooks/useGeolocation";
import type { Theme } from "../hooks/useTheme";

interface HomeViewProps {
  geo: GeolocationState;
  config: ContactConfig;
  theme: Theme;
  actor: backendInterface | null;
  onToggleTheme: () => void;
  onNavigateAbout: () => void;
  onNavigateLanding: () => void;
  onSettingsSave: (name: string, phone: string, theme: string) => Promise<void>;
}

function formatDate(date: Date): string {
  return date.toLocaleString("fr-FR", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

function buildWhatsAppMessage(
  lat: number,
  lng: number,
  contactName: string,
): string {
  const now = new Date();
  const dateStr = formatDate(now);
  const mapsUrl = `https://maps.google.com/?q=${lat},${lng}`;

  const destinataire = contactName ? `\nDestinataire: ${contactName}` : "";
  return `🚨 ALERTE - Alertes.App\n📅 ${dateStr}\n\n💬 Ceci est un message d'alerte…\n\n📍 Coordonnées: ${lat.toFixed(6)}, ${lng.toFixed(6)}\n🗺️ Voir sur la carte: ${mapsUrl}\n⚠️ Envoyé depuis Alertes.App${destinataire}`;
}

function formatPhone(phone: string): string {
  // Strip spaces, dashes, parentheses but keep leading +
  return phone.replace(/[\s\-()]/g, "");
}

export default function HomeView({
  geo,
  config,
  theme,
  actor,
  onToggleTheme,
  onNavigateAbout,
  onNavigateLanding,
  onSettingsSave,
}: HomeViewProps) {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [isAlerting, setIsAlerting] = useState(false);
  const [lastAlertTime, setLastAlertTime] = useState<Date | null>(null);

  const handleAlert = useCallback(async () => {
    if (!geo.position) {
      toast.error("Position GPS non disponible. Veuillez patienter.");
      return;
    }

    if (!config.phone) {
      toast.error(
        "Aucun contact configuré. Veuillez configurer un contact d'urgence.",
      );
      setSettingsOpen(true);
      return;
    }

    const lat = geo.position.coords.latitude;
    const lng = geo.position.coords.longitude;

    setIsAlerting(true);

    try {
      // Log alert to backend
      if (actor) {
        await actor.logAlert(lat, lng).catch(() => {
          // Backend unavailable, continue anyway
        });
      }

      const message = buildWhatsAppMessage(lat, lng, config.name);
      const encodedMessage = encodeURIComponent(message);
      const phone = formatPhone(config.phone);
      const phoneDigits = phone.startsWith("+") ? phone.slice(1) : phone;
      const waUrl = `https://wa.me/${phoneDigits}?text=${encodedMessage}`;

      // Use location.href for reliable WhatsApp opening on mobile
      // window.open is blocked by browsers when called in async context
      window.location.href = waUrl;
      setLastAlertTime(new Date());
      toast.success("Alerte envoyée via WhatsApp !", {
        description: `Destinataire: ${config.name || phone}`,
      });
    } catch {
      toast.error("Erreur lors de l'envoi de l'alerte.");
    } finally {
      setIsAlerting(false);
    }
  }, [geo.position, config, actor]);

  const lat = geo.position?.coords.latitude;
  const lng = geo.position?.coords.longitude;
  const accuracy = geo.position?.coords.accuracy;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-4 sm:px-6 h-14 border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-40">
        {/* App name - clickable to landing */}
        <button
          type="button"
          data-ocid="home.landing.button"
          onClick={onNavigateLanding}
          className="brand-title text-xl sm:text-2xl hover:opacity-80 transition-opacity flex items-center gap-1 cursor-pointer bg-transparent border-0 p-0"
          aria-label="Voir la page de présentation"
          title="Voir la présentation de l'app"
        >
          Alertes.App
          <ExternalLink
            className="w-3 h-3 opacity-40 hover:opacity-80 mt-0.5"
            style={{
              WebkitTextFillColor: "unset",
              color: "oklch(var(--alert-red))",
            }}
          />
        </button>

        {/* Right actions */}
        <div className="flex items-center gap-1">
          <Button
            data-ocid="home.about.button"
            variant="ghost"
            size="sm"
            onClick={onNavigateAbout}
            className="text-sm font-medium hover:text-alert-red hover:bg-alert-red/10 transition-colors h-9 px-3"
          >
            <Info className="w-3.5 h-3.5 mr-1.5" />
            <span className="hidden sm:inline">À propos</span>
          </Button>

          <Button
            data-ocid="home.settings.open_modal_button"
            variant="ghost"
            size="icon"
            onClick={() => setSettingsOpen(true)}
            className="h-9 w-9 hover:text-alert-red hover:bg-alert-red/10 transition-colors"
            aria-label="Paramètres"
          >
            <Settings className="w-4 h-4" />
          </Button>

          <Button
            data-ocid="home.theme.toggle"
            variant="ghost"
            size="icon"
            onClick={onToggleTheme}
            className="h-9 w-9 hover:text-alert-red hover:bg-alert-red/10 transition-colors"
            aria-label={
              theme === "dark" ? "Passer en mode jour" : "Passer en mode nuit"
            }
          >
            <AnimatePresence mode="wait" initial={false}>
              {theme === "dark" ? (
                <motion.span
                  key="sun"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Sun className="w-4 h-4" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Moon className="w-4 h-4" />
                </motion.span>
              )}
            </AnimatePresence>
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-8 relative">
        {/* Background glow behind button */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div
            className="w-[400px] h-[400px] rounded-full opacity-10"
            style={{
              background:
                "radial-gradient(circle, oklch(var(--alert-red)) 0%, transparent 70%)",
            }}
          />
        </div>

        {/* GPS Status */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-10 text-center"
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full neon-border bg-card/80 backdrop-blur-sm"
            data-ocid="home.gps.panel"
          >
            <MapPin className="w-3.5 h-3.5 text-alert-red flex-shrink-0" />
            {geo.isLoading && !geo.position ? (
              <span className="coords-text text-xs text-muted-foreground flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full border border-muted-foreground border-t-transparent animate-spin" />
                Localisation en cours...
              </span>
            ) : geo.position ? (
              <span className="coords-text text-xs">
                <span className="status-dot inline-block w-1.5 h-1.5 rounded-full bg-green-500 mr-1.5" />
                <span className="text-muted-foreground">LAT </span>
                <span className="font-medium">{lat?.toFixed(5)}°</span>
                <span className="text-muted-foreground mx-1.5">LNG </span>
                <span className="font-medium">{lng?.toFixed(5)}°</span>
                {accuracy && (
                  <span className="text-muted-foreground ml-1.5">
                    ±{Math.round(accuracy)}m
                  </span>
                )}
              </span>
            ) : (
              <span className="coords-text text-xs text-muted-foreground">
                {geo.error || "Position indisponible"}
              </span>
            )}
          </div>

          {config.name && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-2 text-xs text-muted-foreground"
            >
              Contact d'urgence:{" "}
              <span className="font-semibold text-foreground">
                {config.name}
              </span>
            </motion.p>
          )}
        </motion.div>

        {/* Alert Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 120 }}
          className="relative"
        >
          <div className="alert-button-wrapper">
            <div className="alert-ring" />
            <div className="alert-ring-2" />
            <div className="alert-ring-3" />

            <button
              type="button"
              data-ocid="home.alert_button.primary_button"
              className="alert-button"
              onClick={handleAlert}
              disabled={isAlerting}
              aria-label="Envoyer une alerte d'urgence"
              style={
                isAlerting
                  ? {
                      background: "oklch(var(--alert-red-dim))",
                      boxShadow: "none",
                    }
                  : {}
              }
            >
              {isAlerting ? (
                <>
                  <span
                    className="w-8 h-8 rounded-full animate-spin"
                    style={{
                      border: "3px solid rgba(255,255,255,0.3)",
                      borderTopColor: "white",
                    }}
                  />
                  <span className="text-xs tracking-widest mt-1">ENVOI...</span>
                </>
              ) : (
                <>
                  <Zap className="w-8 h-8 mb-1 fill-white stroke-white" />
                  <span className="tracking-widest">ALERTE</span>
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Instructions */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-10 text-center"
        >
          <p className="text-sm text-muted-foreground max-w-xs">
            Appuyez sur le bouton rouge en cas d'urgence pour envoyer votre
            position via WhatsApp
          </p>

          {lastAlertTime && (
            <p className="mt-2 text-xs text-muted-foreground/60">
              Dernière alerte:{" "}
              {lastAlertTime.toLocaleTimeString("fr-FR", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
          )}
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="py-3 text-center border-t border-border/30">
        <p className="text-xs text-muted-foreground/50">
          © {new Date().getFullYear()}. Conçu avec ♥ via{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-alert-red transition-colors"
          >
            caffeine.ai
          </a>
        </p>
      </footer>

      {/* Settings Modal */}
      <SettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        config={config}
        theme={theme}
        onSave={onSettingsSave}
      />
    </div>
  );
}
