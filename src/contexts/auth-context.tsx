"use client"

import * as React from "react"
import { useCartStore } from "@/store/use-cart-store"

export interface User {
    id: number
    name: string
    email: string
    role: string
}

interface AuthContextType {
    user: User | null
    token: string | null
    isAuthenticated: boolean
    login: (token: string, user: User) => void
    logout: () => void
}

const AuthContext = React.createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = React.useState<User | null>(null)
    const [token, setToken] = React.useState<string | null>(null)
    const [isHydrated, setIsHydrated] = React.useState(false)

    // Load cart when mounted
    const loadCart = useCartStore((state) => state.loadCart)

    // Check for existing session on mount
    React.useEffect(() => {
        const savedToken = localStorage.getItem("authToken")
        const savedUser = localStorage.getItem("user")

        if (savedToken && savedUser) {
            try {
                setToken(savedToken)
                setUser(JSON.parse(savedUser))
                // Load cart from backend
                loadCart()
            } catch (error) {
                console.error("Failed to parse stored user:", error)
                localStorage.removeItem("authToken")
                localStorage.removeItem("user")
            }
        }
        setIsHydrated(true)
    }, [loadCart])

    const login = React.useCallback((newToken: string, newUser: User) => {
        setToken(newToken)
        setUser(newUser)
        localStorage.setItem("authToken", newToken)
        localStorage.setItem("user", JSON.stringify(newUser))

        // Load cart from backend after login
        loadCart()
    }, [loadCart])

    const logout = React.useCallback(() => {
        setToken(null)
        setUser(null)
        localStorage.removeItem("authToken")
        localStorage.removeItem("user")
    }, [])

    const value = React.useMemo(
        () => ({
            user,
            token,
            isAuthenticated: !!token && !!user,
            login,
            logout,
        }),
        [user, token, login, logout]
    )

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
    const context = React.useContext(AuthContext)
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider")
    }
    return context
}
