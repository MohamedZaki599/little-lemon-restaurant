import { Routes, Route } from "react-router-dom"
import MainLayout from "../layout/MainLayout"
import Home from "../pages/Home"
import Menu from "../pages/Menu"
import Booking from "../pages/Booking"
import ConfirmedBooking from "../pages/ConfirmedBooking"
import About from "../pages/About"
import OrderOnline from "../pages/OrderOnline"
import Login from "../pages/Login"
import SignUp from "../pages/SignUp"
import Profile from "../pages/Profile"
import MyBookings from "../pages/MyBookings"
import OrderHistory from "../pages/OrderHistory"
import NotFound from "../pages/NotFound"

function AppRouter() {
	return (
		<Routes>
			<Route path="/" element={<MainLayout />}>
				<Route index element={<Home />} />
				<Route path="menu" element={<Menu />} />
				<Route path="booking" element={<Booking />} />
				<Route path="confirmed-booking" element={<ConfirmedBooking />} />
				<Route path="about" element={<About />} />
				<Route path="order" element={<OrderOnline />} />
				<Route path="login" element={<Login />} />
				<Route path="signup" element={<SignUp />} />
				<Route path="profile" element={<Profile />} />
				<Route path="my-bookings" element={<MyBookings />} />
				<Route path="order-history" element={<OrderHistory />} />
				<Route path="*" element={<NotFound />} />
			</Route>
		</Routes>
	)
}

export default AppRouter

