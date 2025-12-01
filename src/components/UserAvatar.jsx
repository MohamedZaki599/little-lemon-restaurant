import { useState, useRef, useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import {
	UserCircleIcon,
	ArrowRightOnRectangleIcon,
	CalendarIcon,
	ClockIcon,
} from "@heroicons/react/24/outline"
import toast from "react-hot-toast"

function UserAvatar() {
	const { user, logout } = useAuth()
	const [isOpen, setIsOpen] = useState(false)
	const dropdownRef = useRef(null)
	const navigate = useNavigate()

	useEffect(() => {
		const handleClickOutside = (event) => {
			if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
				setIsOpen(false)
			}
		}

		document.addEventListener("mousedown", handleClickOutside)
		return () => document.removeEventListener("mousedown", handleClickOutside)
	}, [])

	const handleLogout = () => {
		logout()
		setIsOpen(false)
		toast.success("Logged out successfully!", {
			icon: "👋",
		})
		navigate("/")
	}

	if (!user) return null

	return (
		<div className="relative" ref={dropdownRef}>
			{/* Avatar Button */}
			<button
				onClick={() => setIsOpen(!isOpen)}
				className="flex items-center gap-2 p-1 rounded-full hover:ring-2 hover:ring-secondary dark:hover:ring-secondary transition-all"
				aria-label="User menu"
			>
				<div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-lg shadow-md">
					{user.avatar || user.name?.charAt(0).toUpperCase()}
				</div>
			</button>

			{/* Dropdown Menu */}
			{isOpen && (
				<div className="absolute right-0 mt-2 w-64 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden animate-slide-down z-50">
					{/* User Info */}
					<div className="p-4 bg-gradient-to-br from-primary/10 to-secondary/10 dark:from-primary/20 dark:to-secondary/20 border-b border-gray-200 dark:border-gray-700">
						<div className="flex items-center gap-3">
							<div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-xl shadow-md">
								{user.avatar || user.name?.charAt(0).toUpperCase()}
							</div>
							<div className="flex-1 min-w-0">
								<p className="font-semibold text-surface-dark dark:text-white truncate">
									{user.name}
								</p>
								<p className="text-sm text-gray-600 dark:text-gray-400 truncate">
									{user.email}
								</p>
							</div>
						</div>
					</div>

					{/* Menu Items */}
					<div className="py-2">
						<Link
							to="/profile"
							onClick={() => setIsOpen(false)}
							className="flex items-center gap-3 px-4 py-3 hover:bg-surface-light dark:hover:bg-gray-700 transition-colors"
						>
							<UserCircleIcon className="w-5 h-5 text-primary dark:text-secondary" />
							<span className="text-sm font-medium text-surface-dark dark:text-white">
								My Profile
							</span>
						</Link>

						<Link
							to="/my-bookings"
							onClick={() => setIsOpen(false)}
							className="flex items-center gap-3 px-4 py-3 hover:bg-surface-light dark:hover:bg-gray-700 transition-colors"
						>
							<CalendarIcon className="w-5 h-5 text-primary dark:text-secondary" />
							<span className="text-sm font-medium text-surface-dark dark:text-white">
								My Reservations
							</span>
						</Link>

						<Link
							to="/order-history"
							onClick={() => setIsOpen(false)}
							className="flex items-center gap-3 px-4 py-3 hover:bg-surface-light dark:hover:bg-gray-700 transition-colors"
						>
							<ClockIcon className="w-5 h-5 text-primary dark:text-secondary" />
							<span className="text-sm font-medium text-surface-dark dark:text-white">
								Order History
							</span>
						</Link>
					</div>

					{/* Logout */}
					<div className="border-t border-gray-200 dark:border-gray-700">
						<button
							onClick={handleLogout}
							className="flex items-center gap-3 px-4 py-3 w-full hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
						>
							<ArrowRightOnRectangleIcon className="w-5 h-5 text-red-600 dark:text-red-400" />
							<span className="text-sm font-medium text-red-600 dark:text-red-400">
								Logout
							</span>
						</button>
					</div>
				</div>
			)}
		</div>
	)
}

export default UserAvatar

