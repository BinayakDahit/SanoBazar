import React, { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiCalendar,
  FiChevronDown,
  FiClock,
  FiLogOut,
  FiMail,
  FiPackage,
  FiShoppingBag,
  FiUser,
} from "react-icons/fi";
import { apiRequest } from "../api";
import { useAuth } from "../context/AuthContext";

const statusStyles = {
  pending: "bg-amber-50 text-amber-700 ring-amber-600/20",
  processing: "bg-sky-50 text-sky-700 ring-sky-600/20",
  shipped: "bg-violet-50 text-violet-700 ring-violet-600/20",
  delivered: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  cancelled: "bg-gray-100 text-gray-600 ring-gray-500/20",
};

const formatDate = (date) =>
  new Date(date).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

const Profile = () => {
  const { user, token, logout, authError } = useAuth();
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [ordersError, setOrdersError] = useState("");

  const loadOrders = useCallback(async (signal) => {
    setOrdersLoading(true);
    setOrdersError("");
    try {
      const { orders: userOrders } = await apiRequest("/orders", { token, signal });
      setOrders(userOrders);
    } catch (error) {
      if (error.name !== "AbortError") setOrdersError(error.message);
    } finally {
      if (!signal?.aborted) setOrdersLoading(false);
    }
  }, [token]);

  useEffect(() => {
    const controller = new AbortController();
    loadOrders(controller.signal);
    return () => controller.abort();
  }, [loadOrders]);

  const initials = (user?.name || "Sano Bazar")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
  const totalSpent = orders.reduce((total, order) => total + Number(order.total || 0), 0);
  const pendingOrders = orders.filter((order) => order.status === "pending").length;

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 md:py-12">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6">
          <p className="text-sm font-semibold text-red-500">SANO BAZAR / ACCOUNT</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-gray-900 md:text-4xl">
            My account
          </h1>
          <p className="mt-2 text-gray-600">Your details, orders, and everything you need in one place.</p>
        </div>

        {authError && (
          <div role="alert" className="mb-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
            We couldn’t verify your account with the server: {authError}
          </div>
        )}

        <section className="overflow-hidden rounded-2xl bg-gradient-to-r from-red-600 via-red-500 to-rose-500 p-6 text-white shadow-lg shadow-red-500/15 md:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/20 text-xl font-extrabold ring-1 ring-white/30">
                {initials}
              </div>
              <div>
                <p className="text-sm font-medium text-red-100">Welcome back</p>
                <h2 className="mt-1 text-2xl font-bold md:text-3xl">{user?.name || "Shopper"}</h2>
                <p className="mt-1 text-sm text-red-100">{user?.email}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center justify-center gap-2 self-start rounded-lg border border-white/40 px-4 py-2.5 text-sm font-semibold transition hover:bg-white/15 sm:self-auto"
            >
              <FiLogOut aria-hidden="true" />
              Sign out
            </button>
          </div>
        </section>

        <section aria-label="Order summary" className="mt-6 grid gap-4 sm:grid-cols-3">
          <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-500">Orders placed</p>
              <span className="rounded-lg bg-red-50 p-2 text-red-500"><FiShoppingBag aria-hidden="true" /></span>
            </div>
            <p className="mt-4 text-3xl font-extrabold text-gray-900">{orders.length}</p>
            <p className="mt-1 text-sm text-gray-500">All your purchases</p>
          </article>
          <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-500">Awaiting update</p>
              <span className="rounded-lg bg-amber-50 p-2 text-amber-600"><FiClock aria-hidden="true" /></span>
            </div>
            <p className="mt-4 text-3xl font-extrabold text-gray-900">{pendingOrders}</p>
            <p className="mt-1 text-sm text-gray-500">Orders being prepared</p>
          </article>
          <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-500">Total spent</p>
              <span className="rounded-lg bg-emerald-50 p-2 text-emerald-600"><FiPackage aria-hidden="true" /></span>
            </div>
            <p className="mt-4 text-3xl font-extrabold text-gray-900">${totalSpent.toFixed(2)}</p>
            <p className="mt-1 text-sm text-gray-500">Across all orders</p>
          </article>
        </section>

        <div className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(240px,0.8fr)_minmax(0,1.7fr)]">
          <aside className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm md:p-6">
            <h2 className="text-lg font-bold text-gray-900">Account details</h2>
            <div className="mt-5 space-y-5">
              <div className="flex gap-3">
                <span className="mt-0.5 rounded-lg bg-gray-100 p-2 text-gray-600"><FiUser aria-hidden="true" /></span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Full name</p>
                  <p className="mt-1 break-words font-semibold text-gray-900">{user?.name}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="mt-0.5 rounded-lg bg-gray-100 p-2 text-gray-600"><FiMail aria-hidden="true" /></span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Email address</p>
                  <p className="mt-1 break-all font-semibold text-gray-900">{user?.email}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="mt-0.5 rounded-lg bg-gray-100 p-2 text-gray-600"><FiCalendar aria-hidden="true" /></span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Account type</p>
                  <p className="mt-1 font-semibold capitalize text-gray-900">{user?.role || "customer"}</p>
                </div>
              </div>
            </div>
            <Link
              to="/products"
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gray-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-gray-700"
            >
              Continue shopping <FiArrowRight aria-hidden="true" />
            </Link>
          </aside>

          <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm md:p-6">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-gray-900">Order history</h2>
                <p className="mt-1 text-sm text-gray-500">Track your recent purchases and delivery details.</p>
              </div>
              {!ordersLoading && !ordersError && (
                <span className="rounded-full bg-gray-100 px-3 py-1 text-sm font-semibold text-gray-600">
                  {orders.length} {orders.length === 1 ? "order" : "orders"}
                </span>
              )}
            </div>

            {ordersLoading ? (
              <div className="mt-5 space-y-3" aria-label="Loading orders">
                {[1, 2].map((item) => (
                  <div key={item} className="animate-pulse rounded-xl border border-gray-200 p-5">
                    <div className="h-4 w-36 rounded bg-gray-200" />
                    <div className="mt-3 h-3 w-24 rounded bg-gray-100" />
                    <div className="mt-5 h-3 w-48 rounded bg-gray-100" />
                  </div>
                ))}
              </div>
            ) : ordersError ? (
              <div role="alert" className="mt-5 rounded-xl border border-red-200 bg-red-50 p-5">
                <p className="font-semibold text-red-800">Couldn’t load your orders</p>
                <p className="mt-1 text-sm text-red-700">{ordersError}</p>
                <button
                  type="button"
                  onClick={() => loadOrders()}
                  className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
                >
                  Try again
                </button>
              </div>
            ) : orders.length === 0 ? (
              <div className="mt-5 rounded-xl border border-dashed border-gray-300 bg-gray-50 px-5 py-10 text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white text-gray-500 shadow-sm">
                  <FiShoppingBag aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-bold text-gray-900">No orders yet</h3>
                <p className="mt-1 text-sm text-gray-500">Your purchases will show up here once you place an order.</p>
                <Link to="/products" className="mt-5 inline-flex items-center gap-2 font-semibold text-red-600 hover:text-red-700">
                  Explore the store <FiArrowRight aria-hidden="true" />
                </Link>
              </div>
            ) : (
              <div className="mt-5 space-y-4">
                {orders.map((order) => {
                  const items = Array.isArray(order.items) ? order.items : [];
                  const itemCount = items.reduce((count, item) => count + (Number(item.quantity) || 0), 0);
                  const status = (order.status || "pending").toLowerCase();

                  return (
                    <article key={order._id} className="overflow-hidden rounded-xl border border-gray-200">
                      <div className="flex flex-wrap items-center justify-between gap-3 bg-gray-50 px-4 py-4 md:px-5">
                        <div>
                          <h3 className="font-bold text-gray-900">Order #{order._id.slice(-8).toUpperCase()}</h3>
                          <p className="mt-1 text-sm text-gray-500">{formatDate(order.createdAt)}</p>
                        </div>
                        <span className={`inline-flex rounded-full px-3 py-1 text-xs font-bold capitalize ring-1 ring-inset ${statusStyles[status] || statusStyles.cancelled}`}>
                          {status}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-4 px-4 py-4 md:px-5">
                        <div>
                          <p className="text-sm font-semibold text-gray-800">
                            {itemCount} {itemCount === 1 ? "item" : "items"}
                          </p>
                          <p className="mt-1 text-sm text-gray-500">
                            {items.slice(0, 2).map((item) => item.name).filter(Boolean).join(", ")}
                            {items.length > 2 ? ` + ${items.length - 2} more` : ""}
                          </p>
                        </div>
                        <p className="text-lg font-extrabold text-gray-900">${Number(order.total || 0).toFixed(2)}</p>
                      </div>
                      <details className="group border-t border-gray-100">
                        <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50 md:px-5">
                          View order details
                          <FiChevronDown aria-hidden="true" className="transition group-open:rotate-180" />
                        </summary>
                        <div className="border-t border-gray-100 px-4 py-4 md:px-5">
                          <ul className="space-y-2">
                            {items.map((item, index) => (
                              <li key={`${order._id}-${item.product || index}`} className="flex justify-between gap-4 text-sm text-gray-600">
                                <span>{item.name} × {item.quantity}</span>
                                <span className="shrink-0 font-medium text-gray-800">
                                  ${(Number(item.price) * Number(item.quantity)).toFixed(2)}
                                </span>
                              </li>
                            ))}
                          </ul>
                          {order.shippingAddress && (
                            <div className="mt-4 border-t border-gray-100 pt-4 text-sm text-gray-600">
                              <p className="font-semibold text-gray-800">Delivery address</p>
                              <p className="mt-1">
                                {order.shippingAddress.fullName}, {order.shippingAddress.address},{" "}
                                {order.shippingAddress.city}, {order.shippingAddress.postalCode},{" "}
                                {order.shippingAddress.country}
                              </p>
                            </div>
                          )}
                        </div>
                      </details>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
};

export default Profile;
