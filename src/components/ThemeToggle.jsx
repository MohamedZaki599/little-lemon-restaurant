import { SunIcon, MoonIcon } from "@heroicons/react/24/outline"
import { useTheme } from "../context/ThemeContext"

function ThemeToggle() {
	const { theme, toggleTheme } = useTheme()

	return (
		<button
			onClick={toggleTheme}
			className="relative inline-flex items-center h-9 w-16 rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 bg-gray-300 dark:bg-primary"
			aria-label="Toggle theme"
		>
			<span className="sr-only">Toggle theme</span>
			{/* Toggle Circle */}
			<span
				className={`inline-block h-7 w-7 transform rounded-full bg-white shadow-lg transition-transform duration-300 ease-in-out flex items-center justify-center ${
					theme === "dark" ? "translate-x-8" : "translate-x-1"
				}`}
			>
				{theme === "light" ? (
					<SunIcon className="w-5 h-5 text-yellow-500" />
				) : (
					<MoonIcon className="w-5 h-5 text-primary" />
				)}
			</span>
		</button>
	)
}

export default ThemeToggle

