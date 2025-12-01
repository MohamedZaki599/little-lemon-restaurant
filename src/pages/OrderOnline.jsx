import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import toast from "react-hot-toast"
import { useAuth } from "../context/AuthContext"
import { getStorageItem, setStorageItem } from "../utils/storage"
import {
	ShoppingCartIcon,
	TrashIcon,
	MinusIcon,
	PlusIcon,
} from "@heroicons/react/24/outline"
import MenuCard from "../components/MenuCard"
import recipes from "../data/recipes"

function OrderOnline() {
	const { isAuthenticated, user } = useAuth()
	const navigate = useNavigate()
	const [cart, setCart] = useState([])
	const [isCartLoaded, setIsCartLoaded] = useState(false)

	// Load cart from storage on mount
	useEffect(() => {
		const savedCart = getStorageItem("cart", [])
		setCart(savedCart)
		setIsCartLoaded(true)
	}, [])

	// Save cart to storage whenever it changes (after initial load)
	useEffect(() => {
		if (!isCartLoaded) return

		setStorageItem("cart", cart)
		// Dispatch custom event for cart updates
		if (typeof window !== "undefined") {
			window.dispatchEvent(new Event("cartUpdated"))
		}
	}, [cart, isCartLoaded])

	const addToCart = (dishId) => {
		if (!isAuthenticated) {
			toast.error(
				<div>
					<div className="font-bold mb-1">Please login to order</div>
					<div className="text-sm">You need an account to place orders</div>
				</div>,
				{
					icon: "🔒",
					duration: 4000,
				}
			)
			setTimeout(() => navigate("/login"), 1000)
			return
		}

		const dish = recipes.find((r) => r.id === dishId)
		const existingItem = cart.find((item) => item.id === dishId)

		if (existingItem) {
			setCart(
				cart.map((item) =>
					item.id === dishId ? { ...item, quantity: item.quantity + 1 } : item
				)
			)
			toast.success(`${dish.title} quantity increased!`, {
				icon: "➕",
				duration: 1500,
			})
		} else {
			setCart([...cart, { ...dish, quantity: 1 }])
			toast.success(`${dish.title} added to cart!`, {
				icon: "🛒",
				duration: 2000,
			})
		}
	}

	const removeFromCart = (dishId) => {
		const dish = cart.find((item) => item.id === dishId)
		setCart(cart.filter((item) => item.id !== dishId))
		toast.error(`${dish.title} removed from cart`, {
			icon: "🗑️",
			duration: 2000,
		})
	}

	const updateQuantity = (dishId, change) => {
		setCart(
			cart
				.map((item) => {
					if (item.id === dishId) {
						const newQuantity = item.quantity + change
						return { ...item, quantity: Math.max(0, newQuantity) }
					}
					return item
				})
				.filter((item) => item.quantity > 0)
		)
	}

	const subtotal = cart.reduce(
		(sum, item) => sum + item.price * item.quantity,
		0
	)
	const tax = subtotal * 0.08
	const delivery = cart.length > 0 ? 5.99 : 0
	const total = subtotal + tax + delivery

	const handleCheckout = () => {
		if (cart.length === 0) {
			toast.error("Your cart is empty!", {
				icon: "🛒",
				duration: 2000,
			})
			return
		}

		// Show loading toast
		const loadingToast = toast.loading("Processing your order...")

		// Simulate API call
		setTimeout(() => {
			toast.dismiss(loadingToast)

			// Save order to localStorage for user's order history
			const orderData = {
				id: Date.now(),
				userId: user.id,
				date: new Date().toISOString(),
				items: cart,
				subtotal: subtotal,
				tax: tax,
				delivery: delivery,
				total: total,
				status: "delivered",
			}

			const userOrders = getStorageItem("userOrders", [])
			userOrders.push(orderData)
			setStorageItem("userOrders", userOrders)

			toast.success(
				<div className="text-center">
					<div className="text-lg font-bold mb-1">
						Order Placed Successfully! 🎉
					</div>
					<div className="text-sm">Total: ${total.toFixed(2)}</div>
					<div className="text-xs mt-2">Thank you for your order!</div>
				</div>,
				{
					duration: 4000,
					icon: "✅",
				}
			)
			setCart([])
		}, 1500)
	}

	return (
		<div className="min-h-screen bg-surface-light dark:bg-gray-900">
			{/* Page Header */}
			<section className="bg-primary dark:bg-gray-800 py-16">
				<div className="container mx-auto px-4 lg:px-8 text-center">
					<h1 className="text-4xl lg:text-5xl font-display font-bold text-secondary mb-4">
						Order Online
					</h1>
					<p className="text-lg text-gray-300 max-w-2xl mx-auto">
						Choose your favorite dishes and get them delivered to your doorstep.
						Fresh, delicious, and ready in minutes!
					</p>
				</div>
			</section>

			<div className="container mx-auto px-4 lg:px-8 py-16">
				<div className="grid lg:grid-cols-3 gap-8">
					{/* Menu Section */}
					<div className="lg:col-span-2">
						<h2 className="text-2xl font-display font-bold text-surface-dark dark:text-white mb-6">
							Our Menu
						</h2>
						<div className="grid md:grid-cols-2 gap-6">
							{recipes.map((dish) => (
								<MenuCard key={dish.id} dish={dish} onOrder={addToCart} />
							))}
						</div>
					</div>

					{/* Cart Section */}
					<div className="lg:col-span-1">
						<div className="sticky top-24">
							<div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
								<div className="flex items-center gap-3 mb-6">
									<ShoppingCartIcon className="w-6 h-6 text-primary" />
									<h2 className="text-2xl font-display font-bold text-surface-dark dark:text-white">
										Your Cart
									</h2>
									<span className="ml-auto bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center font-semibold">
										{cart.reduce((sum, item) => sum + item.quantity, 0)}
									</span>
								</div>

								{cart.length === 0 ? (
									<div className="text-center py-8">
										<ShoppingCartIcon className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
										<p className="text-gray-500 dark:text-gray-400">
											Your cart is empty
										</p>
										<p className="text-sm text-gray-400 dark:text-gray-500 mt-2">
											Add some delicious items!
										</p>
									</div>
								) : (
									<>
										{/* Cart Items */}
										<div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
											{cart.map((item) => (
												<div
													key={item.id}
													className="flex gap-4 pb-4 border-b border-gray-200 dark:border-gray-700"
												>
													<img
														src={item.image}
														alt={item.title}
														className="w-20 h-20 rounded-lg object-cover"
													/>
													<div className="flex-1">
														<h3 className="font-semibold text-surface-dark dark:text-white">
															{item.title}
														</h3>
														<p className="text-accent-coral font-semibold">
															${item.price.toFixed(2)}
														</p>
														<div className="flex items-center gap-2 mt-2">
															<button
																onClick={() => updateQuantity(item.id, -1)}
																className="w-6 h-6 rounded-full bg-surface-light dark:bg-gray-700 flex items-center justify-center hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
															>
																<MinusIcon className="w-4 h-4 text-surface-dark dark:text-white" />
															</button>
															<span className="font-semibold text-surface-dark dark:text-white w-8 text-center">
																{item.quantity}
															</span>
															<button
																onClick={() => updateQuantity(item.id, 1)}
																className="w-6 h-6 rounded-full bg-surface-light dark:bg-gray-700 flex items-center justify-center hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
															>
																<PlusIcon className="w-4 h-4 text-surface-dark dark:text-white" />
															</button>
															<button
																onClick={() => removeFromCart(item.id)}
																className="ml-auto text-red-500 hover:text-red-600 transition-colors"
															>
																<TrashIcon className="w-5 h-5" />
															</button>
														</div>
													</div>
												</div>
											))}
										</div>

										{/* Order Summary */}
										<div className="space-y-2 mb-6">
											<div className="flex justify-between text-gray-600 dark:text-gray-400">
												<span>Subtotal</span>
												<span>${subtotal.toFixed(2)}</span>
											</div>
											<div className="flex justify-between text-gray-600 dark:text-gray-400">
												<span>Tax (8%)</span>
												<span>${tax.toFixed(2)}</span>
											</div>
											<div className="flex justify-between text-gray-600 dark:text-gray-400">
												<span>Delivery</span>
												<span>${delivery.toFixed(2)}</span>
											</div>
											<div className="border-t border-gray-200 dark:border-gray-700 pt-2 mt-2">
												<div className="flex justify-between font-bold text-lg text-surface-dark dark:text-white">
													<span>Total</span>
													<span className="text-primary">
														${total.toFixed(2)}
													</span>
												</div>
											</div>
										</div>

										{/* Checkout Button */}
										<button
											onClick={handleCheckout}
											className="w-full btn-primary text-lg py-4"
										>
											Proceed to Checkout
										</button>
									</>
								)}
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}

export default OrderOnline

