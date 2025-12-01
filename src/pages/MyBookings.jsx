import { useAuth } from "../context/AuthContext"
import { useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import { getStorageItem } from "../utils/storage"
import {
	CalendarIcon,
	ClockIcon,
	UserGroupIcon,
	SparklesIcon,
	CheckCircleIcon,
	XCircleIcon,
} from "@heroicons/react/24/outline"

function MyBookings() {
	const { user, isAuthenticated } = useAuth()
	const navigate = useNavigate()
	const [bookings, setBookings] = useState([])
	const [filter, setFilter] = useState("all") // all, upcoming, past

	useEffect(() => {
		if (!isAuthenticated) {
			navigate("/login")
			return
		}

		// Get user bookings from localStorage
		const allBookings = getStorageItem("userBookings", [])
		const userBookings = allBookings
			.filter((b) => b.userId === user.id)
			.sort((a, b) => new Date(b.date) - new Date(a.date))

		setBookings(userBookings)
	}, [isAuthenticated, navigate, user])

	const filteredBookings = bookings.filter((booking) => {
		if (filter === "all") return true
		const bookingDate = new Date(booking.date)
		const today = new Date()
		today.setHours(0, 0, 0, 0)

		if (filter === "upcoming") return bookingDate >= today
		if (filter === "past") return bookingDate < today
		return true
	})

	const isPastBooking = (date) => {
		const bookingDate = new Date(date)
		const today = new Date()
		today.setHours(0, 0, 0, 0)
		return bookingDate < today
	}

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
						My Reservations
					</h1>
					<p className="text-gray-600 dark:text-gray-400">
						View and manage your table reservations
					</p>
				</div>

				{/* Filter Tabs */}
				<div className="flex gap-4 mb-8 overflow-x-auto">
					<button
						onClick={() => setFilter("all")}
						className={`px-6 py-3 rounded-lg font-medium transition-all whitespace-nowrap ${
							filter === "all"
								? "bg-primary dark:bg-secondary text-white dark:text-surface-dark"
								: "bg-white dark:bg-gray-800 text-surface-dark dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700"
						}`}
					>
						All ({bookings.length})
					</button>
					<button
						onClick={() => setFilter("upcoming")}
						className={`px-6 py-3 rounded-lg font-medium transition-all whitespace-nowrap ${
							filter === "upcoming"
								? "bg-primary dark:bg-secondary text-white dark:text-surface-dark"
								: "bg-white dark:bg-gray-800 text-surface-dark dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700"
						}`}
					>
						Upcoming (
						{bookings.filter((b) => !isPastBooking(b.date)).length})
					</button>
					<button
						onClick={() => setFilter("past")}
						className={`px-6 py-3 rounded-lg font-medium transition-all whitespace-nowrap ${
							filter === "past"
								? "bg-primary dark:bg-secondary text-white dark:text-surface-dark"
								: "bg-white dark:bg-gray-800 text-surface-dark dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700"
						}`}
					>
						Past ({bookings.filter((b) => isPastBooking(b.date)).length})
					</button>
				</div>

				{/* Bookings List or Empty State */}
				{filteredBookings.length === 0 ? (
					<div className="text-center py-20">
						<div className="w-24 h-24 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-6">
							<CalendarIcon className="w-12 h-12 text-gray-400 dark:text-gray-500" />
						</div>
						<h3 className="text-2xl font-bold text-surface-dark dark:text-white mb-2">
							No Reservations Found
						</h3>
						<p className="text-gray-600 dark:text-gray-400 mb-6">
							{filter === "all"
								? "You haven't made any reservations yet."
								: filter === "upcoming"
								? "You don't have any upcoming reservations."
								: "You don't have any past reservations."}
						</p>
						<button
							onClick={() => navigate("/booking")}
							className="btn-primary"
						>
							Make a Reservation
						</button>
					</div>
				) : (
					<div className="grid gap-6">
						{filteredBookings.map((booking, index) => (
							<div
								key={booking.id || index}
								className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow animate-fade-in"
								style={{ animationDelay: `${index * 100}ms` }}
							>
								<div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
									{/* Booking Info */}
									<div className="flex-1 space-y-4">
										{/* Date & Time */}
										<div className="flex flex-wrap gap-4">
											<div className="flex items-center gap-2">
												<CalendarIcon className="w-5 h-5 text-primary dark:text-secondary" />
												<div>
													<p className="text-xs text-gray-500 dark:text-gray-400">
														Date
													</p>
													<p className="font-semibold text-surface-dark dark:text-white">
														{new Date(booking.date).toLocaleDateString("en-US", {
															weekday: "short",
															year: "numeric",
															month: "short",
															day: "numeric",
														})}
													</p>
												</div>
											</div>

											<div className="flex items-center gap-2">
												<ClockIcon className="w-5 h-5 text-primary dark:text-secondary" />
												<div>
													<p className="text-xs text-gray-500 dark:text-gray-400">
														Time
													</p>
													<p className="font-semibold text-surface-dark dark:text-white">
														{booking.time}
													</p>
												</div>
											</div>

											<div className="flex items-center gap-2">
												<UserGroupIcon className="w-5 h-5 text-primary dark:text-secondary" />
												<div>
													<p className="text-xs text-gray-500 dark:text-gray-400">
														Guests
													</p>
													<p className="font-semibold text-surface-dark dark:text-white">
														{booking.guests}{" "}
														{booking.guests === "1" ? "person" : "people"}
													</p>
												</div>
											</div>

											{booking.occasion && (
												<div className="flex items-center gap-2">
													<SparklesIcon className="w-5 h-5 text-primary dark:text-secondary" />
													<div>
														<p className="text-xs text-gray-500 dark:text-gray-400">
															Occasion
														</p>
														<p className="font-semibold text-surface-dark dark:text-white">
															{booking.occasion}
														</p>
													</div>
												</div>
											)}
										</div>

										{/* Special Requests */}
										{booking.specialRequests && (
											<div className="bg-surface-light dark:bg-gray-700 rounded-lg p-3">
												<p className="text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">
													Special Requests:
												</p>
												<p className="text-sm text-surface-dark dark:text-white">
													{booking.specialRequests}
												</p>
											</div>
										)}
									</div>

									{/* Status Badge */}
									<div className="flex items-center gap-3">
										{isPastBooking(booking.date) ? (
											<div className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg">
												<XCircleIcon className="w-5 h-5 text-gray-500 dark:text-gray-400" />
												<span className="font-medium text-gray-600 dark:text-gray-400">
													Completed
												</span>
											</div>
										) : (
											<div className="flex items-center gap-2 px-4 py-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
												<CheckCircleIcon className="w-5 h-5 text-green-600 dark:text-green-400" />
												<span className="font-medium text-green-700 dark:text-green-400">
													Upcoming
												</span>
											</div>
										)}
									</div>
								</div>

								{/* Booking ID */}
								<div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
									<p className="text-xs text-gray-500 dark:text-gray-400">
										Booking ID: #{booking.id || index + 1000}
									</p>
								</div>
							</div>
						))}
					</div>
				)}
			</div>
		</div>
	)
}

export default MyBookings

