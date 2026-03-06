import { useCallback, useEffect, useRef, useState } from "react";

export type GeoPermissionState = "prompt" | "granted" | "denied" | "unknown";

export interface GeolocationState {
  position: GeolocationPosition | null;
  error: string | null;
  permissionState: GeoPermissionState;
  isLoading: boolean;
  requestPermission: () => void;
}

export function useGeolocation(): GeolocationState {
  const [position, setPosition] = useState<GeolocationPosition | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [permissionState, setPermissionState] =
    useState<GeoPermissionState>("unknown");
  const [isLoading, setIsLoading] = useState(false);
  const watchIdRef = useRef<number | null>(null);

  const startWatching = useCallback(() => {
    if (!navigator.geolocation) return;

    setIsLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setPosition(pos);
        setIsLoading(false);
        setPermissionState("granted");
      },
      (err) => {
        setIsLoading(false);
        if (err.code === err.PERMISSION_DENIED) {
          setPermissionState("denied");
          setError(
            "Veuillez autoriser la géolocalisation dans les paramètres de votre navigateur.",
          );
        } else {
          setError("Impossible d'obtenir la localisation.");
        }
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 },
    );

    const id = navigator.geolocation.watchPosition(
      (pos) => {
        setPosition(pos);
        setIsLoading(false);
        setPermissionState("granted");
        setError(null);
      },
      (err) => {
        if (err.code === err.PERMISSION_DENIED) {
          setPermissionState("denied");
          setError(
            "Veuillez autoriser la géolocalisation dans les paramètres de votre navigateur.",
          );
        }
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 5000 },
    );

    watchIdRef.current = id;
  }, []);

  // Check permission status on mount
  useEffect(() => {
    if (!navigator.geolocation) {
      setPermissionState("denied");
      setError("La géolocalisation n'est pas supportée par votre navigateur.");
      return;
    }

    if (navigator.permissions) {
      navigator.permissions
        .query({ name: "geolocation" })
        .then((result) => {
          const state = result.state as GeoPermissionState;
          setPermissionState(state);

          if (state === "granted") {
            startWatching();
          }

          result.onchange = () => {
            const newState = result.state as GeoPermissionState;
            setPermissionState(newState);
            if (newState === "granted") {
              startWatching();
            } else if (newState === "denied") {
              setError(
                "Veuillez autoriser la géolocalisation dans les paramètres de votre navigateur.",
              );
            }
          };
        })
        .catch(() => {
          setPermissionState("prompt");
        });
    } else {
      setPermissionState("prompt");
    }

    return () => {
      if (watchIdRef.current !== null) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }
    };
  }, [startWatching]);

  const requestPermission = useCallback(() => {
    setIsLoading(true);
    startWatching();
  }, [startWatching]);

  return { position, error, permissionState, isLoading, requestPermission };
}
