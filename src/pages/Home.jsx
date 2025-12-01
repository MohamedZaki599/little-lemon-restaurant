import { Link, useNavigate } from "react-router-dom"
import toast from "react-hot-toast"
import { useAuth } from "../context/AuthContext"
import Hero from "../components/Hero"
import MenuCard from "../components/MenuCard"
import TestimonialCard from "../components/TestimonialCard"
import recipes from "../data/recipes"
import testimonials from "../data/testimonials"

function Home() {
	const { isAuthenticated } = useAuth()
	const navigate = useNavigate()
	const featuredDishes = recipes.slice(0, 3)

	const handleOrder = (id) => {
		if (!isAuthenticated) {
			toast.error(
				<div>
					<div className="font-bold mb-1">Please login to order</div>
					<div className="text-sm">You need to have an account to place orders</div>
				</div>,
				{
					icon: "🔒",
					duration: 4000,
				}
			)
			setTimeout(() => navigate("/login"), 1000)
			return
		}

		const dish = recipes.find((r) => r.id === id)

		toast.success(
			<div>
				<strong>{dish.title}</strong> added to cart!
				<div className="text-sm mt-1">
					Go to{" "}
					<Link to="/order" className="underline font-bold">
						Order Online
					</Link>{" "}
					to checkout
				</div>
			</div>,
			{
				icon: "🛒",
				duration: 3000,
			}
		)
	}

  return (
    <div>
      {/* Hero Section */}
      <Hero />

      {/* Featured Dishes Section */}
      <section className="py-20 bg-surface-light dark:bg-gray-900">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-12">
            <div>
              <h2 className="section-title">This Week's Specials!</h2>
              <p className="section-subtitle">
                Discover our chef's carefully curated selection of Mediterranean delights
              </p>
            </div>
            <Link to="/menu" className="btn-primary whitespace-nowrap self-start">
              View Full Menu
            </Link>
          </div>

          {/* Dishes Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 animate-stagger">
            {featuredDishes.map((dish) => (
              <MenuCard key={dish.id} dish={dish} onOrder={handleOrder} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="section-title">What Our Guests Say</h2>
            <p className="section-subtitle mx-auto">
              Don't just take our word for it – hear from our happy customers
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 animate-stagger">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-20 bg-primary dark:bg-gray-900 text-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="space-y-6">
              <h2 className="text-4xl lg:text-5xl font-bold text-secondary" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                Little Lemon
              </h2>
              <h3 className="text-2xl text-gray-200 dark:text-gray-300" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Chicago</h3>
              <p className="text-lg text-gray-300 leading-relaxed">
                Little Lemon is a charming neighborhood bistro that serves simple food 
                and classic cocktails in a lively but casual environment. The restaurant 
                features a locally-sourced menu with daily specials.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                Based in Chicago, Illinois, Little Lemon is owned by two Italian brothers, 
                Mario and Adrian, who moved to the United States to pursue their shared 
                dream of owning a restaurant.
              </p>
              <Link to="/about" className="btn-primary inline-block">
                Learn More About Us
              </Link>
            </div>

            {/* Images */}
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400"
                  alt="Restaurant interior"
                  className="rounded-2xl shadow-xl w-full h-64 object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400"
                  alt="Chef preparing food"
                  className="rounded-2xl shadow-xl w-full h-64 object-cover mt-8"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home

