import { Outlet } from "react-router-dom"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import BackToTop from "../components/BackToTop"

function MainLayout() {
	return (
		<div className="min-h-screen flex flex-col bg-white dark:bg-gray-900 transition-colors duration-300">
			<Navbar />
			<main className="flex-1">
				<Outlet />
			</main>
			<Footer />
			<BackToTop />
		</div>
	)
}

export default MainLayout

