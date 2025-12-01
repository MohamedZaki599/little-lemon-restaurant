function Button({
	children,
	variant = "primary",
	size = "md",
	className = "",
	...props
}) {
	const baseStyles =
		"font-semibold rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 active:scale-95 inline-flex items-center justify-center gap-2"

	const variants = {
		primary:
			"bg-secondary text-surface-dark hover:bg-secondary-dark focus:ring-secondary",
		secondary: "bg-primary text-white hover:bg-primary-dark focus:ring-primary",
		outline:
			"border-2 border-primary text-primary hover:bg-primary hover:text-white focus:ring-primary",
		ghost: "text-primary hover:bg-primary/10 focus:ring-primary",
	}

	const sizes = {
		sm: "py-2 px-4 text-sm",
		md: "py-3 px-6 text-base",
		lg: "py-4 px-8 text-lg",
	}

	return (
		<button
			className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
			{...props}
		>
			{children}
		</button>
	)
}

export default Button
