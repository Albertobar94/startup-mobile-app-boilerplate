import { useEffect, useState } from "react";

interface NetworkState {
  isConnected: boolean;
}

// Lightweight network hook using the web-compatible online/offline events.
// For advanced usage (connection type, reachability), install @react-native-community/netinfo.
export function useNetwork(): NetworkState {
  const [isConnected, setIsConnected] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined" || !window.addEventListener) {
      return;
    }

    const handleOnline = (): void => setIsConnected(true);
    const handleOffline = (): void => setIsConnected(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return { isConnected };
}
