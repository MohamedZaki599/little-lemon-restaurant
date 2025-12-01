import { BrowserRouter } from "react-router-dom"
import { Toaster } from "react-hot-toast"
import { ThemeProvider } from "./context/ThemeContext"
import { UIProvider } from "./context/UIContext"
import { AuthProvider } from "./context/AuthContext"
import AppRouter from "./router/AppRouter"

function App() {
	return (
		<ThemeProvider>
			<AuthProvider>
				<UIProvider>
					<BrowserRouter>
						<AppRouter />
						<Toaster
						position="top-center"
						reverseOrder={false}
						gutter={8}
						toastOptions={{
							// Default options
							duration: 3000,
							style: {
								background: "#333",
								color: "#fff",
								padding: "16px",
								borderRadius: "12px",
								fontSize: "16px",
								fontWeight: "500",
							},
							// Success
							success: {
								duration: 2500,
								iconTheme: {
									primary: "#F4CE14",
									secondary: "#fff",
								},
							},
							// Error
							error: {
								duration: 4000,
								iconTheme: {
									primary: "#EF4444",
									secondary: "#fff",
								},
							},
							// Loading
							loading: {
								iconTheme: {
									primary: "#495E57",
									secondary: "#fff",
								},
							},
						}}
					/>
					</BrowserRouter>
				</UIProvider>
			</AuthProvider>
		</ThemeProvider>
	)
}

export default App

