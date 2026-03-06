import { Button } from "@/components/ui/button";
import { AlertTriangle, Lock, MapPin } from "lucide-react";
import { motion } from "motion/react";
import type { GeolocationState } from "../hooks/useGeolocation";

interface GeoPermissionViewProps {
  geo: GeolocationState;
  onPermissionGranted: () => void;
}

export default function GeoPermissionView({
  geo,
  onPermissionGranted,
}: GeoPermissionViewProps) {
  const handleRequest = () => {
    geo.requestPermission();
    // After requesting, the geo hook will update permissionState
    // The parent App will handle navigation based on state change
    // But we also listen here for immediate feedback
    setTimeout(() => {
      if (geo.permissionState === "granted") {
        onPermissionGranted();
      }
    }, 500);
  };

  // Watch for permission change
  if (geo.permissionState === "granted") {
    onPermissionGranted();
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className="w-[600px] h-[600px] rounded-full opacity-5"
          style={{
            background:
              "radial-gradient(circle, oklch(var(--alert-red)) 0%, transparent 70%)",
          }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center text-center max-w-sm w-full"
      >
        {/* App Title */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="brand-title text-4xl sm:text-5xl mb-2"
        >
          Alertes.App
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-muted-foreground text-sm mb-10 tracking-widest uppercase"
        >
          Sécurité Personnelle
        </motion.p>

        {/* Lock / Location Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="relative mb-8"
        >
          <div
            className="w-24 h-24 rounded-full flex items-center justify-center neon-border"
            style={{
              background:
                "radial-gradient(circle, oklch(var(--alert-red) / 0.15) 0%, transparent 70%)",
            }}
          >
            {geo.permissionState === "denied" ? (
              <Lock className="w-10 h-10 text-alert-red" />
            ) : (
              <MapPin className="w-10 h-10 text-alert-red" />
            )}
          </div>
        </motion.div>

        {/* Content Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="w-full rounded-lg p-6 mb-8 neon-border bg-card"
        >
          {geo.permissionState === "denied" ? (
            <>
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle className="w-4 h-4 text-alert-red flex-shrink-0" />
                <h2 className="font-semibold text-sm text-alert-red">
                  Géolocalisation désactivée
                </h2>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {geo.error ||
                  "Veuillez autoriser la géolocalisation dans les paramètres de votre navigateur."}
              </p>
            </>
          ) : (
            <>
              <h2 className="font-semibold text-base mb-3">
                Pourquoi la géolocalisation ?
              </h2>
              <ul className="text-sm text-muted-foreground space-y-2 text-left">
                <li className="flex items-start gap-2">
                  <span className="text-alert-red mt-0.5">▸</span>
                  <span>
                    Transmettre votre position exacte lors d'une alerte
                    d'urgence
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-alert-red mt-0.5">▸</span>
                  <span>
                    Inclure un lien Google Maps dans le message WhatsApp
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-alert-red mt-0.5">▸</span>
                  <span>
                    Permettre à vos contacts d'urgence de vous localiser
                    rapidement
                  </span>
                </li>
              </ul>
            </>
          )}
        </motion.div>

        {/* Action Button */}
        {geo.permissionState !== "denied" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="w-full"
          >
            <Button
              data-ocid="geo_permission.primary_button"
              onClick={handleRequest}
              disabled={geo.isLoading}
              className="w-full h-12 text-base font-semibold tracking-wide"
              style={{
                background: "oklch(var(--alert-red))",
                color: "white",
                border: "1px solid oklch(var(--alert-red-glow) / 0.6)",
                boxShadow: "0 0 20px oklch(var(--alert-red) / 0.3)",
              }}
            >
              {geo.isLoading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Localisation en cours...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  Autoriser la géolocalisation
                </span>
              )}
            </Button>
          </motion.div>
        )}

        {geo.permissionState === "denied" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="w-full p-4 rounded-lg bg-destructive/10 border border-destructive/30 text-sm text-center text-muted-foreground"
            data-ocid="geo_permission.error_state"
          >
            Ouvrez les paramètres de votre navigateur pour autoriser la
            géolocalisation, puis rechargez la page.
          </motion.div>
        )}

        <p className="mt-8 text-xs text-muted-foreground opacity-60">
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
      </motion.div>
    </div>
  );
}
