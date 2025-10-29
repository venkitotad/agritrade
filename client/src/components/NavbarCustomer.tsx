import { Button } from "@/components/ui/button";

const NavbarCustomer: React.FC = () => {
  return (
    <nav className="w-full flex items-center justify-between px-6 py-3 shadow-md bg-white">
      <h1 className="text-xl font-semibold">AgriTrade</h1>

      <div className="flex gap-4">
        <Button variant="ghost">Home</Button>
        <Button variant="ghost">Products</Button>
        <Button variant="ghost">My Orders</Button>
        <Button variant="ghost">Payments</Button>
      </div>
    </nav>
  );
};

export default NavbarCustomer;
