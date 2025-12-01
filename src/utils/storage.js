/**
 * Safe localStorage utility functions
 * Handles errors and environments where localStorage is not available
 */

/**
 * Check if localStorage is available
 */
export const isStorageAvailable = () => {
	try {
		if (typeof window === "undefined") return false
		const test = "__storage_test__"
		window.localStorage.setItem(test, test)
		window.localStorage.removeItem(test)
		return true
	} catch (e) {
		return false
	}
}

/**
 * Safely get item from localStorage
 * @param {string} key - The key to retrieve
 * @param {*} defaultValue - Default value if key doesn't exist or error occurs
 * @returns {*} The parsed value or defaultValue
 */
export const getStorageItem = (key, defaultValue = null) => {
	if (!isStorageAvailable()) {
		console.warn("localStorage is not available")
		return defaultValue
	}

	try {
		const item = window.localStorage.getItem(key)
		return item ? JSON.parse(item) : defaultValue
	} catch (error) {
		console.error(`Error reading localStorage key "${key}":`, error)
		return defaultValue
	}
}

/**
 * Safely set item in localStorage
 * @param {string} key - The key to set
 * @param {*} value - The value to store (will be JSON stringified)
 * @returns {boolean} Success status
 */
export const setStorageItem = (key, value) => {
	if (!isStorageAvailable()) {
		console.warn("localStorage is not available")
		return false
	}

	try {
		window.localStorage.setItem(key, JSON.stringify(value))
		return true
	} catch (error) {
		console.error(`Error writing to localStorage key "${key}":`, error)
		return false
	}
}

/**
 * Safely remove item from localStorage
 * @param {string} key - The key to remove
 * @returns {boolean} Success status
 */
export const removeStorageItem = (key) => {
	if (!isStorageAvailable()) {
		console.warn("localStorage is not available")
		return false
	}

	try {
		window.localStorage.removeItem(key)
		return true
	} catch (error) {
		console.error(`Error removing localStorage key "${key}":`, error)
		return false
	}
}

/**
 * Safely clear all localStorage
 * @returns {boolean} Success status
 */
export const clearStorage = () => {
	if (!isStorageAvailable()) {
		console.warn("localStorage is not available")
		return false
	}

	try {
		window.localStorage.clear()
		return true
	} catch (error) {
		console.error("Error clearing localStorage:", error)
		return false
	}
}

