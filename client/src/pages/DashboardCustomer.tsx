import React, { useEffect, useState } from "react";
import axios from "axios";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function DashboardCustomer() {
  const [products, setProducts] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [quantityMap, setQuantityMap] = useState<{ [key: number]: number }>({});
  const user = JSON.parse(localStorage.getItem("user") || "null");

  // Fetch all products
  const fetchProducts = async () => {
    const res = await axios.get("/api/products");
    setProducts(res.data.data);
  };

  // Fetch customer orders
  const fetchOrders = async () => {
    const res = await axios.get(`/api/orders/${user.id}`);
    setOrders(res.data.data);
  };

  useEffect(() => {
    fetchProducts();
    fetchOrders();
  }, []);

  const handleBuy = async (productId: number, farmerId: number) => {
    const quantity = quantityMap[productId] || 1;

    try {
      await axios.post("/api/orders", {
        product_id: productId,
        customer_id: user.id,
        quantity,
      });

      alert("✅ Order placed successfully!");
      fetchProducts();
      fetchOrders();
    } catch (err: any) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to place order");
    }
  };

  const handleQuantityChange = (productId: number, value: string) => {
    setQuantityMap({
      ...quantityMap,
      [productId]: Number(value),
    });
  };

  return (
    <div className="p-8 min-h-screen bg-gray-50 space-y-12">
      <div>
        <h1 className="text-3xl font-bold mb-6">
          Welcome, {user?.name} 🧑‍💼
        </h1>
        <p className="text-gray-600 mb-8">
          Browse fresh produce from farmers near you.
        </p>

        {products.length === 0 ? (
          <p className="text-gray-500">No products available yet.</p>
        ) : (
          <div className="grid grid-cols-3 gap-6">
            {products.map((p) => (
              <Card key={p.id} className="shadow-md p-4">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold">
                    {p.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-2">{p.category}</p>
                  <p className="font-semibold text-green-700 mb-1">₹{p.price}</p>
                  <p className="text-gray-500 text-sm mb-2">
                    {p.quantity_available} available
                  </p>
                  {p.description && (
                    <p className="text-gray-400 text-xs mt-2 mb-4">
                      {p.description}
                    </p>
                  )}

                  <div className="flex items-center gap-2 mt-3">
                    <Input
                      type="number"
                      min={1}
                      max={p.quantity_available}
                      value={quantityMap[p.id] || ""}
                      placeholder="Qty"
                      onChange={(e) =>
                        handleQuantityChange(p.id, e.target.value)
                      }
                      className="w-20"
                    />
                    <Button
                      className="flex-1"
                      onClick={() => handleBuy(p.id, p.farmer_id)}
                      disabled={p.quantity_available === 0}
                    >
                      {p.quantity_available === 0 ? "Out of Stock" : "Buy"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* 🧾 My Orders Section */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">🧾 My Orders</h2>
        {orders.length === 0 ? (
          <p className="text-gray-500">No orders placed yet.</p>
        ) : (
          <div className="space-y-3">
            {orders.map((o) => (
              <Card key={o.id} className="p-4 shadow-sm">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-semibold text-lg">{o.product_name}</p>
                    <p className="text-gray-600 text-sm">{o.category}</p>
                    <p className="text-gray-500 text-sm mt-1">
                      Quantity: {o.quantity}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-green-700 font-semibold">
                      ₹{o.total_price}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(o.created_at).toLocaleString()}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default DashboardCustomer;
