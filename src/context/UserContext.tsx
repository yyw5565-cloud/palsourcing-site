"use client";

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react";
import type { UserProfile, IndustryOption } from "@/lib/types";
import { INDUSTRIES } from "@/lib/types";

interface UserContextValue {
  user: UserProfile | null;
  isLoggedIn: boolean;
  industryLabel: string;
  industryIcon: string;
  register: (profile: UserProfile) => void;
  logout: () => void;
  /** Get the industry config for the current user */
  currentIndustry?: IndustryOption;
}

const UserContext = createContext<UserContextValue>({
  user: null,
  isLoggedIn: false,
  industryLabel: "全部行业",
  industryIcon: "🌐",
  register: () => {},
  logout: () => {},
});

const STORAGE_KEY = "palsourcing_user";

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setUser(JSON.parse(raw));
    } catch {
      /* ignore */
    }
    setHydrated(true);
  }, []);

  const register = useCallback((profile: UserProfile) => {
    setUser(profile);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch {
      /* ignore */
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  }, []);

  const industryDef = user ? INDUSTRIES.find((i) => i.id === user.industry) : undefined;

  const value: UserContextValue = {
    user,
    isLoggedIn: !!user,
    industryLabel: industryDef?.label ?? "全部行业",
    industryIcon: industryDef?.icon ?? "🌐",
    register,
    logout,
    currentIndustry: industryDef,
  };

  // Don't render children with context until hydrated to avoid SSR mismatch
  if (!hydrated) return <>{children}</>;

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUser() {
  return useContext(UserContext);
}
