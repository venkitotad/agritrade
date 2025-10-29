import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import NavbarCustomer from "./components/NavbarCustomer"
import NavbarFarmer from "./components/NavbarFarmer"
import NavbarAdmin from "./components/NavbarAdmin"
import Footer from "./components/Footer"

function App() {
  return (
    <Router>
      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            <div className="flex flex-col items-center justify-center min-h-screen gap-6">
              <h1 className="text-3xl font-bold">AgriTrade Portal</h1>
              <div className="flex gap-4">
                <Link to="/farmer"><Button>Farmer</Button></Link>
                <Link to="/customer"><Button>Customer</Button></Link>
                <Link to="/admin"><Button>Admin</Button></Link>
              </div>
            </div>
          }
        />

        {/* Farmer Page */}
        <Route
          path="/farmer"
          element={
            <div className="flex flex-col min-h-screen">
              <NavbarFarmer />
              <main className="flex-1 flex items-center justify-center">
                <h2 className="text-xl font-semibold">Farmer Dashboard</h2>
              </main>
              <Footer />
            </div>
          }
        />

        {/* Customer Page */}
        <Route
          path="/customer"
          element={
            <div className="flex flex-col min-h-screen">
              <NavbarCustomer />
              <main className="flex-1 flex items-center justify-center">
                <h2 className="text-xl font-semibold">Customer Dashboard</h2>
              </main>
              <Footer />
            </div>
          }
        />

        {/* Admin Page */}
        <Route
          path="/admin"
          element={
            <div className="flex flex-col min-h-screen">
              <NavbarAdmin />
              <main className="flex-1 flex items-center justify-center">
                <h2 className="text-xl font-semibold">Admin Dashboard</h2>
              </main>
              <Footer />
            </div>
          }
        />
      </Routes>
    </Router>
  )
}

export default App
