import { useState } from "react"
import {
	CalendarIcon,
	ClockIcon,
	UserGroupIcon,
	SparklesIcon,
} from "@heroicons/react/24/outline"

function BookingForm({ availableTimes, dispatch, submitForm }) {
	const [formData, setFormData] = useState({
		date: "",
		time: "",
		guests: "",
		occasion: "",
		name: "",
		email: "",
		phone: "",
		specialRequests: "",
	})

	const [errors, setErrors] = useState({})

	const validateForm = () => {
		const newErrors = {}

		if (!formData.date) newErrors.date = "Please select a date"
		if (!formData.time) newErrors.time = "Please select a time"
		if (!formData.guests) newErrors.guests = "Please enter number of guests"
		if (formData.guests < 1 || formData.guests > 10) {
			newErrors.guests = "Guests must be between 1 and 10"
		}
		if (!formData.occasion) newErrors.occasion = "Please select an occasion"
		if (!formData.name) newErrors.name = "Please enter your name"
		if (!formData.email) {
			newErrors.email = "Please enter your email"
		} else if (!/\S+@\S+\.\S+/.test(formData.email)) {
			newErrors.email = "Please enter a valid email"
		}
		if (!formData.phone) newErrors.phone = "Please enter your phone number"

		setErrors(newErrors)
		return Object.keys(newErrors).length === 0
	}

	const handleSubmit = (e) => {
		e.preventDefault()
		if (validateForm()) {
			submitForm(formData)
		}
	}

	const handleChange = (e) => {
		const { name, value } = e.target
		setFormData((prev) => ({ ...prev, [name]: value }))

		// Clear error when user starts typing
		if (errors[name]) {
			setErrors((prev) => ({ ...prev, [name]: "" }))
		}
	}

	const handleDateChange = (e) => {
		handleChange(e)
		dispatch({ type: "UPDATE_TIMES", payload: new Date(e.target.value) })
	}

	// Get minimum date (today)
	const today = new Date().toISOString().split("T")[0]

	return (
		<form onSubmit={handleSubmit} className="space-y-6">
			{/* Date & Time Row */}
			<div className="grid md:grid-cols-2 gap-6">
				{/* Date */}
				<div>
					<label
						htmlFor="date"
						className="flex items-center gap-2 text-sm font-semibold text-surface-dark dark:text-white mb-2"
					>
						<CalendarIcon className="w-5 h-5 text-primary dark:text-secondary" />
						Select Date
					</label>
					<input
						type="date"
						id="date"
						name="date"
						value={formData.date}
						onChange={handleDateChange}
						min={today}
						className={`input-field ${
							errors.date ? "ring-2 ring-red-500" : ""
						}`}
						required
					/>
					{errors.date && (
						<p className="text-red-500 dark:text-red-400 text-sm mt-1">{errors.date}</p>
					)}
				</div>

				{/* Time */}
				<div>
					<label
						htmlFor="time"
						className="flex items-center gap-2 text-sm font-semibold text-surface-dark dark:text-white mb-2"
					>
						<ClockIcon className="w-5 h-5 text-primary dark:text-secondary" />
						Select Time
					</label>
					<select
						id="time"
						name="time"
						value={formData.time}
						onChange={handleChange}
						className={`input-field ${
							errors.time ? "ring-2 ring-red-500" : ""
						}`}
						required
					>
						<option value="">Choose a time</option>
						{availableTimes.map((time) => (
							<option key={time} value={time}>
								{time}
							</option>
						))}
					</select>
					{errors.time && (
						<p className="text-red-500 dark:text-red-400 text-sm mt-1">{errors.time}</p>
					)}
				</div>
			</div>

			{/* Guests & Occasion Row */}
			<div className="grid md:grid-cols-2 gap-6">
				{/* Guests */}
				<div>
					<label
						htmlFor="guests"
						className="flex items-center gap-2 text-sm font-semibold text-surface-dark dark:text-white mb-2"
					>
						<UserGroupIcon className="w-5 h-5 text-primary dark:text-secondary" />
						Number of Guests
					</label>
					<input
						type="number"
						id="guests"
						name="guests"
						value={formData.guests}
						onChange={handleChange}
						min="1"
						max="10"
						placeholder="1-10 guests"
						className={`input-field ${
							errors.guests ? "ring-2 ring-red-500" : ""
						}`}
						required
					/>
					{errors.guests && (
						<p className="text-red-500 dark:text-red-400 text-sm mt-1">{errors.guests}</p>
					)}
				</div>

				{/* Occasion */}
				<div>
					<label
						htmlFor="occasion"
						className="flex items-center gap-2 text-sm font-semibold text-surface-dark dark:text-white mb-2"
					>
						<SparklesIcon className="w-5 h-5 text-primary dark:text-secondary" />
						Occasion
					</label>
					<select
						id="occasion"
						name="occasion"
						value={formData.occasion}
						onChange={handleChange}
						className={`input-field ${
							errors.occasion ? "ring-2 ring-red-500" : ""
						}`}
						required
					>
						<option value="">Select an occasion</option>
						<option value="Birthday">Birthday</option>
						<option value="Anniversary">Anniversary</option>
						<option value="Date Night">Date Night</option>
						<option value="Business Meal">Business Meal</option>
						<option value="Other">Other</option>
					</select>
					{errors.occasion && (
						<p className="text-red-500 dark:text-red-400 text-sm mt-1">{errors.occasion}</p>
					)}
				</div>
			</div>

			{/* Divider */}
			<div className="border-t border-gray-200 dark:border-gray-700 pt-6">
				<h3 className="text-lg font-semibold text-surface-dark dark:text-white mb-4">
					Contact Information
				</h3>
			</div>

			{/* Name */}
			<div>
				<label
					htmlFor="name"
					className="block text-sm font-semibold text-surface-dark dark:text-white mb-2"
				>
					Full Name
				</label>
				<input
					type="text"
					id="name"
					name="name"
					value={formData.name}
					onChange={handleChange}
					placeholder="John Doe"
					className={`input-field ${errors.name ? "ring-2 ring-red-500" : ""}`}
					required
				/>
				{errors.name && (
					<p className="text-red-500 dark:text-red-400 text-sm mt-1">{errors.name}</p>
				)}
			</div>

			{/* Email & Phone Row */}
			<div className="grid md:grid-cols-2 gap-6">
				{/* Email */}
				<div>
					<label
						htmlFor="email"
						className="block text-sm font-semibold text-surface-dark dark:text-white mb-2"
					>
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
						required
					/>
					{errors.email && (
						<p className="text-red-500 dark:text-red-400 text-sm mt-1">{errors.email}</p>
					)}
				</div>

				{/* Phone */}
				<div>
					<label
						htmlFor="phone"
						className="block text-sm font-semibold text-surface-dark dark:text-white mb-2"
					>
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
						required
					/>
					{errors.phone && (
						<p className="text-red-500 dark:text-red-400 text-sm mt-1">{errors.phone}</p>
					)}
				</div>
			</div>

			{/* Special Requests */}
			<div>
				<label
					htmlFor="specialRequests"
					className="block text-sm font-semibold text-surface-dark dark:text-white mb-2"
				>
					Special Requests (Optional)
				</label>
				<textarea
					id="specialRequests"
					name="specialRequests"
					value={formData.specialRequests}
					onChange={handleChange}
					rows="3"
					placeholder="Any dietary restrictions or special requests..."
					className="input-field resize-none"
				/>
			</div>

			{/* Submit Button */}
			<button
				type="submit"
				className="w-full btn-secondary text-lg py-4"
				aria-label="Submit reservation"
			>
				Make Your Reservation
			</button>
		</form>
	)
}

export default BookingForm
