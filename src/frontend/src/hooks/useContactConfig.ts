import { useCallback, useState } from "react";
import type { backendInterface } from "../backend.d";

export interface ContactConfig {
  name: string;
  phone: string;
}

function loadFromStorage(): ContactConfig {
  try {
    return {
      name: localStorage.getItem("alertes_contact_name") || "",
      phone: localStorage.getItem("alertes_contact_phone") || "",
    };
  } catch {
    return { name: "", phone: "" };
  }
}

function saveToStorage(config: ContactConfig) {
  try {
    localStorage.setItem("alertes_contact_name", config.name);
    localStorage.setItem("alertes_contact_phone", config.phone);
  } catch {
    // ignore
  }
}

export function useContactConfig(actor: backendInterface | null) {
  const [config, setConfig] = useState<ContactConfig>(loadFromStorage);
  const [isSaving, setIsSaving] = useState(false);

  const saveConfig = useCallback(
    async (name: string, phone: string, theme = "dark") => {
      setIsSaving(true);
      const newConfig = { name, phone };
      saveToStorage(newConfig);
      setConfig(newConfig);

      if (actor) {
        try {
          await actor.saveUserConfig(name, phone, theme);
        } catch {
          // Backend unavailable, localStorage already saved
        }
      }
      setIsSaving(false);
    },
    [actor],
  );

  const loadFromBackend = useCallback(async () => {
    if (!actor) return null;
    try {
      const backendConfig = await actor.getUserConfig();
      if (backendConfig.contactName && backendConfig.contactPhone) {
        const newConfig = {
          name: backendConfig.contactName,
          phone: backendConfig.contactPhone,
        };
        saveToStorage(newConfig);
        setConfig(newConfig);
        return backendConfig.theme || "dark";
      }
    } catch {
      // Use localStorage fallback
    }
    return null;
  }, [actor]);

  return { config, saveConfig, loadFromBackend, isSaving };
}
