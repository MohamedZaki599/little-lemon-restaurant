import { Link, NavLink } from "react-router-dom"
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline"
import { useUI } from "../context/UIContext"
import { useAuth } from "../context/AuthContext"
import ThemeToggle from "./ThemeToggle"
import UserAvatar from "./UserAvatar"
import CartIcon from "./CartIcon"

const navLinks = [
	{ name: "Home", path: "/" },
	{ name: "About", path: "/about" },
	{ name: "Menu", path: "/menu" },
	{ name: "Order Online", path: "/order" },
	{ name: "Reservations", path: "/booking" },
]

function Navbar() {
	const { isMobileMenuOpen, toggleMobileMenu, closeMobileMenu } = useUI()
	const { isAuthenticated } = useAuth()

	return (
		<nav className="sticky top-0 z-50 bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm shadow-sm transition-colors duration-300">
			<div className="container mx-auto px-4 lg:px-8">
				<div className="flex items-center justify-between h-20">
					{/* Logo */}
					<Link to="/" className="flex-shrink-0" onClick={closeMobileMenu}>
						<img
							src="/Logo.svg"
							alt="Little Lemon Restaurant"
							className="h-12 w-auto dark:brightness-0 dark:invert"
						/>
					</Link>

					{/* Desktop Navigation */}
					<div className="hidden md:flex items-center gap-6">
						<ul className="flex items-center gap-8">
							{navLinks.map((link) => (
								<li key={link.path}>
									<NavLink
										to={link.path}
										className={({ isActive }) =>
											`font-medium text-lg transition-colors duration-200 hover:text-primary dark:hover:text-secondary
                    ${
											isActive
												? "text-primary dark:text-secondary border-b-2 border-secondary pb-1"
												: "text-surface-dark dark:text-white"
										}`
										}
									>
										{link.name}
									</NavLink>
								</li>
							))}
						</ul>

						{/* Theme Toggle */}
						<ThemeToggle />

						{/* Cart Icon (Always visible) */}
						<CartIcon />

						{/* User Avatar or Login Button */}
						{isAuthenticated ? (
							<UserAvatar />
						) : (
							<Link
								to="/login"
								className="px-4 py-2 rounded-lg bg-primary dark:bg-secondary text-white dark:text-surface-dark hover:bg-primary-dark dark:hover:bg-secondary-dark transition-colors font-medium"
							>
								Login
							</Link>
						)}
					</div>

					{/* Mobile Menu Button */}
					<button
						className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
						onClick={toggleMobileMenu}
						aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
						aria-expanded={isMobileMenuOpen}
					>
						{isMobileMenuOpen ? (
							<XMarkIcon className="w-7 h-7 text-surface-dark dark:text-white" />
						) : (
							<Bars3Icon className="w-7 h-7 text-surface-dark dark:text-white" />
						)}
					</button>
				</div>

				{/* Mobile Navigation */}
				<div
					className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out
            ${
							isMobileMenuOpen
								? "max-h-[500px] opacity-100"
								: "max-h-0 opacity-0"
						}`}
				>
					<ul className="py-4 space-y-2 animate-slide-down">
						{navLinks.map((link) => (
							<li key={link.path}>
								<NavLink
									to={link.path}
									onClick={closeMobileMenu}
									className={({ isActive }) =>
										`block py-3 px-4 rounded-lg font-medium text-lg transition-all duration-200
                    ${
											isActive
												? "bg-primary dark:bg-secondary text-white dark:text-surface-dark"
												: "text-surface-dark dark:text-white hover:bg-surface-light dark:hover:bg-gray-700"
										}`
									}
								>
									{link.name}
								</NavLink>
							</li>
						))}

						{/* Mobile Actions */}
						<li className="pt-4 space-y-3">
							<div className="flex items-center justify-between px-4">
								<span className="text-sm font-medium text-gray-600 dark:text-gray-400">
									Theme
								</span>
								<ThemeToggle />
							</div>

							{!isAuthenticated && (
								<Link
									to="/login"
									onClick={closeMobileMenu}
									className="flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-primary dark:bg-secondary text-white dark:text-surface-dark hover:bg-primary-dark dark:hover:bg-secondary-dark transition-colors font-medium"
								>
									<span>Login</span>
								</Link>
							)}
						</li>
					</ul>
				</div>
			</div>
		</nav>
	)
}

export default Navbar
