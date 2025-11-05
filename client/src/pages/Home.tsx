import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";

function Home() {
  return (
    <div className="flex flex-col min-h-screen">

      <main className="flex flex-col items-center justify-center flex-1 text-center px-4">
        <h1 className="text-4xl font-bold text-green-700 mb-3">
          Welcome to AgriTrade 🌾
        </h1>
        <p className="text-gray-600 max-w-lg mb-8">
          A unified platform connecting farmers, customers, and admins for a
          smarter agricultural ecosystem.
        </p>
        <div className="flex gap-4">
          <Link to="/signup">
            <Button>Get Started</Button>
          </Link>
          <Link to="/signin">
            <Button variant="outline">Sign In</Button>
          </Link>
        </div>
      </main>

      <footer className="py-4 text-center border-t text-sm text-gray-500">
        © {new Date().getFullYear()} AgriTrade Portal. All rights reserved.
      </footer>
    </div>
  );
}

export default Home;
