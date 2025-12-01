import { createContext, useContext, useState, useEffect } from "react"
import {
	getStorageItem,
	setStorageItem,
	removeStorageItem,
} from "../utils/storage"

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
	const [user, setUser] = useState(null)
	const [isLoading, setIsLoading] = useState(true)
	const [isInitialized, setIsInitialized] = useState(false)

	// Load user from storage on mount
	useEffect(() => {
		const loadUser = () => {
			const savedUser = getStorageItem("user", null)
			setUser(savedUser)
			setIsLoading(false)
			setIsInitialized(true)
		}

		loadUser()
	}, [])

	// Save user to storage whenever it changes (after initialization)
	useEffect(() => {
		if (!isInitialized) return

		if (user) {
			setStorageItem("user", user)
		} else {
			removeStorageItem("user")
		}
	}, [user, isInitialized])

	const login = (userData) => {
		setUser(userData)
	}

	const signup = (userData) => {
		setUser(userData)
	}

	const logout = () => {
		setUser(null)
		removeStorageItem("user")
		removeStorageItem("cart")
	}

	const updateUser = (updates) => {
		setUser((prev) => ({ ...prev, ...updates }))
	}

	const isAuthenticated = !!user

	const value = {
		user,
		isAuthenticated,
		isLoading,
		login,
		signup,
		logout,
		updateUser,
		setIsLoading,
	}

	// Show loading screen while initializing
	if (!isInitialized) {
		return (
			<div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-900">
				<div className="text-center">
					<div className="w-16 h-16 border-4 border-primary dark:border-secondary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
					<p className="text-gray-600 dark:text-gray-400">Loading...</p>
				</div>
			</div>
		)
	}

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
	const context = useContext(AuthContext)
	if (!context) {
		throw new Error("useAuth must be used within an AuthProvider")
	}
	return context
}

