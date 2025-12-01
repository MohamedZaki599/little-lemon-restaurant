import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import toast from "react-hot-toast"
import { useAuth } from "../context/AuthContext"
import {
	UserIcon,
	EnvelopeIcon,
	LockClosedIcon,
	EyeIcon,
	EyeSlashIcon,
	PhoneIcon,
} from "@heroicons/react/24/outline"

function SignUp() {
	const navigate = useNavigate()
	const { signup } = useAuth()
	const [showPassword, setShowPassword] = useState(false)
	const [showConfirmPassword, setShowConfirmPassword] = useState(false)
	const [formData, setFormData] = useState({
		firstName: "",
		lastName: "",
		email: "",
		phone: "",
		password: "",
		confirmPassword: "",
		agreeToTerms: false,
	})
	const [errors, setErrors] = useState({})

	const validateForm = () => {
		const newErrors = {}

		if (!formData.firstName.trim()) {
			newErrors.firstName = "First name is required"
		}

		if (!formData.lastName.trim()) {
			newErrors.lastName = "Last name is required"
		}

		if (!formData.email) {
			newErrors.email = "Email is required"
		} else if (!/\S+@\S+\.\S+/.test(formData.email)) {
			newErrors.email = "Email is invalid"
		}

		if (!formData.phone) {
			newErrors.phone = "Phone number is required"
		}

		if (!formData.password) {
			newErrors.password = "Password is required"
		} else if (formData.password.length < 6) {
			newErrors.password = "Password must be at least 6 characters"
		}

		if (!formData.confirmPassword) {
			newErrors.confirmPassword = "Please confirm your password"
		} else if (formData.password !== formData.confirmPassword) {
			newErrors.confirmPassword = "Passwords do not match"
		}

		if (!formData.agreeToTerms) {
			newErrors.agreeToTerms = "You must agree to the terms and conditions"
		}

		setErrors(newErrors)
		return Object.keys(newErrors).length === 0
	}

	const handleSubmit = (e) => {
		e.preventDefault()
		if (validateForm()) {
			const loadingToast = toast.loading("Creating your account...")

			// Simulate API call
			setTimeout(() => {
				toast.dismiss(loadingToast)

				const userData = {
					id: Date.now(),
					firstName: formData.firstName,
					lastName: formData.lastName,
					email: formData.email,
					phone: formData.phone,
					name: `${formData.firstName} ${formData.lastName}`,
					avatar: formData.firstName.charAt(0).toUpperCase(),
				}

				signup(userData)

				toast.success(
					<div>
						<div className="font-bold mb-1">Welcome to Little Lemon! 🎉</div>
						<div className="text-sm">Your account has been created</div>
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

	return (
		<div className="min-h-screen bg-surface-light dark:bg-gray-900 py-16">
			<div className="container mx-auto px-4 lg:px-8 max-w-2xl">
				{/* Logo */}
				<div className="text-center mb-8">
					<Link to="/">
						<img
							src="/Logo.svg"
							alt="Little Lemon"
							className="h-16 mx-auto mb-4 dark:brightness-0 dark:invert"
						/>
					</Link>
					<h1
						className="text-3xl font-bold text-surface-dark dark:text-white mb-2"
						style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
					>
						Create Your Account
					</h1>
					<p className="text-gray-600 dark:text-gray-400">
						Join Little Lemon and start ordering delicious food!
					</p>
				</div>

				{/* Sign Up Form */}
				<div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 animate-slide-up">
					<form onSubmit={handleSubmit} className="space-y-6">
						{/* Name Row */}
						<div className="grid md:grid-cols-2 gap-6">
							{/* First Name */}
							<div>
								<label
									htmlFor="firstName"
									className="flex items-center gap-2 text-sm font-semibold text-surface-dark dark:text-white mb-2"
								>
									<UserIcon className="w-5 h-5 text-primary dark:text-secondary" />
									First Name
								</label>
								<input
									type="text"
									id="firstName"
									name="firstName"
									value={formData.firstName}
									onChange={handleChange}
									placeholder="John"
									className={`input-field ${
										errors.firstName ? "ring-2 ring-red-500" : ""
									}`}
								/>
								{errors.firstName && (
									<p className="text-red-500 dark:text-red-400 text-sm mt-1">
										{errors.firstName}
									</p>
								)}
							</div>

							{/* Last Name */}
							<div>
								<label
									htmlFor="lastName"
									className="block text-sm font-semibold text-surface-dark dark:text-white mb-2"
								>
									Last Name
								</label>
								<input
									type="text"
									id="lastName"
									name="lastName"
									value={formData.lastName}
									onChange={handleChange}
									placeholder="Doe"
									className={`input-field ${
										errors.lastName ? "ring-2 ring-red-500" : ""
									}`}
								/>
								{errors.lastName && (
									<p className="text-red-500 dark:text-red-400 text-sm mt-1">
										{errors.lastName}
									</p>
								)}
							</div>
						</div>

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
								<p className="text-red-500 dark:text-red-400 text-sm mt-1">
									{errors.email}
								</p>
							)}
						</div>

						{/* Phone */}
						<div>
							<label
								htmlFor="phone"
								className="flex items-center gap-2 text-sm font-semibold text-surface-dark dark:text-white mb-2"
							>
								<PhoneIcon className="w-5 h-5 text-primary dark:text-secondary" />
								Phone Number
							</label>
							<input
								type="tel"
								id="phone"
								name="phone"
								value={formData.phone}
								onChange={handleChange}
								placeholder="(123) 456-7890"
								className={`input-field ${
									errors.phone ? "ring-2 ring-red-500" : ""
								}`}
							/>
							{errors.phone && (
								<p className="text-red-500 dark:text-red-400 text-sm mt-1">
									{errors.phone}
								</p>
							)}
						</div>

						{/* Password Row */}
						<div className="grid md:grid-cols-2 gap-6">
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
									<p className="text-red-500 dark:text-red-400 text-sm mt-1">
										{errors.password}
									</p>
								)}
							</div>

							{/* Confirm Password */}
							<div>
								<label
									htmlFor="confirmPassword"
									className="flex items-center gap-2 text-sm font-semibold text-surface-dark dark:text-white mb-2"
								>
									<LockClosedIcon className="w-5 h-5 text-primary dark:text-secondary" />
									Confirm Password
								</label>
								<div className="relative">
									<input
										type={showConfirmPassword ? "text" : "password"}
										id="confirmPassword"
										name="confirmPassword"
										value={formData.confirmPassword}
										onChange={handleChange}
										placeholder="••••••••"
										className={`input-field pr-12 ${
											errors.confirmPassword ? "ring-2 ring-red-500" : ""
										}`}
									/>
									<button
										type="button"
										onClick={() => setShowConfirmPassword(!showConfirmPassword)}
										className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
									>
										{showConfirmPassword ? (
											<EyeSlashIcon className="w-5 h-5" />
										) : (
											<EyeIcon className="w-5 h-5" />
										)}
									</button>
								</div>
								{errors.confirmPassword && (
									<p className="text-red-500 dark:text-red-400 text-sm mt-1">
										{errors.confirmPassword}
									</p>
								)}
							</div>
						</div>

						{/* Terms and Conditions */}
						<div>
							<label className="flex items-start gap-3 cursor-pointer">
								<input
									type="checkbox"
									name="agreeToTerms"
									checked={formData.agreeToTerms}
									onChange={handleChange}
									className="mt-1 w-4 h-4 text-primary dark:text-secondary rounded focus:ring-2 focus:ring-primary dark:focus:ring-secondary"
								/>
								<span className="text-sm text-gray-600 dark:text-gray-400">
									I agree to the{" "}
									<Link
										to="#"
										className="text-primary dark:text-secondary hover:underline font-semibold"
									>
										Terms and Conditions
									</Link>{" "}
									and{" "}
									<Link
										to="#"
										className="text-primary dark:text-secondary hover:underline font-semibold"
									>
										Privacy Policy
									</Link>
								</span>
							</label>
							{errors.agreeToTerms && (
								<p className="text-red-500 dark:text-red-400 text-sm mt-1">
									{errors.agreeToTerms}
								</p>
							)}
						</div>

						{/* Submit Button */}
						<button type="submit" className="w-full btn-primary text-lg py-4">
							Create Account
						</button>
					</form>

					{/* Login Link */}
					<div className="mt-6 text-center">
						<p className="text-gray-600 dark:text-gray-400">
							Already have an account?{" "}
							<Link
								to="/login"
								className="text-primary dark:text-secondary hover:text-primary-dark dark:hover:text-secondary-dark font-semibold"
							>
								Sign in
							</Link>
						</p>
					</div>
				</div>
			</div>
		</div>
	)
}

export default SignUp

