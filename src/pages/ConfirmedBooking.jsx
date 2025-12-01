import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CheckCircleIcon, CalendarIcon, ClockIcon, UserGroupIcon } from '@heroicons/react/24/solid'

function ConfirmedBooking() {
  const navigate = useNavigate()
  const [bookingData, setBookingData] = useState(null)

  useEffect(() => {
    const data = sessionStorage.getItem('bookingData')
    if (data) {
      setBookingData(JSON.parse(data))
    } else {
      // Redirect to booking page if no data
      navigate('/booking')
    }
  }, [navigate])

  if (!bookingData) {
    return null
  }

  return (
    <div className="min-h-screen bg-surface-light dark:bg-gray-900 py-16">
      <div className="container mx-auto px-4 lg:px-8 max-w-2xl">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 text-center animate-scale-in">
          {/* Success Icon */}
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
              <CheckCircleIcon className="w-12 h-12 text-green-500 dark:text-green-400" />
            </div>
          </div>

          {/* Title */}
          <h1 className="text-3xl lg:text-4xl font-bold text-surface-dark dark:text-white mb-4" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Reservation Confirmed!
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
            Thank you, <span className="font-semibold text-primary dark:text-secondary">{bookingData.name}</span>! 
            Your table has been reserved at Little Lemon.
          </p>

          {/* Booking Details */}
          <div className="bg-surface-light dark:bg-gray-700 rounded-xl p-6 mb-8">
            <h2 className="text-xl font-semibold text-surface-dark dark:text-white mb-4">
              Reservation Details
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
              <div className="flex items-center gap-3">
                <CalendarIcon className="w-6 h-6 text-primary dark:text-secondary" />
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Date</p>
                  <p className="font-semibold dark:text-white">{new Date(bookingData.date).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <ClockIcon className="w-6 h-6 text-primary dark:text-secondary" />
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Time</p>
                  <p className="font-semibold dark:text-white">{bookingData.time}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <UserGroupIcon className="w-6 h-6 text-primary dark:text-secondary" />
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Guests</p>
                  <p className="font-semibold dark:text-white">{bookingData.guests} {bookingData.guests === 1 ? 'person' : 'people'}</p>
                </div>
              </div>
            </div>

            {bookingData.occasion && (
              <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-600">
                <p className="text-sm text-gray-500 dark:text-gray-400">Occasion</p>
                <p className="font-semibold dark:text-white">{bookingData.occasion}</p>
              </div>
            )}

            {bookingData.specialRequests && (
              <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-600">
                <p className="text-sm text-gray-500 dark:text-gray-400">Special Requests</p>
                <p className="font-semibold dark:text-white">{bookingData.specialRequests}</p>
              </div>
            )}
          </div>

          {/* Confirmation Message */}
          <div className="bg-secondary/10 dark:bg-secondary/20 border border-secondary rounded-xl p-4 mb-8">
            <p className="text-primary dark:text-secondary">
              A confirmation email has been sent to <strong>{bookingData.email}</strong>
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/" className="btn-primary">
              Back to Home
            </Link>
            <Link to="/menu" className="btn-secondary">
              View Our Menu
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ConfirmedBooking

