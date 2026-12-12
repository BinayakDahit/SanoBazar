import React, { useCallback, useEffect, useState } from "react";
import { apiRequest } from "../api";
import { useAuth } from "../context/AuthContext";

const emptyProduct = {
  slug: "",
  name: "",
  description: "",
  price: "",
  category: "men",
  imageUrl: "",
  stock: "0",
  active: true,
};

const categories = ["men", "women", "shoes", "accessories"];
const statuses = ["pending", "processing", "shipped", "delivered", "cancelled"];

const Admin = () => {
  const { token } = useAuth();
  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [productForm, setProductForm] = useState(emptyProduct);
  const [editingId, setEditingId] = useState("");
  const [savingProduct, setSavingProduct] = useState(false);

  const loadOverview = useCallback(async (signal) => {
    setError("");
    try {
      const data = await apiRequest("/admin/overview", { token, signal });
      setOverview(data);
    } catch (requestError) {
      if (requestError.name !== "AbortError") setError(requestError.message);
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    const controller = new AbortController();
    loadOverview(controller.signal);
    return () => controller.abort();
  }, [loadOverview]);

  const startEditing = (product) => {
    setEditingId(product._id);
    setProductForm({
      slug: product.slug,
      name: product.name,
      description: product.description || "",
      price: String(product.price),
      category: product.category,
      imageUrl: product.imageUrl || "",
      stock: String(product.stock || 0),
      active: product.active,
    });
    setNotice("");
  };

  const resetProductForm = () => {
    setEditingId("");
    setProductForm(emptyProduct);
  };

  const saveProduct = async (event) => {
    event.preventDefault();
    setSavingProduct(true);
    setError("");
    setNotice("");
    const product = {
      ...productForm,
      slug: productForm.slug.trim().toLowerCase(),
      name: productForm.name.trim(),
      description: productForm.description.trim(),
      price: Number(productForm.price),
      stock: Number(productForm.stock),
    };

    try {
      await apiRequest(editingId ? `/admin/products/${editingId}` : "/admin/products", {
        method: editingId ? "PATCH" : "POST",
        token,
        body: JSON.stringify(product),
      });
      resetProductForm();
      setNotice(editingId ? "Product updated." : "Product added.");
      await loadOverview();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSavingProduct(false);
    }
  };

  const archiveProduct = async (product) => {
    if (!window.confirm(`Archive "${product.name}"? It will no longer appear in the store.`)) return;
    setError("");
    setNotice("");
    try {
      await apiRequest(`/admin/products/${product._id}`, { method: "DELETE", token });
      setNotice("Product archived.");
      await loadOverview();
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  const restoreProduct = async (productId) => {
    setError("");
    setNotice("");
    try {
      await apiRequest(`/admin/products/${productId}`, {
        method: "PATCH",
        token,
        body: JSON.stringify({ active: true }),
      });
      setNotice("Product restored.");
      await loadOverview();
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  const changeOrderStatus = async (orderId, status) => {
    setError("");
    setNotice("");
    try {
      await apiRequest(`/admin/orders/${orderId}/status`, {
        method: "PATCH",
        token,
        body: JSON.stringify({ status }),
      });
      setNotice("Order status updated.");
      await loadOverview();
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-semibold uppercase tracking-wide text-red-500">Store management</p>
            <h1 className="mt-1 text-3xl font-extrabold">Admin dashboard</h1>
            <p className="mt-2 text-gray-600">Manage products and customer orders.</p>
          </div>
          <button
            type="button"
            onClick={() => loadOverview()}
            className="rounded-md border bg-white px-4 py-2 font-semibold hover:border-red-500"
          >
            Refresh
          </button>
        </div>

        {(error || notice) && (
          <p role={error ? "alert" : "status"} className={`mt-5 rounded-md p-3 ${error ? "bg-red-50 text-red-700" : "bg-green-50 text-green-700"}`}>
            {error || notice}
          </p>
        )}

        {loading ? (
          <p className="mt-8 rounded-md border bg-white p-6 text-gray-600">Loading dashboard...</p>
        ) : overview ? (
          <>
            <section aria-label="Store totals" className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["Active products", overview.stats.products],
                ["Total orders", overview.stats.orders],
                ["Customers", overview.stats.users],
                ["Pending orders", overview.stats.pendingOrders],
              ].map(([label, value]) => (
                <article key={label} className="rounded-lg border bg-white p-5 shadow-sm">
                  <p className="text-sm font-medium text-gray-500">{label}</p>
                  <p className="mt-2 text-3xl font-extrabold">{value}</p>
                </article>
              ))}
            </section>

            <section className="mt-10 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
              <form onSubmit={saveProduct} className="rounded-lg border bg-white p-5 shadow-sm">
                <h2 className="text-xl font-bold">{editingId ? "Edit product" : "Add a product"}</h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <label className="text-sm font-medium">
                    Product name
                    <input
                      value={productForm.name}
                      onChange={(event) => setProductForm({ ...productForm, name: event.target.value })}
                      maxLength={160}
                      required
                      className="mt-1 w-full rounded-md border px-3 py-2"
                    />
                  </label>
                  <label className="text-sm font-medium">
                    Slug
                    <input
                      value={productForm.slug}
                      onChange={(event) => setProductForm({ ...productForm, slug: event.target.value })}
                      required
                      className="mt-1 w-full rounded-md border px-3 py-2"
                    />
                  </label>
                  <label className="text-sm font-medium">
                    Price
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={productForm.price}
                      onChange={(event) => setProductForm({ ...productForm, price: event.target.value })}
                      required
                      className="mt-1 w-full rounded-md border px-3 py-2"
                    />
                  </label>
                  <label className="text-sm font-medium">
                    Stock
                    <input
                      type="number"
                      min="0"
                      step="1"
                      value={productForm.stock}
                      onChange={(event) => setProductForm({ ...productForm, stock: event.target.value })}
                      required
                      className="mt-1 w-full rounded-md border px-3 py-2"
                    />
                  </label>
                  <label className="text-sm font-medium">
                    Category
                    <select
                      value={productForm.category}
                      onChange={(event) => setProductForm({ ...productForm, category: event.target.value })}
                      className="mt-1 w-full rounded-md border bg-white px-3 py-2"
                    >
                      {categories.map((category) => <option key={category} value={category}>{category}</option>)}
                    </select>
                  </label>
                  <label className="text-sm font-medium">
                    Image URL
                    <input
                      value={productForm.imageUrl}
                      onChange={(event) => setProductForm({ ...productForm, imageUrl: event.target.value })}
                      className="mt-1 w-full rounded-md border px-3 py-2"
                    />
                  </label>
                </div>
                <label className="mt-3 block text-sm font-medium">
                  Description
                  <textarea
                    value={productForm.description}
                    onChange={(event) => setProductForm({ ...productForm, description: event.target.value })}
                    maxLength={2000}
                    rows={3}
                    className="mt-1 w-full rounded-md border px-3 py-2"
                  />
                </label>
                <div className="mt-4 flex gap-3">
                  <button
                    type="submit"
                    disabled={savingProduct}
                    className="rounded-md bg-red-500 px-5 py-2 font-semibold text-white hover:bg-red-600 disabled:opacity-60"
                  >
                    {savingProduct ? "Saving..." : editingId ? "Save changes" : "Add product"}
                  </button>
                  {editingId && (
                    <button type="button" onClick={resetProductForm} className="rounded-md border px-4 py-2 font-semibold">
                      Cancel
                    </button>
                  )}
                </div>
              </form>

              <section className="rounded-lg border bg-white p-5 shadow-sm">
                <h2 className="text-xl font-bold">Products</h2>
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-[560px] text-left text-sm">
                    <thead>
                      <tr className="border-b text-gray-500">
                        <th className="pb-3 pr-3">Product</th>
                        <th className="pb-3 pr-3">Price</th>
                        <th className="pb-3 pr-3">Stock</th>
                        <th className="pb-3 pr-3">Status</th>
                        <th className="pb-3">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {overview.products.map((product) => (
                        <tr key={product._id} className="border-b last:border-0">
                          <td className="py-3 pr-3 font-semibold">{product.name}</td>
                          <td className="py-3 pr-3">${Number(product.price).toFixed(2)}</td>
                          <td className="py-3 pr-3">{product.stock}</td>
                          <td className="py-3 pr-3 capitalize">{product.active ? "Active" : "Archived"}</td>
                          <td className="py-3">
                            <div className="flex gap-3">
                              <button type="button" onClick={() => startEditing(product)} className="font-semibold text-red-600 hover:underline">
                                Edit
                              </button>
                                      {product.active ? (
                                        <button type="button" onClick={() => archiveProduct(product)} className="font-semibold text-gray-600 hover:underline">
                                          Archive
                                        </button>
                                      ) : (
                                        <button type="button" onClick={() => restoreProduct(product._id)} className="font-semibold text-green-700 hover:underline">
                                          Restore
                                        </button>
                                      )}
                            </div>
                          </td>
                        </tr>
                      ))}
                      {overview.products.length === 0 && (
                        <tr><td colSpan="5" className="py-6 text-center text-gray-500">No products yet.</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
                {overview.products.length >= 100 && (
                  <p className="mt-3 text-xs text-gray-500">Showing the 100 most recently updated products.</p>
                )}
              </section>
            </section>

            <section className="mt-10 rounded-lg border bg-white p-5 shadow-sm">
              <h2 className="text-xl font-bold">Recent orders</h2>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[700px] text-left text-sm">
                  <thead>
                    <tr className="border-b text-gray-500">
                      <th className="pb-3 pr-4">Order</th>
                      <th className="pb-3 pr-4">Customer</th>
                      <th className="pb-3 pr-4">Date</th>
                      <th className="pb-3 pr-4">Total</th>
                      <th className="pb-3">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {overview.orders.map((order) => (
                      <tr key={order._id} className="border-b last:border-0">
                        <td className="py-3 pr-4 font-semibold">{order._id.slice(-8)}</td>
                        <td className="py-3 pr-4">{order.user?.name || "Account unavailable"}<br /><span className="text-gray-500">{order.user?.email || ""}</span></td>
                        <td className="py-3 pr-4">{new Date(order.createdAt).toLocaleDateString()}</td>
                        <td className="py-3 pr-4">${Number(order.total).toFixed(2)}</td>
                        <td className="py-3">
                          <select
                            aria-label={`Status for order ${order._id.slice(-8)}`}
                            value={order.status}
                            onChange={(event) => changeOrderStatus(order._id, event.target.value)}
                            className="rounded-md border bg-white px-2 py-1 capitalize"
                          >
                            {statuses.map((status) => <option key={status} value={status}>{status}</option>)}
                          </select>
                        </td>
                      </tr>
                    ))}
                    {overview.orders.length === 0 && (
                      <tr><td colSpan="5" className="py-6 text-center text-gray-500">No orders yet.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
              {overview.orders.length >= 100 && (
                <p className="mt-3 text-xs text-gray-500">Showing the 100 most recent orders.</p>
              )}
            </section>
          </>
        ) : null}
      </div>
    </main>
  );
};

export default Admin;
