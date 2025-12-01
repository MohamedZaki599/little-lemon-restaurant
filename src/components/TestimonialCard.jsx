import { StarIcon } from '@heroicons/react/24/solid'

function TestimonialCard({ testimonial }) {
  return (
    <article className="bg-white dark:bg-gray-700 rounded-2xl p-6 shadow-lg hover:shadow-xl 
                      transition-shadow duration-300 animate-fade-in">
      {/* Rating */}
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <StarIcon
            key={i}
            className={`w-5 h-5 ${
              i < testimonial.rating ? 'text-secondary' : 'text-gray-200 dark:text-gray-500'
            }`}
          />
        ))}
      </div>

      {/* Quote */}
      <blockquote className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6 italic">
        "{testimonial.text}"
      </blockquote>

      {/* Author */}
      <div className="flex items-center gap-4">
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          className="w-12 h-12 rounded-full object-cover ring-2 ring-secondary/20 dark:ring-secondary/40"
        />
        <div>
          <p className="font-semibold text-surface-dark dark:text-white">{testimonial.name}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">{testimonial.role}</p>
        </div>
      </div>
    </article>
  )
}

export default TestimonialCard

