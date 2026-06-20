import { demoEmail } from "@/lib/branding";

export type UserRole = "admin" | "caisse" | "production" | "livreur";

export interface Session {
  email: string;
  name: string;
  role: UserRole;
}

export interface AppUser {
  email: string;
  password: string;
  name: string;
  role: UserRole;
  createdBy?: string;
}

const SESSION_KEY = "imprimerie_session";
const CUSTOM_USERS_KEY = "imprimerie_custom_users";

export const ROLE_LABELS: Record<UserRole, string> = {
  admin: "CEO / Administrateur",
  caisse: "Caisse & comptoir",
  production: "Production",
  livreur: "Livreur",
};

export const DEMO_USERS: AppUser[] = [
  {
    email: demoEmail("admin"),
    password: "admin123",
    name: "Kouassi N'Guessan",
    role: "admin",
  },
  {
    email: demoEmail("caisse"),
    password: "caisse123",
    name: "Aya Koné",
    role: "caisse",
  },
  {
    email: demoEmail("livreur"),
    password: "livreur123",
    name: "Yao Diabaté",
    role: "livreur",
  },
];

export function getCustomUsers(): AppUser[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(CUSTOM_USERS_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as AppUser[];
  } catch {
    return [];
  }
}

export function getAllUsers(): AppUser[] {
  return [...DEMO_USERS, ...getCustomUsers()];
}

export function addLivreurAccount(
  data: { name: string; email: string; password: string },
  createdBy: string
): { ok: true } | { ok: false; error: string } {
  const email = data.email.trim().toLowerCase();
  if (!email || !data.name.trim() || !data.password) {
    return { ok: false, error: "Tous les champs sont obligatoires." };
  }
  if (getAllUsers().some((u) => u.email.toLowerCase() === email)) {
    return { ok: false, error: "Cet email est déjà utilisé." };
  }

  const custom = getCustomUsers();
  custom.push({
    email,
    password: data.password,
    name: data.name.trim(),
    role: "livreur",
    createdBy,
  });
  localStorage.setItem(CUSTOM_USERS_KEY, JSON.stringify(custom));
  return { ok: true };
}

export function login(email: string, password: string): Session | null {
  const user = getAllUsers().find(
    (u) =>
      u.email.toLowerCase() === email.trim().toLowerCase() &&
      u.password === password
  );
  if (!user) return null;

  const session: Session = {
    email: user.email,
    name: user.name,
    role: user.role,
  };

  if (typeof window !== "undefined") {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
  }

  return session;
}

export function logout(): void {
  if (typeof window !== "undefined") {
    sessionStorage.removeItem(SESSION_KEY);
  }
}

export function getSession(): Session | null {
  if (typeof window === "undefined") return null;
  const raw = sessionStorage.getItem(SESSION_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as Session;
  } catch {
    return null;
  }
}

export function isAuthenticated(): boolean {
  return getSession() !== null;
}

export function isAdmin(session: Session | null): boolean {
  return session?.role === "admin";
}

export function isLivreur(session: Session | null): boolean {
  return session?.role === "livreur";
}

export function getDefaultHomeForRole(role: UserRole): string {
  if (role === "livreur") return "/mes-livraisons";
  return "/";
}

/** Routes accessibles par rôle (préfixes) */
export function canAccessPath(role: UserRole, pathname: string): boolean {
  if (role === "livreur") {
    return pathname === "/mes-livraisons" || pathname.startsWith("/mes-livraisons/");
  }
  if (pathname.startsWith("/mes-livraisons")) return false;
  if (
    pathname.startsWith("/parametres/utilisateurs") ||
    pathname.startsWith("/livraisons/historique") ||
    pathname.startsWith("/livraisons/assignations")
  ) {
    return role === "admin";
  }
  return true;
}
