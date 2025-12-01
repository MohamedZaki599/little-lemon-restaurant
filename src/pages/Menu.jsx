import { useState } from "react"
import { useNavigate } from "react-router-dom"
import toast from "react-hot-toast"
import { useAuth } from "../context/AuthContext"
import MenuCard from "../components/MenuCard"
import recipes from "../data/recipes"

function Menu() {
	const { isAuthenticated } = useAuth()
	const navigate = useNavigate()
	const [orderItems, setOrderItems] = useState([])

	const handleOrder = (id) => {
		if (!isAuthenticated) {
			toast.error(
				<div>
					<div className="font-bold mb-1">Please login to order</div>
					<div className="text-sm">Create an account or sign in to place orders</div>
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
		setOrderItems((prev) => [...prev, dish])

		// Show success toast
		toast.success(
			<div>
				<strong>{dish.title}</strong> added to your order!
			</div>,
			{
				icon: "🛒",
				duration: 2000,
			}
		)
	}

  return (
    <div className="min-h-screen bg-surface-light dark:bg-gray-900">
      {/* Page Header */}
      <section className="bg-primary dark:bg-gray-800 py-16">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-secondary mb-4" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Our Menu
          </h1>
          <p className="text-lg text-gray-300 dark:text-gray-400 max-w-2xl mx-auto">
            Explore our carefully crafted selection of Mediterranean dishes, 
            made with the freshest ingredients and traditional recipes.
          </p>
        </div>
      </section>

      {/* Menu Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Order Summary */}
          {orderItems.length > 0 && (
            <div className="mb-8 p-4 bg-secondary/20 dark:bg-secondary/30 rounded-xl border border-secondary">
              <p className="font-semibold text-primary dark:text-secondary">
                🛒 Your Order: {orderItems.length} item(s) - 
                Total: ${orderItems.reduce((sum, item) => sum + item.price, 0).toFixed(2)}
              </p>
            </div>
          )}

          {/* Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recipes.map((dish, index) => (
              <div 
                key={dish.id}
                style={{ animationDelay: `${index * 100}ms` }}
                className="animate-slide-up"
              >
                <MenuCard dish={dish} onOrder={handleOrder} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Menu

