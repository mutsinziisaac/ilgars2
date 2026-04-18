import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from "react"
import { DEFAULT_COUNTRY, type CountryCode, type Role } from "./constants"

interface User {
  id: string
  name: string
  email: string
  role: Role
}

interface AuthState {
  isAuthenticated: boolean
  role: Role
  user: User | null
  country: CountryCode
}

interface AuthContextType extends AuthState {
  login: (role: "admin" | "citizen", country?: CountryCode) => void
  logout: () => void
  setCountry: (country: CountryCode) => void
}

const ADMIN_USER: User = {
  id: "admin-001",
  name: "Ana Machel",
  email: "ana.machel@ilgars.gov.mz",
  role: "admin",
}

const CITIZEN_USER: User = {
  id: "citizen-001",
  name: "Carlos Mondlane",
  email: "carlos.mondlane@email.com",
  role: "citizen",
}

const DEFAULT_STATE: AuthState = {
  isAuthenticated: false,
  role: "guest",
  user: null,
  country: DEFAULT_COUNTRY,
}

const AuthContext = createContext<AuthContextType | null>(null)

function getStoredState(): AuthState {
  if (typeof window === "undefined") return DEFAULT_STATE
  try {
    const stored = sessionStorage.getItem("ilgars_auth")
    if (stored) return JSON.parse(stored)
  } catch {}
  return DEFAULT_STATE
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>(DEFAULT_STATE)

  useEffect(() => {
    setState(getStoredState())
  }, [])

  useEffect(() => {
    if (typeof window !== "undefined") {
      sessionStorage.setItem("ilgars_auth", JSON.stringify(state))
    }
  }, [state])

  const login = useCallback((role: "admin" | "citizen", country?: CountryCode) => {
    setState((prev) => ({
      isAuthenticated: true,
      role,
      user: role === "admin" ? ADMIN_USER : CITIZEN_USER,
      country: country ?? prev.country,
    }))
  }, [])

  const logout = useCallback(() => {
    setState((prev) => ({
      ...DEFAULT_STATE,
      country: prev.country,
    }))
  }, [])

  const setCountry = useCallback((country: CountryCode) => {
    setState((prev) => ({ ...prev, country }))
  }, [])

  return (
    <AuthContext.Provider value={{ ...state, login, logout, setCountry }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(): AuthContextType {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used within AuthProvider")
  return ctx
}
