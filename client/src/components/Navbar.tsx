import { Link, useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Leaf } from "lucide-react";
import { useEffect, useState } from "react";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState<any>(null);

  // track login state based on route change
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    setUser(storedUser ? JSON.parse(storedUser) : null);
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/signin");
  };

  return (
    <nav className="flex justify-between items-center px-8 py-4 border-b bg-white shadow-sm">
      {/* brand */}
      <div
        onClick={() => navigate("/")}
        className="flex items-center gap-2 cursor-pointer"
      >
        <Leaf className="text-green-600" size={24} />
        <h1 className="text-xl font-semibold text-green-700">AgriTrade</h1>
      </div>

      {/* nav buttons */}
      <div className="flex items-center gap-4">
        {!user ? (
          <>
            {/* 👨‍🌾 Farmer */}
            <Link to="/signin">
              <Button variant="outline">Farmer Login</Button>
            </Link>
            <Link to="/signup">
              <Button>Farmer Sign Up</Button>
            </Link>

            {/* 🧑‍💼 Customer */}
            <Link to="/customer/signin">
              <Button variant="outline">Customer Login</Button>
            </Link>
            <Link to="/customer/signup">
              <Button>Customer Sign Up</Button>
            </Link>
          </>
        ) : (
          <>
            <span className="text-sm">
              {/* Hello, {user.name} ({user.role}) */}
            </span>
            <Button variant="destructive" onClick={handleLogout}>
              Logout
            </Button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
