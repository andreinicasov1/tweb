import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { Role } from "../types";

type Ctx = { role: Role; setRole: (r: Role) => void; toggle: () => void; };
const RoleContext = createContext<Ctx | null>(null);

const LS = "ca_role";

export function RoleProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<Role>(() => (localStorage.getItem(LS) as Role) || "user");

  useEffect(() => { localStorage.setItem(LS, role); }, [role]);

  const api = useMemo<Ctx>(() => ({
    role,
    setRole,
    toggle() { setRole(prev => prev === "admin" ? "user" : "admin"); }
  }), [role]);

  return <RoleContext.Provider value={api}>{children}</RoleContext.Provider>;
}

export function useRole() {
  const ctx = useContext(RoleContext);
  if (!ctx) throw new Error("useRole must be used within RoleProvider");
  return ctx;
}
