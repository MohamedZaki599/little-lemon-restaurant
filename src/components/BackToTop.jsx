import { ArrowUpIcon } from "@heroicons/react/24/outline"
import { useState, useEffect } from "react"

function BackToTop() {
	const [isVisible, setIsVisible] = useState(false)

	useEffect(() => {
		const toggleVisibility = () => {
			setIsVisible(window.pageYOffset > 300)
		}

		window.addEventListener("scroll", toggleVisibility)
		return () => window.removeEventListener("scroll", toggleVisibility)
	}, [])

	const scrollToTop = () => {
		window.scrollTo({
			top: 0,
			behavior: "smooth",
		})
	}

	if (!isVisible) return null

	return (
		<button
			onClick={scrollToTop}
			className="fixed bottom-8 right-8 z-40 p-4 rounded-full 
			         bg-primary dark:bg-secondary text-white shadow-2xl 
			         hover:scale-110 active:scale-95 transition-all duration-300
			         animate-fade-in group"
			aria-label="Back to top"
		>
			<ArrowUpIcon className="w-6 h-6 group-hover:animate-bounce" />
		</button>
	)
}

export default BackToTop

