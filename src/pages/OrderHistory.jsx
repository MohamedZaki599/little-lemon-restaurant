import { useAuth } from "../context/AuthContext"
import { useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import { getStorageItem } from "../utils/storage"
import {
	ShoppingBagIcon,
	ClockIcon,
	CheckCircleIcon,
	CurrencyDollarIcon,
} from "@heroicons/react/24/outline"

function OrderHistory() {
	const { user, isAuthenticated } = useAuth()
	const navigate = useNavigate()
	const [orders, setOrders] = useState([])

	useEffect(() => {
		if (!isAuthenticated) {
			navigate("/login")
			return
		}

		// Get user orders from localStorage
		const allOrders = getStorageItem("userOrders", [])
		const userOrders = allOrders
			.filter((o) => o.userId === user.id)
			.sort((a, b) => new Date(b.date) - new Date(a.date))

		setOrders(userOrders)
	}, [isAuthenticated, navigate, user])

	if (!isAuthenticated) return null

	return (
		<div className="min-h-screen bg-surface-light dark:bg-gray-900 py-16">
			<div className="container mx-auto px-4 lg:px-8 max-w-6xl">
				{/* Page Header */}
				<div className="mb-8">
					<h1
						className="text-4xl font-bold text-surface-dark dark:text-white mb-2"
						style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
					>
						Order History
					</h1>
					<p className="text-gray-600 dark:text-gray-400">
						View your past orders and receipts
					</p>
				</div>

				{/* Orders List or Empty State */}
				{orders.length === 0 ? (
					<div className="text-center py-20">
						<div className="w-24 h-24 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-6">
							<ShoppingBagIcon className="w-12 h-12 text-gray-400 dark:text-gray-500" />
						</div>
						<h3 className="text-2xl font-bold text-surface-dark dark:text-white mb-2">
							No Orders Yet
						</h3>
						<p className="text-gray-600 dark:text-gray-400 mb-6">
							You haven't placed any orders yet. Browse our menu and order your
							favorite dishes!
						</p>
						<button onClick={() => navigate("/order")} className="btn-primary">
							Order Now
						</button>
					</div>
				) : (
					<div className="space-y-6">
						{orders.map((order, index) => (
							<div
								key={order.id || index}
								className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow animate-fade-in"
								style={{ animationDelay: `${index * 100}ms` }}
							>
								{/* Order Header */}
								<div className="bg-gradient-to-r from-primary/10 to-secondary/10 dark:from-primary/20 dark:to-secondary/20 p-6 border-b border-gray-200 dark:border-gray-700">
									<div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
										<div>
											<div className="flex items-center gap-2 mb-2">
												<CheckCircleIcon className="w-5 h-5 text-green-600 dark:text-green-400" />
												<span className="font-semibold text-green-700 dark:text-green-400">
													Delivered
												</span>
											</div>
											<p className="text-sm text-gray-600 dark:text-gray-400">
												Order #{order.id || 1000 + index}
											</p>
										</div>

										<div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
											<ClockIcon className="w-5 h-5" />
											<span className="text-sm">
												{new Date(order.date).toLocaleDateString("en-US", {
													month: "short",
													day: "numeric",
													year: "numeric",
													hour: "2-digit",
													minute: "2-digit",
												})}
											</span>
										</div>
									</div>
								</div>

								{/* Order Items */}
								<div className="p-6">
									<h3 className="font-semibold text-surface-dark dark:text-white mb-4">
										Items Ordered:
									</h3>
									<div className="space-y-3 mb-6">
										{order.items.map((item, idx) => (
											<div
												key={idx}
												className="flex items-center gap-4 p-3 bg-surface-light dark:bg-gray-700 rounded-lg"
											>
												{/* Item Image */}
												<img
													src={item.image}
													alt={item.title}
													className="w-16 h-16 rounded-lg object-cover"
												/>

												{/* Item Details */}
												<div className="flex-1">
													<p className="font-semibold text-surface-dark dark:text-white">
														{item.title}
													</p>
													<p className="text-sm text-gray-600 dark:text-gray-400">
														Quantity: {item.quantity}
													</p>
												</div>

												{/* Item Price */}
												<div className="text-right">
													<p className="font-semibold text-primary dark:text-secondary">
														${(item.price * item.quantity).toFixed(2)}
													</p>
												</div>
											</div>
										))}
									</div>

									{/* Order Summary */}
									<div className="bg-gradient-to-r from-primary/5 to-secondary/5 dark:from-primary/10 dark:to-secondary/10 rounded-xl p-4">
										<div className="space-y-2">
											<div className="flex justify-between text-gray-600 dark:text-gray-400">
												<span>Subtotal</span>
												<span>${order.subtotal.toFixed(2)}</span>
											</div>
											<div className="flex justify-between text-gray-600 dark:text-gray-400">
												<span>Tax (8%)</span>
												<span>${order.tax.toFixed(2)}</span>
											</div>
											<div className="flex justify-between text-gray-600 dark:text-gray-400">
												<span>Delivery</span>
												<span>${order.delivery.toFixed(2)}</span>
											</div>
											<div className="border-t border-gray-300 dark:border-gray-600 pt-2 mt-2">
												<div className="flex justify-between items-center">
													<span className="text-lg font-bold text-surface-dark dark:text-white flex items-center gap-2">
														<CurrencyDollarIcon className="w-5 h-5 text-primary dark:text-secondary" />
														Total
													</span>
													<span className="text-2xl font-bold text-primary dark:text-secondary">
														${order.total.toFixed(2)}
													</span>
												</div>
											</div>
										</div>
									</div>
								</div>

								{/* Order Actions */}
								<div className="px-6 pb-6 flex gap-4">
									<button
										onClick={() => navigate("/order")}
										className="flex-1 py-3 px-4 bg-primary dark:bg-secondary text-white dark:text-surface-dark rounded-lg hover:opacity-90 transition-opacity font-medium"
									>
										Reorder
									</button>
									<button className="py-3 px-4 border border-gray-300 dark:border-gray-600 text-surface-dark dark:text-white rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors font-medium">
										View Receipt
									</button>
								</div>
							</div>
						))}
					</div>
				)}
			</div>
		</div>
	)
}

export default OrderHistory

