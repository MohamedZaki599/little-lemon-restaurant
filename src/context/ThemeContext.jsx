import { createContext, useContext, useEffect, useState } from "react"
import { getStorageItem, setStorageItem } from "../utils/storage"

const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
	const [theme, setTheme] = useState("light")
	const [isInitialized, setIsInitialized] = useState(false)

	// Load theme on mount
	useEffect(() => {
		const loadTheme = () => {
			// Check localStorage first
			const savedTheme = getStorageItem("theme", null)
			if (savedTheme) {
				setTheme(savedTheme)
				setIsInitialized(true)
				return
			}

			// Check system preference
			if (
				typeof window !== "undefined" &&
				window.matchMedia("(prefers-color-scheme: dark)").matches
			) {
				setTheme("dark")
			} else {
				setTheme("light")
			}
			setIsInitialized(true)
		}

		loadTheme()
	}, [])

	// Update document class and save to storage
	useEffect(() => {
		if (typeof window === "undefined" || !isInitialized) return

		// Update document class
		if (theme === "dark") {
			document.documentElement.classList.add("dark")
		} else {
			document.documentElement.classList.remove("dark")
		}

		// Save to localStorage
		setStorageItem("theme", theme)
	}, [theme, isInitialized])

	const toggleTheme = () => {
		setTheme((prev) => (prev === "light" ? "dark" : "light"))
	}

	const value = {
		theme,
		toggleTheme,
		isDark: theme === "dark",
	}

	return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
	const context = useContext(ThemeContext)
	if (!context) {
		throw new Error("useTheme must be used within a ThemeProvider")
	}
	return context
}

