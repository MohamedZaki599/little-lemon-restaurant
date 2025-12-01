import { Link } from 'react-router-dom'
import { HomeIcon, ArrowLeftIcon } from '@heroicons/react/24/outline'

function NotFound() {
  return (
    <div className="min-h-screen bg-surface-light dark:bg-gray-900 flex items-center justify-center py-16">
      <div className="container mx-auto px-4 lg:px-8 text-center">
        {/* 404 Illustration */}
        <div className="mb-8 animate-fade-in">
          <div className="text-9xl font-bold text-primary/20 dark:text-secondary/20" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            404
          </div>
          <div className="text-6xl -mt-8">🍋</div>
        </div>

        {/* Content */}
        <div className="max-w-lg mx-auto animate-slide-up">
          <h1 className="text-3xl lg:text-4xl font-bold text-surface-dark dark:text-white mb-4" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Oops! Page Not Found
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
            Looks like this page got lost in the kitchen. Don't worry, 
            our delicious menu is still waiting for you!
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/" 
              className="btn-primary inline-flex items-center justify-center gap-2"
            >
              <HomeIcon className="w-5 h-5" />
              Back to Home
            </Link>
            <button 
              onClick={() => window.history.back()}
              className="btn-secondary inline-flex items-center justify-center gap-2"
            >
              <ArrowLeftIcon className="w-5 h-5" />
              Go Back
            </button>
          </div>
        </div>

        {/* Quick Links */}
        <div className="mt-16 animate-fade-in" style={{ animationDelay: '200ms' }}>
          <p className="text-gray-500 dark:text-gray-400 mb-4">Or check out these pages:</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/menu" className="text-primary dark:text-secondary hover:text-primary-dark dark:hover:text-secondary-dark font-medium">
              Our Menu
            </Link>
            <span className="text-gray-300 dark:text-gray-600">•</span>
            <Link to="/booking" className="text-primary dark:text-secondary hover:text-primary-dark dark:hover:text-secondary-dark font-medium">
              Reservations
            </Link>
            <span className="text-gray-300 dark:text-gray-600">•</span>
            <Link to="/about" className="text-primary dark:text-secondary hover:text-primary-dark dark:hover:text-secondary-dark font-medium">
              About Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NotFound

