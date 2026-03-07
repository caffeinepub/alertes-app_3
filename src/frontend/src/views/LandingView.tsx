import { Button } from "@/components/ui/button";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle,
  Code2,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Shield,
  Smartphone,
  Wifi,
  XCircle,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

interface LandingViewProps {
  onEnterApp: () => void;
}

const PROS = [
  {
    icon: <Zap className="w-5 h-5" />,
    title: "Alerte en 1 clic",
    desc: "Un seul appui sur le bouton rouge envoie instantanément votre position GPS à votre contact d'urgence via WhatsApp.",
  },
  {
    icon: <MapPin className="w-5 h-5" />,
    title: "GPS haute précision",
    desc: "Coordonnées GPS en temps réel avec lien Google Maps direct dans chaque message d'alerte.",
  },
  {
    icon: <MessageCircle className="w-5 h-5" />,
    title: "Utilise WhatsApp",
    desc: "Pas de compte supplémentaire, pas d'abonnement. Fonctionne avec l'application WhatsApp déjà installée sur votre téléphone.",
  },
  {
    icon: <Shield className="w-5 h-5" />,
    title: "Données privées",
    desc: "Votre position n'est partagée qu'au moment de l'alerte. Aucune collecte de données en continu.",
  },
  {
    icon: <Smartphone className="w-5 h-5" />,
    title: "Intégrable partout",
    desc: "Widget embedable via iframe sur n'importe quel site web, application ou portail sécurité.",
  },
  {
    icon: <Wifi className="w-5 h-5" />,
    title: "Sans installation",
    desc: "Application web progressive : aucune installation requise, fonctionne directement dans le navigateur.",
  },
];

const CONS = [
  {
    icon: <AlertTriangle className="w-5 h-5" />,
    title: "Nécessite WhatsApp",
    desc: "Le contact d'urgence doit avoir WhatsApp installé et un compte actif pour recevoir les alertes.",
  },
  {
    icon: <MapPin className="w-5 h-5" />,
    title: "Géolocalisation obligatoire",
    desc: "L'application ne peut pas fonctionner sans accès à la position GPS. Si refusé, les alertes n'incluront pas de localisation.",
  },
  {
    icon: <Smartphone className="w-5 h-5" />,
    title: "Confirmation manuelle",
    desc: "WhatsApp s'ouvre avec le message pré-rempli, mais l'utilisateur doit appuyer sur 'Envoyer' dans WhatsApp pour finaliser l'alerte.",
  },
  {
    icon: <Wifi className="w-5 h-5" />,
    title: "Connexion internet requise",
    desc: "Une connexion internet est nécessaire pour envoyer les alertes via WhatsApp.",
  },
];

export default function LandingView({ onEnterApp }: LandingViewProps) {
  const [copied, setCopied] = useState(false);
  const appUrl = window.location.origin;
  const iframeCode = `<iframe\n  src="${appUrl}"\n  width="420"\n  height="700"\n  frameborder="0"\n  allow="geolocation"\n  title="Alertes.App - Widget Sécurité"\n  style="border-radius: 12px; box-shadow: 0 8px 32px rgba(0,0,0,0.2);"\n></iframe>`;

  const handleCopy = () => {
    navigator.clipboard.writeText(iframeCode).then(() => {
      setCopied(true);
      toast.success("Code copié dans le presse-papier !");
      setTimeout(() => setCopied(false), 2500);
    });
  };

  return (
    <div
      className="min-h-screen bg-background text-foreground grid-bg scanlines"
      style={{ fontFamily: "Sora, sans-serif" }}
    >
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur-sm border-b border-border/40 bg-background/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <span className="brand-title text-xl sm:text-2xl">Alertes.App</span>
          <Button
            data-ocid="landing.enter_app.primary_button"
            onClick={onEnterApp}
            size="sm"
            className="h-9 font-semibold text-sm"
            style={{
              background: "oklch(var(--alert-red))",
              color: "white",
              border: "1px solid oklch(var(--alert-red-glow) / 0.5)",
              boxShadow: "0 0 16px oklch(var(--alert-red) / 0.3)",
            }}
          >
            <Zap className="w-3.5 h-3.5 mr-1.5" />
            Accéder à l'app
          </Button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 pb-20">
        {/* Hero */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="pt-16 sm:pt-20 pb-16 text-center"
          data-ocid="landing.hero.section"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border/60 bg-card/50 text-xs text-muted-foreground mb-6 neon-border">
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: "oklch(var(--alert-red))" }}
            />
            Version bêta — Accès libre
          </div>

          <h1 className="text-4xl sm:text-6xl font-black mb-4 leading-tight">
            <span className="brand-title">Alertes.App</span>
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-xl mx-auto mb-3 leading-relaxed">
            Widget de sécurité personnelle : envoyez votre position GPS en temps
            réel à vos contacts d'urgence via WhatsApp en un seul clic.
          </p>
          <p className="text-sm text-muted-foreground/60 mb-10">
            Intégrable sur tout site web · Sans installation · 100% navigateur
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              data-ocid="landing.hero_cta.primary_button"
              onClick={onEnterApp}
              size="lg"
              className="h-14 px-8 text-lg font-bold tracking-wide w-full sm:w-auto"
              style={{
                background: "oklch(var(--alert-red))",
                color: "white",
                border: "1px solid oklch(var(--alert-red-glow) / 0.6)",
                boxShadow:
                  "0 0 30px oklch(var(--alert-red) / 0.4), 0 4px 16px rgba(0,0,0,0.2)",
              }}
            >
              <Zap className="w-5 h-5 mr-2 fill-white stroke-white" />
              Tester l'application bêta
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <a
              href="#iframe"
              data-ocid="landing.iframe_link.button"
              className="h-12 px-6 text-sm font-semibold rounded-md border border-border/60 hover:border-alert-red/50 hover:bg-alert-red/5 transition-all flex items-center gap-2 text-muted-foreground hover:text-foreground"
            >
              <Code2 className="w-4 h-4" />
              Intégrer sur mon site
            </a>
          </div>
        </motion.section>

        {/* Demo mockup */}
        <motion.section
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mb-20 flex justify-center"
        >
          <div
            className="relative w-full max-w-xs rounded-2xl neon-border bg-card overflow-hidden"
            style={{
              boxShadow:
                "0 0 60px oklch(var(--alert-red) / 0.15), 0 20px 60px rgba(0,0,0,0.3)",
            }}
          >
            {/* Mockup header */}
            <div className="h-10 bg-card/80 border-b border-border/50 flex items-center justify-between px-4">
              <span className="brand-title text-base">Alertes.App</span>
              <div className="flex gap-1.5">
                <div className="w-2 h-2 rounded-full bg-border" />
                <div className="w-2 h-2 rounded-full bg-border" />
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ background: "oklch(var(--alert-red))" }}
                />
              </div>
            </div>
            {/* Mockup GPS */}
            <div className="px-4 pt-5 pb-2 flex justify-center">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full neon-border bg-background/50">
                <MapPin className="w-3 h-3 text-alert-red" />
                <span className="coords-text text-xs">
                  <span className="text-muted-foreground">LAT </span>48.85832°
                  <span className="text-muted-foreground mx-1">LNG </span>
                  2.29451°
                </span>
              </div>
            </div>
            {/* Mockup button */}
            <div className="flex items-center justify-center py-10">
              <div className="relative flex items-center justify-center w-32 h-32">
                <div
                  className="absolute inset-0 rounded-full border-2 border-alert-red animate-ping opacity-30"
                  style={{ borderColor: "oklch(var(--alert-red))" }}
                />
                <div
                  className="w-24 h-24 rounded-full flex flex-col items-center justify-center font-black text-white text-base tracking-widest"
                  style={{
                    background: "oklch(var(--alert-red))",
                    boxShadow: "0 0 30px oklch(var(--alert-red) / 0.5)",
                  }}
                >
                  <Zap className="w-6 h-6 fill-white stroke-white mb-0.5" />
                  <span className="text-xs">ALERTE</span>
                </div>
              </div>
            </div>
            <div className="px-4 pb-5 text-center">
              <p className="text-xs text-muted-foreground">
                Appuyez pour envoyer votre position via WhatsApp
              </p>
            </div>
          </div>
        </motion.section>

        {/* Points positifs */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mb-16"
          data-ocid="landing.pros.section"
        >
          <div className="flex items-center gap-2 mb-6">
            <CheckCircle
              className="w-5 h-5 flex-shrink-0"
              style={{ color: "oklch(0.65 0.2 150)" }}
            />
            <h2 className="text-xl font-bold">Points positifs</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PROS.map((pro, i) => (
              <motion.div
                key={pro.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 + i * 0.07, duration: 0.4 }}
                className="p-4 rounded-lg bg-card neon-border flex gap-3"
                data-ocid={`landing.pros.item.${i + 1}`}
              >
                <div
                  className="mt-0.5 flex-shrink-0"
                  style={{ color: "oklch(0.65 0.2 150)" }}
                >
                  {pro.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-sm mb-1">{pro.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {pro.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Points négatifs */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="mb-16"
          data-ocid="landing.cons.section"
        >
          <div className="flex items-center gap-2 mb-6">
            <XCircle className="w-5 h-5 text-alert-red flex-shrink-0" />
            <h2 className="text-xl font-bold">Limites à connaître</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CONS.map((con, i) => (
              <motion.div
                key={con.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55 + i * 0.07, duration: 0.4 }}
                className="p-4 rounded-lg bg-card border border-border/50 flex gap-3"
                data-ocid={`landing.cons.item.${i + 1}`}
              >
                <div className="mt-0.5 text-alert-red flex-shrink-0">
                  {con.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-sm mb-1">{con.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {con.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Comment ça marche - 3 étapes */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.5 }}
          className="mb-16"
          data-ocid="landing.howto.section"
        >
          <h2 className="text-xl font-bold mb-6 text-center">
            En 3 étapes simples
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                step: "01",
                title: "Autoriser le GPS",
                desc: "Acceptez la géolocalisation dans votre navigateur pour que l'app puisse inclure votre position dans les alertes.",
              },
              {
                step: "02",
                title: "Configurer un contact",
                desc: "Entrez le nom et le numéro WhatsApp de la personne à prévenir en cas d'urgence.",
              },
              {
                step: "03",
                title: "Appuyer en urgence",
                desc: "En cas de danger, appuyez sur le bouton rouge. WhatsApp s'ouvre avec votre position GPS prête à envoyer.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="flex flex-col items-center text-center gap-3"
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center neon-border font-black coords-text text-base"
                  style={{ color: "oklch(var(--alert-red))" }}
                >
                  {item.step}
                </div>
                <h3 className="font-semibold text-sm">{item.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* CTA bêta */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.5 }}
          className="mb-16"
          data-ocid="landing.beta_cta.section"
        >
          <div
            className="rounded-2xl p-8 sm:p-12 text-center neon-border"
            style={{
              background:
                "radial-gradient(ellipse at center, oklch(var(--alert-red) / 0.08) 0%, transparent 70%), oklch(var(--card))",
            }}
          >
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-alert-red/40 text-xs mb-4"
              style={{ color: "oklch(var(--alert-red))" }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
              Version bêta publique
            </div>
            <h2 className="text-2xl sm:text-3xl font-black mb-3">
              Prêt à tester Alertes.App ?
            </h2>
            <p className="text-muted-foreground text-sm max-w-md mx-auto mb-8">
              L'application est en version bêta et accessible gratuitement.
              Testez-la sur votre mobile pour voir comment elle fonctionne dans
              une situation réelle.
            </p>
            <Button
              data-ocid="landing.beta_access.primary_button"
              onClick={onEnterApp}
              size="lg"
              className="h-14 px-10 text-lg font-bold tracking-wide"
              style={{
                background: "oklch(var(--alert-red))",
                color: "white",
                border: "1px solid oklch(var(--alert-red-glow) / 0.6)",
                boxShadow:
                  "0 0 30px oklch(var(--alert-red) / 0.4), 0 4px 16px rgba(0,0,0,0.2)",
              }}
            >
              <Zap className="w-5 h-5 mr-2 fill-white stroke-white" />
              Accéder à l'app bêta
            </Button>
            <p className="mt-4 text-xs text-muted-foreground/50">
              Aucune installation · Aucun compte requis · Fonctionne sur mobile
              et desktop
            </p>
          </div>
        </motion.section>

        {/* Section iframe */}
        <motion.section
          id="iframe"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.5 }}
          className="mb-16"
          data-ocid="landing.iframe.section"
        >
          <div className="flex items-center gap-2 mb-2">
            <Code2 className="w-5 h-5 text-alert-red flex-shrink-0" />
            <h2 className="text-xl font-bold">Intégrer sur votre site</h2>
          </div>
          <p className="text-sm text-muted-foreground mb-6">
            Copiez ce code HTML dans votre page web pour intégrer le widget
            Alertes.App. L'attribut{" "}
            <code className="coords-text text-xs bg-card px-1.5 py-0.5 rounded border border-border/60">
              allow="geolocation"
            </code>{" "}
            est requis pour que la géolocalisation fonctionne dans l'iframe.
          </p>

          <div className="rounded-xl overflow-hidden neon-border">
            {/* Code header */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-card border-b border-border/50">
              <div className="flex items-center gap-2">
                <Code2 className="w-3.5 h-3.5 text-alert-red" />
                <span className="coords-text text-xs text-muted-foreground">
                  HTML — intégration iframe
                </span>
              </div>
              <Button
                data-ocid="landing.copy_iframe.button"
                variant="ghost"
                size="sm"
                onClick={handleCopy}
                className="h-7 px-3 text-xs hover:text-alert-red hover:bg-alert-red/10"
              >
                {copied ? (
                  <>
                    <CheckCircle className="w-3 h-3 mr-1.5" />
                    Copié !
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3 mr-1.5" />
                    Copier
                  </>
                )}
              </Button>
            </div>
            {/* Code block */}
            <pre
              className="p-4 text-xs leading-relaxed overflow-x-auto bg-background/60"
              style={{ fontFamily: "Geist Mono, monospace" }}
            >
              <code className="text-foreground/80">{iframeCode}</code>
            </pre>
          </div>

          {/* Warning about geolocation */}
          <div className="mt-4 flex items-start gap-3 p-4 rounded-lg bg-alert-red/5 border border-alert-red/20">
            <AlertTriangle className="w-4 h-4 text-alert-red flex-shrink-0 mt-0.5" />
            <div className="text-xs text-muted-foreground leading-relaxed">
              <strong className="text-foreground">Important :</strong>{" "}
              L'attribut{" "}
              <code className="coords-text bg-card px-1 py-0.5 rounded">
                allow="geolocation"
              </code>{" "}
              est obligatoire pour permettre l'accès GPS depuis l'iframe. Sans
              cet attribut, la géolocalisation sera bloquée et le widget ne
              fonctionnera pas. Votre site hôte doit également être servi en
              HTTPS.
            </div>
          </div>

          {/* Preview link */}
          <div className="mt-4 text-center">
            <a
              href={appUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="landing.app_link.button"
              className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-alert-red transition-colors"
            >
              <ExternalLink className="w-3 h-3" />
              Voir l'app en plein écran : {appUrl}
            </a>
          </div>
        </motion.section>
      </main>

      {/* Footer */}
      <footer className="py-6 text-center border-t border-border/30">
        <p className="text-xs text-muted-foreground/50">
          © {new Date().getFullYear()} Alertes.App. Conçu avec ♥ via{" "}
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
