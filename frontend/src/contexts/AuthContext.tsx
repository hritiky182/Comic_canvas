import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { User, UserRole } from "@/types";
import { setAuthToken } from "@/api/client";

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  role: UserRole | "guest";
  login: (user: User, token: string) => void;
  logout: () => void;
  switchRole: (role: UserRole) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);
const STORAGE_KEY = "wc.auth.user";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try { setUser(JSON.parse(raw)); } catch { /* ignore */ }
    }
  }, []);

  const value = useMemo<AuthContextValue>(() => ({
    user,
    isAuthenticated: !!user,
    role: user?.role ?? "guest",
    login: (u, token) => {
      setUser(u);
      setAuthToken(token);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
    },
    logout: () => {
      setUser(null);
      setAuthToken(null);
      localStorage.removeItem(STORAGE_KEY);
    },
    switchRole: (role) => {
      const next: User = user ?? {
        id: "demo", username: "demo_user", email: "demo@panelverse.app",
        role, subscription: "free", createdAt: new Date().toISOString(),
      };
      const updated = { ...next, role };
      setUser(updated);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    },
  }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}