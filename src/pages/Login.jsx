import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import toast from "react-hot-toast"
import { useAuth } from "../context/AuthContext"
import {
	EnvelopeIcon,
	LockClosedIcon,
	EyeIcon,
	EyeSlashIcon,
} from "@heroicons/react/24/outline"

function Login() {
	const navigate = useNavigate()
	const { login } = useAuth()
	const [showPassword, setShowPassword] = useState(false)
	const [formData, setFormData] = useState({
		email: "",
		password: "",
		rememberMe: false,
	})
	const [errors, setErrors] = useState({})

	const validateForm = () => {
		const newErrors = {}

		if (!formData.email) {
			newErrors.email = "Email is required"
		} else if (!/\S+@\S+\.\S+/.test(formData.email)) {
			newErrors.email = "Email is invalid"
		}

		if (!formData.password) {
			newErrors.password = "Password is required"
		} else if (formData.password.length < 6) {
			newErrors.password = "Password must be at least 6 characters"
		}

		setErrors(newErrors)
		return Object.keys(newErrors).length === 0
	}

	const handleSubmit = (e) => {
		e.preventDefault()
		if (validateForm()) {
			// Show loading toast
			const loadingToast = toast.loading("Signing in...")

			// Simulate API call
			setTimeout(() => {
				toast.dismiss(loadingToast)

				// Create user object
				const userData = {
					id: Date.now(),
					email: formData.email,
					name: formData.email.split("@")[0],
					avatar: formData.email.charAt(0).toUpperCase(),
				}

				login(userData)

				toast.success(
					<div>
						<div className="font-bold mb-1">Welcome back! 👋</div>
						<div className="text-sm">{formData.email}</div>
					</div>,
					{
						duration: 3000,
					}
				)

				navigate("/")
			}, 1000)
		}
	}

	const handleChange = (e) => {
		const { name, value, type, checked } = e.target
		setFormData((prev) => ({
			...prev,
			[name]: type === "checkbox" ? checked : value,
		}))

		if (errors[name]) {
			setErrors((prev) => ({ ...prev, [name]: "" }))
		}
	}

	const handleGoogleLogin = () => {
		toast("Google login integration coming soon!", {
			icon: "🔐",
			duration: 2000,
		})
	}

	const handleFacebookLogin = () => {
		toast("Facebook login integration coming soon!", {
			icon: "🔐",
			duration: 2000,
		})
	}

	return (
		<div className="min-h-screen bg-surface-light dark:bg-gray-900 py-16">
			<div className="container mx-auto px-4 lg:px-8 max-w-md">
				{/* Logo */}
				<div className="text-center mb-8">
					<Link to="/">
						<img
							src="/Logo.svg"
							alt="Little Lemon"
							className="h-16 mx-auto mb-4 dark:brightness-0 dark:invert"
						/>
					</Link>
					<h1 className="text-3xl font-bold text-surface-dark dark:text-white mb-2" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
						Welcome Back
					</h1>
					<p className="text-gray-600 dark:text-gray-400">
						Sign in to your Little Lemon account
					</p>
				</div>

				{/* Login Form */}
				<div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 animate-slide-up">
					<form onSubmit={handleSubmit} className="space-y-6">
						{/* Email */}
						<div>
							<label
								htmlFor="email"
								className="flex items-center gap-2 text-sm font-semibold text-surface-dark dark:text-white mb-2"
							>
								<EnvelopeIcon className="w-5 h-5 text-primary dark:text-secondary" />
								Email Address
							</label>
							<input
								type="email"
								id="email"
								name="email"
								value={formData.email}
								onChange={handleChange}
								placeholder="john@example.com"
								className={`input-field ${
									errors.email ? "ring-2 ring-red-500" : ""
								}`}
							/>
							{errors.email && (
								<p className="text-red-500 dark:text-red-400 text-sm mt-1">{errors.email}</p>
							)}
						</div>

						{/* Password */}
						<div>
							<label
								htmlFor="password"
								className="flex items-center gap-2 text-sm font-semibold text-surface-dark dark:text-white mb-2"
							>
								<LockClosedIcon className="w-5 h-5 text-primary dark:text-secondary" />
								Password
							</label>
							<div className="relative">
								<input
									type={showPassword ? "text" : "password"}
									id="password"
									name="password"
									value={formData.password}
									onChange={handleChange}
									placeholder="••••••••"
									className={`input-field pr-12 ${
										errors.password ? "ring-2 ring-red-500" : ""
									}`}
								/>
								<button
									type="button"
									onClick={() => setShowPassword(!showPassword)}
									className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
								>
									{showPassword ? (
										<EyeSlashIcon className="w-5 h-5" />
									) : (
										<EyeIcon className="w-5 h-5" />
									)}
								</button>
							</div>
							{errors.password && (
								<p className="text-red-500 dark:text-red-400 text-sm mt-1">{errors.password}</p>
							)}
						</div>

						{/* Remember Me & Forgot Password */}
						<div className="flex items-center justify-between">
							<label className="flex items-center gap-2 cursor-pointer">
								<input
									type="checkbox"
									name="rememberMe"
									checked={formData.rememberMe}
									onChange={handleChange}
									className="w-4 h-4 text-primary dark:text-secondary rounded focus:ring-2 focus:ring-primary dark:focus:ring-secondary"
								/>
								<span className="text-sm text-gray-600 dark:text-gray-400">
									Remember me
								</span>
							</label>
							<Link
								to="#"
								className="text-sm text-primary dark:text-secondary hover:text-primary-dark dark:hover:text-secondary-dark"
							>
								Forgot password?
							</Link>
						</div>

						{/* Submit Button */}
						<button type="submit" className="w-full btn-primary text-lg py-3">
							Sign In
						</button>

						{/* Divider */}
						<div className="relative">
							<div className="absolute inset-0 flex items-center">
								<div className="w-full border-t border-gray-300 dark:border-gray-700"></div>
							</div>
							<div className="relative flex justify-center text-sm">
								<span className="px-2 bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400">
									Or continue with
								</span>
							</div>
						</div>

						{/* Social Login Buttons */}
						<div className="grid grid-cols-2 gap-4">
							<button
								type="button"
								onClick={handleGoogleLogin}
								className="flex items-center justify-center gap-2 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
							>
								<svg className="w-5 h-5" viewBox="0 0 24 24">
									<path
										fill="#4285F4"
										d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
									/>
									<path
										fill="#34A853"
										d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
									/>
									<path
										fill="#FBBC05"
										d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
									/>
									<path
										fill="#EA4335"
										d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
									/>
								</svg>
								<span className="text-sm font-medium text-gray-700 dark:text-gray-300">
									Google
								</span>
							</button>

							<button
								type="button"
								onClick={handleFacebookLogin}
								className="flex items-center justify-center gap-2 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
							>
								<svg className="w-5 h-5" fill="#1877F2" viewBox="0 0 24 24">
									<path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
								</svg>
								<span className="text-sm font-medium text-gray-700 dark:text-gray-300">
									Facebook
								</span>
							</button>
						</div>
					</form>

					{/* Sign Up Link */}
					<div className="mt-6 text-center">
						<p className="text-gray-600 dark:text-gray-400">
							Don't have an account?{" "}
							<Link
								to="/signup"
								className="text-primary dark:text-secondary hover:text-primary-dark dark:hover:text-secondary-dark font-semibold"
							>
								Sign up
							</Link>
						</p>
					</div>
				</div>
			</div>
		</div>
	)
}

export default Login

