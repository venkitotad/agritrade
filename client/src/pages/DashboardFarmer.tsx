import React, { useEffect, useState } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function DashboardFarmer() {
  const [products, setProducts] = useState<any[]>([]);
  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    quantity_available: "",
    description: "",
  });

  const user = JSON.parse(localStorage.getItem("user") || "null");

  // ✅ Fetch all products
  const fetchProducts = async () => {
    try {
      const res = await axios.get("/api/products");
      setProducts(res.data.data);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // ✅ Handle input change
  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.id]: e.target.value });
  };

  // ✅ Add Product (simple version)
  const handleAdd = async (e: any) => {
    e.preventDefault();

    try {
      const farmer_id = user?.id;
      if (!farmer_id) {
        alert("Farmer ID missing — please sign in again!");
        return;
      }

      await axios.post("/api/products", { ...form, farmer_id });

      setForm({
        name: "",
        category: "",
        price: "",
        quantity_available: "",
        description: "",
      });

      fetchProducts();
    } catch (err) {
      console.error("Error adding product:", err);
      alert("Failed to add product. Check console for details.");
    }
  };

  // ✅ Delete product
  const handleDelete = async (id: number) => {
    try {
      await axios.delete(`/api/products/${id}`);
      fetchProducts();
    } catch (err) {
      console.error("Error deleting product:", err);
      alert("Failed to delete product. Check console for details.");
    }
  };

  return (
    <div className="p-8 min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold mb-6">
        Welcome, {user?.name} 👨‍🌾
      </h1>

      {/* ✅ Add Product Form */}
      <form
        className="grid grid-cols-2 gap-4 mb-8 bg-white p-6 rounded-xl shadow-md"
        onSubmit={handleAdd}
      >
        <div>
          <Label htmlFor="name">Product Name</Label>
          <Input
            id="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter product name"
            required
          />
        </div>
        <div>
          <Label htmlFor="category">Category</Label>
          <Input
            id="category"
            value={form.category}
            onChange={handleChange}
            placeholder="E.g. Vegetables, Fruits"
            required
          />
        </div>
        <div>
          <Label htmlFor="price">Price (₹)</Label>
          <Input
            id="price"
            type="number"
            value={form.price}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <Label htmlFor="quantity_available">Quantity</Label>
          <Input
            id="quantity_available"
            type="number"
            value={form.quantity_available}
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-span-2">
          <Label htmlFor="description">Description</Label>
          <Input
            id="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Optional description"
          />
        </div>
        <Button type="submit" className="col-span-2 w-full">
          Add Product
        </Button>
      </form>

      {/* ✅ Product List */}
      <div className="bg-white p-6 rounded-xl shadow-md">
        <h2 className="text-xl font-semibold mb-4">Your Products</h2>

        {products.filter((p) => p.farmer_id === user?.id).length === 0 ? (
          <p className="text-gray-500">No products added yet.</p>
        ) : (
          <div className="space-y-3">
            {products
              .filter((p) => p.farmer_id === user?.id)
              .map((p) => (
                <div
                  key={p.id}
                  className="border p-4 rounded-md flex justify-between items-center hover:bg-gray-50 transition"
                >
                  <div>
                    <p className="font-semibold text-lg">{p.name}</p>
                    <p className="text-sm text-gray-600">
                      {p.category} — ₹{p.price} ({p.quantity_available} units)
                    </p>
                    {p.description && (
                      <p className="text-gray-500 text-sm mt-1">
                        {p.description}
                      </p>
                    )}
                  </div>
                  <Button
                    variant="destructive"
                    onClick={() => handleDelete(p.id)}
                  >
                    Delete
                  </Button>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default DashboardFarmer;
