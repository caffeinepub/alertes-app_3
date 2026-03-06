import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  ArrowLeft,
  Lock,
  MapPin,
  MessageCircle,
  Settings,
  Shield,
  Smartphone,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import type { backendInterface } from "../backend.d";

interface AboutViewProps {
  onBack: () => void;
  actor: backendInterface | null;
}

const STATIC_ABOUT = `Alertes.App est une application de sécurité personnelle conçue pour vous permettre d'envoyer rapidement des alertes d'urgence à vos contacts de confiance via WhatsApp, incluant votre position GPS en temps réel.`;

const HOW_IT_WORKS = [
  {
    icon: <Lock className="w-5 h-5 text-alert-red" />,
    title: "Géolocalisation sécurisée",
    desc: "L'application utilise le GPS de votre appareil pour obtenir votre position précise. Votre localisation n'est partagée qu'au moment où vous envoyez une alerte.",
  },
  {
    icon: <MessageCircle className="w-5 h-5 text-alert-red" />,
    title: "Alerte WhatsApp instantanée",
    desc: "En appuyant sur le bouton rouge, un message WhatsApp pré-rempli est généré avec vos coordonnées GPS et un lien Google Maps, prêt à être envoyé.",
  },
  {
    icon: <MapPin className="w-5 h-5 text-alert-red" />,
    title: "Position en temps réel",
    desc: "Votre position GPS est mise à jour en continu et affichée dans l'interface. Chaque alerte contient vos coordonnées actuelles.",
  },
];

const GUIDE_STEPS = [
  {
    step: "01",
    title: "Autoriser la géolocalisation",
    desc: "Acceptez la demande d'accès à votre position. Sans cette autorisation, l'application ne peut pas fonctionner.",
  },
  {
    step: "02",
    title: "Configurer votre contact",
    desc: "Entrez le nom et le numéro WhatsApp de votre contact d'urgence (membre de la famille, agent de sécurité, etc.).",
  },
  {
    step: "03",
    title: "Prêt à alerter",
    desc: "L'interface principale affiche votre position GPS en temps réel. En cas d'urgence, appuyez sur le grand bouton rouge.",
  },
  {
    step: "04",
    title: "Envoi automatique",
    desc: "WhatsApp s'ouvre avec le message d'alerte pré-rempli incluant votre position. Confirmez l'envoi en appuyant sur envoyer.",
  },
];

export default function AboutView({ onBack, actor }: AboutViewProps) {
  const [backendContent, setBackendContent] = useState<string | null>(null);

  useEffect(() => {
    if (!actor) return;
    actor
      .getAboutContent()
      .then((content) => {
        if (content && content.trim().length > 0) {
          setBackendContent(content);
        }
      })
      .catch(() => {
        // Use static content
      });
  }, [actor]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="flex items-center gap-3 px-4 sm:px-6 h-14 border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-40">
        <Button
          data-ocid="about.back.button"
          variant="ghost"
          size="icon"
          onClick={onBack}
          className="h-9 w-9 hover:text-alert-red hover:bg-alert-red/10 transition-colors flex-shrink-0"
          aria-label="Retour"
        >
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div>
          <span className="brand-title text-xl">Alertes.App</span>
          <span className="text-muted-foreground text-sm ml-2">— À propos</span>
        </div>
      </header>

      {/* Content */}
      <ScrollArea className="flex-1">
        <main className="max-w-2xl mx-auto px-4 sm:px-6 py-8 space-y-12">
          {/* Hero section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <div
              className="inline-flex items-center justify-center w-16 h-16 rounded-full neon-border mb-4"
              style={{
                background:
                  "radial-gradient(circle, oklch(var(--alert-red) / 0.2) 0%, transparent 70%)",
              }}
            >
              <Shield className="w-7 h-7 text-alert-red" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold mb-3">
              À propos de <span className="brand-title">Alertes.App</span>
            </h1>
            <p className="text-muted-foreground leading-relaxed">
              {backendContent || STATIC_ABOUT}
            </p>
          </motion.section>

          {/* How it works */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.5 }}
          >
            <h2 className="text-lg font-bold mb-5 flex items-center gap-2">
              <Zap className="w-4 h-4 text-alert-red" />
              Comment ça marche
            </h2>
            <div className="space-y-4">
              {HOW_IT_WORKS.map((item) => (
                <div
                  key={item.title}
                  className="flex gap-4 p-4 rounded-lg neon-border bg-card"
                >
                  <div className="flex-shrink-0 mt-0.5">{item.icon}</div>
                  <div>
                    <h3 className="font-semibold text-sm mb-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Guide */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.5 }}
          >
            <h2 className="text-lg font-bold mb-5 flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-alert-red" />
              Guide d'utilisation
            </h2>
            <div className="space-y-4">
              {GUIDE_STEPS.map((step) => (
                <div key={step.step} className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full neon-border flex items-center justify-center">
                    <span className="coords-text text-xs font-bold text-alert-red">
                      {step.step}
                    </span>
                  </div>
                  <div className="pt-1.5">
                    <h3 className="font-semibold text-sm mb-1">{step.title}</h3>
                    <p className="text-sm text-muted-foreground">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Technical info */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.5 }}
            className="p-5 rounded-lg neon-border bg-card"
          >
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Settings className="w-4 h-4 text-alert-red" />
              Informations techniques
            </h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-alert-red mt-0.5">▸</span>
                <span>
                  Géolocalisation via l'API Web Geolocation (GPS haute
                  précision)
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-alert-red mt-0.5">▸</span>
                <span>
                  Messages WhatsApp via le schéma URL{" "}
                  <code className="coords-text text-xs bg-muted/50 px-1 rounded">
                    wa.me
                  </code>
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-alert-red mt-0.5">▸</span>
                <span>
                  Données stockées localement dans le navigateur (localStorage)
                  et sur Internet Computer (blockchain)
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-alert-red mt-0.5">▸</span>
                <span>
                  Compatible avec tous les appareils modernes — mobile, tablette
                  et desktop
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-alert-red mt-0.5">▸</span>
                <span>
                  Intégrable dans des sites tiers via iframe pour une
                  utilisation en widget
                </span>
              </li>
            </ul>
          </motion.section>
        </main>
      </ScrollArea>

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
    </div>
  );
}
