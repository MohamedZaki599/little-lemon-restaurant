import { useAuth } from "../context/AuthContext"
import { useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import { getStorageItem } from "../utils/storage"
import {
	UserCircleIcon,
	EnvelopeIcon,
	PhoneIcon,
	CalendarIcon,
	ShoppingBagIcon,
	PencilIcon,
} from "@heroicons/react/24/outline"

function Profile() {
	const { user, isAuthenticated } = useAuth()
	const navigate = useNavigate()
	const [stats, setStats] = useState({
		totalBookings: 0,
		totalOrders: 0,
		memberSince: "",
	})

	useEffect(() => {
		if (!isAuthenticated) {
			navigate("/login")
			return
		}

		// Get user stats from localStorage
		const bookings = getStorageItem("userBookings", [])
		const orders = getStorageItem("userOrders", [])

		const userBookings = bookings.filter((b) => b.userId === user.id)
		const userOrders = orders.filter((o) => o.userId === user.id)

		setStats({
			totalBookings: userBookings.length,
			totalOrders: userOrders.length,
			memberSince: new Date(user.id).toLocaleDateString("en-US", {
				month: "long",
				year: "numeric",
			}),
		})
	}, [isAuthenticated, navigate, user])

	if (!user) return null

	return (
		<div className="min-h-screen bg-surface-light dark:bg-gray-900 py-16">
			<div className="container mx-auto px-4 lg:px-8 max-w-4xl">
				{/* Page Header */}
				<div className="mb-8">
					<h1
						className="text-4xl font-bold text-surface-dark dark:text-white mb-2"
						style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
					>
						My Profile
					</h1>
					<p className="text-gray-600 dark:text-gray-400">
						Manage your account information
					</p>
				</div>

				{/* Profile Card */}
				<div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden mb-6">
					{/* Header with gradient */}
					<div className="h-32 bg-gradient-to-r from-primary to-secondary" />

					{/* Avatar & Info */}
					<div className="px-8 pb-8">
						<div className="flex flex-col md:flex-row md:items-end gap-6 -mt-16">
							{/* Avatar */}
							<div className="relative">
								<div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-5xl shadow-2xl border-4 border-white dark:border-gray-800">
									{user.avatar || user.name?.charAt(0).toUpperCase()}
								</div>
								<button className="absolute bottom-2 right-2 p-2 bg-white dark:bg-gray-700 rounded-full shadow-lg hover:scale-110 transition-transform">
									<PencilIcon className="w-4 h-4 text-primary dark:text-secondary" />
								</button>
							</div>

							{/* Name & Member Since */}
							<div className="flex-1">
								<h2 className="text-3xl font-bold text-surface-dark dark:text-white mb-1">
									{user.name}
								</h2>
								<p className="text-gray-600 dark:text-gray-400">
									Member since {stats.memberSince}
								</p>
							</div>
						</div>

						{/* Stats Grid */}
						<div className="grid md:grid-cols-2 gap-6 mt-8">
							{/* Total Bookings */}
							<div className="flex items-center gap-4 p-4 bg-primary/10 dark:bg-primary/20 rounded-xl">
								<div className="w-12 h-12 bg-primary dark:bg-primary/50 rounded-full flex items-center justify-center">
									<CalendarIcon className="w-6 h-6 text-white" />
								</div>
								<div>
									<p className="text-2xl font-bold text-surface-dark dark:text-white">
										{stats.totalBookings}
									</p>
									<p className="text-sm text-gray-600 dark:text-gray-400">
										Total Reservations
									</p>
								</div>
							</div>

							{/* Total Orders */}
							<div className="flex items-center gap-4 p-4 bg-secondary/10 dark:bg-secondary/20 rounded-xl">
								<div className="w-12 h-12 bg-secondary dark:bg-secondary/50 rounded-full flex items-center justify-center">
									<ShoppingBagIcon className="w-6 h-6 text-surface-dark" />
								</div>
								<div>
									<p className="text-2xl font-bold text-surface-dark dark:text-white">
										{stats.totalOrders}
									</p>
									<p className="text-sm text-gray-600 dark:text-gray-400">
										Total Orders
									</p>
								</div>
							</div>
						</div>
					</div>
				</div>

				{/* Contact Information */}
				<div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
					<h3 className="text-2xl font-bold text-surface-dark dark:text-white mb-6">
						Contact Information
					</h3>

					<div className="space-y-6">
						{/* Full Name */}
						<div className="flex items-start gap-4">
							<div className="w-10 h-10 bg-primary/10 dark:bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
								<UserCircleIcon className="w-5 h-5 text-primary dark:text-secondary" />
							</div>
							<div className="flex-1">
								<label className="text-sm font-semibold text-gray-600 dark:text-gray-400 block mb-1">
									Full Name
								</label>
								<p className="text-lg text-surface-dark dark:text-white">
									{user.firstName && user.lastName
										? `${user.firstName} ${user.lastName}`
										: user.name}
								</p>
							</div>
						</div>

						{/* Email */}
						<div className="flex items-start gap-4">
							<div className="w-10 h-10 bg-primary/10 dark:bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
								<EnvelopeIcon className="w-5 h-5 text-primary dark:text-secondary" />
							</div>
							<div className="flex-1">
								<label className="text-sm font-semibold text-gray-600 dark:text-gray-400 block mb-1">
									Email Address
								</label>
								<p className="text-lg text-surface-dark dark:text-white">
									{user.email}
								</p>
							</div>
						</div>

						{/* Phone */}
						{user.phone && (
							<div className="flex items-start gap-4">
								<div className="w-10 h-10 bg-primary/10 dark:bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
									<PhoneIcon className="w-5 h-5 text-primary dark:text-secondary" />
								</div>
								<div className="flex-1">
									<label className="text-sm font-semibold text-gray-600 dark:text-gray-400 block mb-1">
										Phone Number
									</label>
									<p className="text-lg text-surface-dark dark:text-white">
										{user.phone}
									</p>
								</div>
							</div>
						)}
					</div>
				</div>
			</div>
		</div>
	)
}

export default Profile

