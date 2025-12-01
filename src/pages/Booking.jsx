import { useReducer, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import toast from "react-hot-toast"
import { useAuth } from "../context/AuthContext"
import { getStorageItem, setStorageItem } from "../utils/storage"
import BookingForm from "../components/BookingForm"

// Seed random function for generating available times
const seedRandom = function (seed) {
  var m = 2 ** 35 - 31
  var a = 185852
  var s = seed % m
  return function () {
    return (s = ((s * a) % m) / m)
  }
}

// Fetch available times based on date
const fetchAPI = function (date) {
  let result = []
  let random = seedRandom(date.getDate())

  for (let i = 17; i <= 22; i++) {
    if (random() < 0.5) {
      result.push(i + ":00")
    }
    if (random() < 0.5) {
      result.push(i + ":30")
    }
  }
  return result.length > 0 ? result : ["17:00", "18:00", "19:00", "20:00", "21:00", "22:00"]
}

const initialState = {
  availableTimes: ["17:00", "18:00", "19:00", "20:00", "21:00", "22:00"],
}

function timesReducer(state, action) {
  switch (action.type) {
    case "UPDATE_TIMES":
      return { ...state, availableTimes: fetchAPI(action.payload) }
    default:
      return state
  }
}

function Booking() {
	const navigate = useNavigate()
	const { isAuthenticated, user } = useAuth()
	const [state, dispatch] = useReducer(timesReducer, initialState)

	useEffect(() => {
		if (!isAuthenticated) {
			toast.error(
				<div>
					<div className="font-bold mb-1">Login Required</div>
					<div className="text-sm">Please login to make a reservation</div>
				</div>,
				{
					icon: "🔒",
					duration: 3000,
				}
			)
			navigate("/login")
		}
	}, [isAuthenticated, navigate])

	const submitForm = (formData) => {
		if (formData) {
			// Show loading toast
			const loadingToast = toast.loading("Processing your reservation...")

			// Simulate API call
			setTimeout(() => {
				toast.dismiss(loadingToast)

				// Store booking data in sessionStorage for confirmation page
				sessionStorage.setItem("bookingData", JSON.stringify(formData))

				// Save booking to localStorage for user's booking history
				const bookingWithId = {
					...formData,
					id: Date.now(),
					userId: user.id,
					date: formData.date,
					createdAt: new Date().toISOString(),
				}

				const userBookings = getStorageItem("userBookings", [])
				userBookings.push(bookingWithId)
				setStorageItem("userBookings", userBookings)

				toast.success("Reservation confirmed! 🎉", {
					duration: 2000,
				})

				navigate("/confirmed-booking")
			}, 1000)

			return true
		}
		return false
	}

  return (
    <div className="min-h-screen bg-surface-light dark:bg-gray-900">
      {/* Page Header */}
      <section className="bg-primary dark:bg-gray-800 py-16">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-secondary mb-4" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Reserve a Table
          </h1>
          <p className="text-lg text-gray-300 dark:text-gray-400 max-w-2xl mx-auto">
            Book your table at Little Lemon and experience the best Mediterranean 
            cuisine in Chicago.
          </p>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8 max-w-2xl">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 animate-slide-up">
            <BookingForm
              availableTimes={state.availableTimes}
              dispatch={dispatch}
              submitForm={submitForm}
            />
          </div>
        </div>
      </section>
    </div>
  )
}

export default Booking

