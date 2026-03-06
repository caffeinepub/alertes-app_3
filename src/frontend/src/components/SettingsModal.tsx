import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Phone, Save, User, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { type FormEvent, useEffect, useState } from "react";
import { toast } from "sonner";
import type { ContactConfig } from "../hooks/useContactConfig";
import type { Theme } from "../hooks/useTheme";

interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
  config: ContactConfig;
  theme: Theme;
  onSave: (name: string, phone: string, theme: string) => Promise<void>;
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 8;
}

export default function SettingsModal({
  open,
  onClose,
  config,
  theme,
  onSave,
}: SettingsModalProps) {
  const [name, setName] = useState(config.name);
  const [phone, setPhone] = useState(config.phone);
  const [isSaving, setIsSaving] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});

  // Sync with config changes
  useEffect(() => {
    if (open) {
      setName(config.name);
      setPhone(config.phone);
      setErrors({});
    }
  }, [open, config]);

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

    setIsSaving(true);
    try {
      await onSave(name.trim(), phone.trim(), theme);
      toast.success("Paramètres enregistrés !");
      onClose();
    } catch {
      toast.error("Erreur lors de la sauvegarde.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent
        data-ocid="settings.modal"
        className="sm:max-w-md p-0 overflow-hidden neon-border bg-card border-0"
        style={{
          boxShadow:
            "0 0 40px oklch(var(--alert-red) / 0.2), 0 25px 50px rgba(0,0,0,0.5)",
        }}
      >
        {/* Custom header with red accent top border */}
        <div
          className="h-1 w-full"
          style={{ background: "oklch(var(--alert-red))" }}
        />

        <div className="px-6 pt-4 pb-6">
          <DialogHeader className="mb-5">
            <DialogTitle className="text-base font-bold flex items-center gap-2">
              <span className="text-alert-red">⚙</span>
              Paramètres
            </DialogTitle>
          </DialogHeader>

          <AnimatePresence>
            <motion.form
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              onSubmit={handleSubmit}
              noValidate
              className="space-y-4"
            >
              {/* Name */}
              <div className="space-y-1.5">
                <Label
                  htmlFor="settings-name"
                  className="text-sm font-medium flex items-center gap-1.5"
                >
                  <User className="w-3 h-3 text-alert-red" />
                  Nom du contact
                </Label>
                <Input
                  id="settings-name"
                  data-ocid="settings.name.input"
                  type="text"
                  placeholder="Ex: Maman, Agent de sécurité"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name)
                      setErrors((prev) => ({ ...prev, name: "" }));
                  }}
                  className="h-10 bg-background border-border focus:border-alert-red focus-visible:ring-alert-red/30"
                  aria-invalid={!!errors.name}
                />
                {errors.name && (
                  <p
                    className="text-xs text-destructive"
                    data-ocid="settings.name.error_state"
                  >
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Phone */}
              <div className="space-y-1.5">
                <Label
                  htmlFor="settings-phone"
                  className="text-sm font-medium flex items-center gap-1.5"
                >
                  <Phone className="w-3 h-3 text-alert-red" />
                  Numéro WhatsApp
                </Label>
                <Input
                  id="settings-phone"
                  data-ocid="settings.phone.input"
                  type="tel"
                  placeholder="+33 6 12 34 56 78"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone)
                      setErrors((prev) => ({ ...prev, phone: "" }));
                  }}
                  className="h-10 bg-background border-border focus:border-alert-red focus-visible:ring-alert-red/30"
                  aria-invalid={!!errors.phone}
                />
                {errors.phone && (
                  <p
                    className="text-xs text-destructive"
                    data-ocid="settings.phone.error_state"
                  >
                    {errors.phone}
                  </p>
                )}
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-2">
                <Button
                  data-ocid="settings.cancel.cancel_button"
                  type="button"
                  variant="outline"
                  onClick={onClose}
                  className="flex-1 h-10 border-border hover:bg-muted hover:text-foreground"
                >
                  <X className="w-3.5 h-3.5 mr-1.5" />
                  Annuler
                </Button>

                <Button
                  data-ocid="settings.save.submit_button"
                  type="submit"
                  disabled={isSaving}
                  className="flex-1 h-10 font-semibold"
                  style={{
                    background: "oklch(var(--alert-red))",
                    color: "white",
                    border: "1px solid oklch(var(--alert-red-glow) / 0.5)",
                    boxShadow: "0 0 12px oklch(var(--alert-red) / 0.25)",
                  }}
                >
                  {isSaving ? (
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <Save className="w-3.5 h-3.5 mr-1.5" />
                      Enregistrer
                    </>
                  )}
                </Button>
              </div>
            </motion.form>
          </AnimatePresence>
        </div>
      </DialogContent>
    </Dialog>
  );
}
