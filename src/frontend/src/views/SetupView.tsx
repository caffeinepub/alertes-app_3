import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowRight, Phone, Shield, User } from "lucide-react";
import { motion } from "motion/react";
import { type FormEvent, useState } from "react";
import { toast } from "sonner";
import type { GeolocationState } from "../hooks/useGeolocation";

interface SetupViewProps {
  onComplete: (name: string, phone: string) => Promise<void>;
  geo: GeolocationState;
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 8;
}

export default function SetupView({ onComplete, geo }: SetupViewProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});

  const validate = () => {
    const newErrors: { name?: string; phone?: string } = {};
    if (!name.trim()) {
      newErrors.name = "Le nom du contact est requis.";
    }
    if (!phone.trim()) {
      newErrors.phone = "Le numéro WhatsApp est requis.";
    } else if (!isValidPhone(phone)) {
      newErrors.phone = "Le numéro doit contenir au moins 8 chiffres.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await onComplete(name.trim(), phone.trim());
      toast.success("Contact d'urgence configuré !");
    } catch {
      toast.error("Erreur lors de la sauvegarde. Veuillez réessayer.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className="w-[500px] h-[500px] rounded-full opacity-5"
          style={{
            background:
              "radial-gradient(circle, oklch(var(--alert-red)) 0%, transparent 70%)",
          }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-sm"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center justify-center w-16 h-16 rounded-full neon-border mb-4"
            style={{
              background:
                "radial-gradient(circle, oklch(var(--alert-red) / 0.2) 0%, transparent 70%)",
            }}
          >
            <Shield className="w-7 h-7 text-alert-red" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="brand-title text-3xl sm:text-4xl mb-1"
          >
            Alertes.App
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-base font-semibold mb-1"
          >
            Configuration du contact d'urgence
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-sm text-muted-foreground"
          >
            Configurez votre contact d'urgence pour activer les alertes
            WhatsApp.
          </motion.p>
        </div>

        {/* GPS Status */}
        {geo.position && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mb-4 px-3 py-2 rounded neon-border bg-card flex items-center gap-2"
          >
            <span className="status-dot w-2 h-2 rounded-full bg-green-500 flex-shrink-0" />
            <span className="coords-text text-xs text-muted-foreground">
              GPS actif — {geo.position.coords.latitude.toFixed(5)}°,{" "}
              {geo.position.coords.longitude.toFixed(5)}°
            </span>
          </motion.div>
        )}

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          onSubmit={handleSubmit}
          className="bg-card rounded-lg p-6 neon-border space-y-5"
          noValidate
        >
          {/* Contact Name */}
          <div className="space-y-2">
            <Label
              htmlFor="contact-name"
              className="text-sm font-medium flex items-center gap-2"
            >
              <User className="w-3.5 h-3.5 text-alert-red" />
              Nom du contact
            </Label>
            <Input
              id="contact-name"
              data-ocid="setup.input"
              type="text"
              placeholder="Ex: Maman, Agent de sécurité"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: "" }));
              }}
              className="h-11 bg-background border-border focus:border-alert-red focus-visible:ring-alert-red/30"
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "name-error" : undefined}
            />
            {errors.name && (
              <p
                id="name-error"
                className="text-xs text-destructive flex items-center gap-1"
                data-ocid="setup.name.error_state"
              >
                <AlertIcon />
                {errors.name}
              </p>
            )}
          </div>

          {/* WhatsApp Phone */}
          <div className="space-y-2">
            <Label
              htmlFor="contact-phone"
              className="text-sm font-medium flex items-center gap-2"
            >
              <Phone className="w-3.5 h-3.5 text-alert-red" />
              Numéro WhatsApp
            </Label>
            <Input
              id="contact-phone"
              data-ocid="setup.phone_input.input"
              type="tel"
              placeholder="+33 6 12 34 56 78"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (errors.phone) setErrors((prev) => ({ ...prev, phone: "" }));
              }}
              className="h-11 bg-background border-border focus:border-alert-red focus-visible:ring-alert-red/30"
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? "phone-error" : undefined}
            />
            {errors.phone && (
              <p
                id="phone-error"
                className="text-xs text-destructive flex items-center gap-1"
                data-ocid="setup.phone.error_state"
              >
                <AlertIcon />
                {errors.phone}
              </p>
            )}
            <p className="text-xs text-muted-foreground">
              Format international recommandé (ex: +33612345678)
            </p>
          </div>

          <Button
            data-ocid="setup.submit_button"
            type="submit"
            disabled={isSubmitting}
            className="w-full h-12 text-base font-semibold tracking-wide"
            style={{
              background: "oklch(var(--alert-red))",
              color: "white",
              border: "1px solid oklch(var(--alert-red-glow) / 0.6)",
              boxShadow: "0 0 20px oklch(var(--alert-red) / 0.25)",
            }}
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Enregistrement...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                Enregistrer et continuer
                <ArrowRight className="w-4 h-4" />
              </span>
            )}
          </Button>
        </motion.form>
      </motion.div>
    </div>
  );
}

function AlertIcon() {
  return (
    <svg
      className="w-3 h-3 flex-shrink-0"
      fill="currentColor"
      viewBox="0 0 20 20"
      aria-label="Erreur"
      role="img"
    >
      <title>Erreur</title>
      <path
        fillRule="evenodd"
        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
        clipRule="evenodd"
      />
    </svg>
  );
}
