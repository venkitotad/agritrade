import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import SignUp from "./pages/SignUp";
import SignIn from "./pages/SignIn";
import DashboardFarmer from "./pages/DashboardFarmer";
import Navbar from "./components/Navbar";
import SignUpCustomer from "./pages/SignUpCustoner";
import SignInCustomer from "./pages/SignInCustomer";
import DashboardCustomer from "./pages/DashboardCustomer";

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/farmer/dashboard" element={<DashboardFarmer />} />
            <Route path="/customer/dashboard" element={<DashboardCustomer />} />
            <Route path="/customer/signup" element={<SignUpCustomer />} />
          <Route path="/customer/signin" element={<SignInCustomer />} />

          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
