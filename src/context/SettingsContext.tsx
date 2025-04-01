
import { createContext, useState, useContext, useEffect, ReactNode } from "react";
import { AppSettings, SkillLevel } from "@/types/golf";

const defaultSettings: AppSettings = {
  skillLevel: SkillLevel.Intermediate,
  customClubDistances: {},
  username: "Golfer",
  useMiles: true,
};

interface SettingsContextType {
  settings: AppSettings;
  updateSettings: (newSettings: Partial<AppSettings>) => void;
  updateClubDistance: (clubId: string, distance: number) => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<AppSettings>(() => {
    // Load settings from localStorage if available
    const savedSettings = localStorage.getItem("golfAppSettings");
    return savedSettings ? JSON.parse(savedSettings) : defaultSettings;
  });

  // Save settings to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("golfAppSettings", JSON.stringify(settings));
  }, [settings]);

  const updateSettings = (newSettings: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  };

  const updateClubDistance = (clubId: string, distance: number) => {
    setSettings((prev) => ({
      ...prev,
      customClubDistances: {
        ...prev.customClubDistances,
        [clubId]: distance,
      },
    }));
  };

  return (
    <SettingsContext.Provider value={{ settings, updateSettings, updateClubDistance }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error("useSettings must be used within a SettingsProvider");
  }
  return context;
}
