import React, { useEffect, useState } from "react";
import { apiRequest } from "../api";
import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { user, token, logout, authError } = useAuth();
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [ordersError, setOrdersError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    apiRequest("/orders", { token, signal: controller.signal })
      .then(({ orders: userOrders }) => setOrders(userOrders))
      .catch((error) => {
        if (error.name !== "AbortError") setOrdersError(error.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setOrdersLoading(false);
      });

    return () => controller.abort();
  }, [token]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-extrabold">Profile</h1>
      {authError && (
        <p role="alert" className="text-red-600 mt-3">
          Could not verify your account with the server: {authError}
        </p>
      )}
      <p className="text-gray-700 mt-3">
        Name: <span className="font-semibold">{user?.name}</span>
      </p>
      <p className="text-gray-700">
        Email: <span className="font-semibold">{user?.email}</span>
      </p>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Order history</h2>
        {ordersLoading ? (
          <p className="mt-4 text-gray-600">Loading orders...</p>
        ) : ordersError ? (
          <p role="alert" className="mt-4 text-red-600">{ordersError}</p>
        ) : orders.length === 0 ? (
          <p className="mt-4 text-gray-600">You haven’t placed any orders yet.</p>
        ) : (
          <div className="mt-4 space-y-4">
            {orders.map((order) => (
              <article key={order._id} className="rounded-md border bg-white p-5">
                <div className="flex flex-wrap justify-between gap-2">
                  <h3 className="font-bold">Order {order._id.slice(-8)}</h3>
                  <span className="capitalize text-gray-600">{order.status}</span>
                </div>
                <p className="mt-1 text-sm text-gray-600">
                  {new Date(order.createdAt).toLocaleDateString()}
                </p>
                <ul className="mt-3 space-y-1 text-sm">
                  {order.items.map((item) => (
                    <li key={`${order._id}-${item.product}`}>
                      {item.name} × {item.quantity} — ${(item.price * item.quantity).toFixed(2)}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 font-bold">Total: ${order.total.toFixed(2)}</p>
              </article>
            ))}
          </div>
        )}
      </section>

      <button
        onClick={logout}
        className="mt-6 px-6 py-2.5 rounded-md bg-red-500 text-white font-semibold hover:bg-red-600 transition"
      >
        Logout
      </button>
    </div>
  );
};

export default Profile;