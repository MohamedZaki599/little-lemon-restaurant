import { ShoppingBagIcon } from '@heroicons/react/24/outline'

function MenuCard({ dish, onOrder }) {
  return (
    <article className="card group animate-fade-in">
      {/* Image */}
      <div className="relative overflow-hidden">
        <img
          src={dish.image}
          alt={dish.title}
          className="w-full h-56 object-cover transition-transform duration-500 
                   group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent 
                      opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Content */}
      <div className="p-6 bg-accent-peach/30 dark:bg-gray-700/50">
        <div className="flex items-start justify-between gap-4 mb-3">
          <h3 className="text-xl font-semibold text-surface-dark dark:text-white" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            {dish.title}
          </h3>
          <span className="text-lg font-bold text-accent-coral dark:text-secondary whitespace-nowrap">
            ${dish.price.toFixed(2)}
          </span>
        </div>
        
        <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6 line-clamp-3">
          {dish.description}
        </p>

        <button
          onClick={() => onOrder(dish.id)}
          className="w-full btn-secondary flex items-center justify-center gap-2
                   group-hover:bg-primary-dark"
        >
          <ShoppingBagIcon className="w-5 h-5" />
          <span>Order Now</span>
        </button>
      </div>
    </article>
  )
}

export default MenuCard

