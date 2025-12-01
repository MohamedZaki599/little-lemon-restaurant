import { Link } from "react-router-dom"
import food from "../assets/restauranfood.jpg"

function Hero() {
	return (
		<section className="bg-primary relative overflow-hidden">
			{/* Decorative background pattern */}
			<div className="absolute inset-0 opacity-5">
				<div className="absolute top-10 left-10 w-64 h-64 rounded-full bg-secondary blur-3xl" />
				<div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-accent-coral blur-3xl" />
			</div>

			<div className="container mx-auto px-4 lg:px-8 py-16 lg:py-24">
				<div className="grid lg:grid-cols-2 gap-12 items-center">
					{/* Content */}
					<div className="text-white space-y-6 animate-fade-in">
						<h1 className="text-5xl lg:text-7xl font-display font-bold text-secondary">
							Little Lemon
						</h1>
						<h2 className="text-2xl lg:text-3xl font-display text-gray-200">
							Chicago
						</h2>
						<p className="text-lg lg:text-xl text-gray-300 leading-relaxed max-w-lg">
							We are a family owned Mediterranean restaurant, focused on
							traditional recipes served with a modern twist.
						</p>
						<Link to="/booking" className="btn-primary inline-block text-lg">
							Reserve a Table
						</Link>
					</div>

					{/* Image */}
					<div className="relative animate-slide-up lg:justify-self-end">
						<div className="relative z-10">
							<img
								src={food}
								alt="Delicious Mediterranean food at Little Lemon"
								className="w-full max-w-md mx-auto lg:max-w-lg rounded-3xl shadow-2xl
                         object-cover aspect-[4/5]"
							/>
						</div>
						{/* Decorative elements */}
						<div className="absolute -bottom-4 -right-4 w-full h-full bg-secondary/20 rounded-3xl -z-0" />
						<div className="absolute -top-4 -left-4 w-24 h-24 bg-accent-coral/30 rounded-full blur-xl" />
					</div>
				</div>
			</div>
		</section>
	)
}

export default Hero
