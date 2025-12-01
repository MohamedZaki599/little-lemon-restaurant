import { Link } from "react-router-dom"
import { ShoppingCartIcon } from "@heroicons/react/24/outline"
import { useState, useEffect } from "react"
import { getStorageItem } from "../utils/storage"

function CartIcon() {
	const [cartCount, setCartCount] = useState(0)

	useEffect(() => {
		// Get cart from localStorage
		const updateCartCount = () => {
			const cart = getStorageItem("cart", [])
			const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 0), 0)
			setCartCount(totalItems)
		}

		updateCartCount()

		// Listen for cart updates
		if (typeof window !== "undefined") {
			window.addEventListener("storage", updateCartCount)
			window.addEventListener("cartUpdated", updateCartCount)

			return () => {
				window.removeEventListener("storage", updateCartCount)
				window.removeEventListener("cartUpdated", updateCartCount)
			}
		}
	}, [])

	return (
		<Link
			to="/order"
			className="relative p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
			aria-label="Shopping cart"
		>
			<ShoppingCartIcon className="w-6 h-6 text-surface-dark dark:text-white" />
			{cartCount > 0 && (
				<span className="absolute -top-1 -right-1 w-5 h-5 bg-secondary dark:bg-secondary text-surface-dark text-xs font-bold rounded-full flex items-center justify-center animate-scale-in">
					{cartCount > 9 ? "9+" : cartCount}
				</span>
			)}
		</Link>
	)
}

export default CartIcon

