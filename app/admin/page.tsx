"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { DEMO_CARS, DEMO_ORDERS } from "@/lib/fallback-data";

const ADMIN_PASSWORD = "mustdone2024";

const SIDEBAR_NAV = [
  { label: "Dashboard", icon: "📊", href: "/admin" },
  { label: "Cars", icon: "🚗", href: "/admin" },
  { label: "Orders", icon: "📦", href: "/admin" },
  { label: "Videos", icon: "🎬", href: "/admin" },
];

const STATUS_COLORS: Record<string, string> = {
  pending: "bg-gray-600",
  paid: "bg-yellow-600",
  preparing_docs: "bg-blue-600",
  exported: "bg-green-600",
  shipped: "bg-purple-600",
  delivered: "bg-accent",
  available: "bg-green-600",
  sold: "bg-accent",
  in_transit: "bg-purple-600",
  reserved: "bg-yellow-600",
};

function StatusBadge({ status }: { status: string }) {
  const color = STATUS_COLORS[status] || "bg-gray-600";
  return (
    <span
      className={`px-2 py-0.5 rounded-full text-xs text-slate-900 ${color} whitespace-nowrap`}
    >
      {status.replace(/_/g, " ")}
    </span>
  );
}

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setAuthed(true);
      setError("");
    } else {
      setError("Incorrect password. Please try again.");
    }
  };

  const handleLogout = () => {
    setAuthed(false);
    setPassword("");
  };

  // ============================================
  // PASSWORD GATE
  // ============================================
  if (!authed) {
    return (
      <section className="section-pad bg-bg min-h-[calc(100vh-64px)] flex items-center">
        <div className="container-max w-full">
          <div className="max-w-md mx-auto">
            <div className="bg-card rounded-2xl border border-border p-8">
              <div className="text-center mb-8">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-accent to-accent-dark flex items-center justify-center font-black text-white text-2xl mx-auto mb-4">
                  MD
                </div>
                <h1 className="text-2xl font-bold text-slate-900 mb-2">
                  Admin Login
                </h1>
                <p className="text-sm text-slate-500">
                  MustDone Auto dashboard — enter your password to continue.
                </p>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-600 mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder="Enter admin password"
                    autoFocus
                    className="w-full bg-bg border border-border rounded-lg px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-accent transition-colors"
                  />
                  {error && (
                    <p className="text-sm text-accent-light mt-2 flex items-center gap-1">
                      <span>⚠</span> {error}
                    </p>
                  )}
                </div>
                <button
                  type="submit"
                  className="w-full text-white btn-accent px-6 py-3 rounded-lg text-white font-bold"
                >
                  Log In
                </button>
              </form>

              <div className="mt-6 pt-6 border-t border-border text-center">
                <Link
                  href="/"
                  className="text-sm text-slate-500 hover:text-accent-light"
                >
                  ← Back to website
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // ============================================
  // DASHBOARD STATS
  // ============================================
  const totalCars = DEMO_CARS.length;
  const availableCars = DEMO_CARS.filter(
    (c) => c.status === "available"
  ).length;
  const soldCars = DEMO_CARS.filter((c) => c.status === "sold").length;
  const inTransitCars = DEMO_CARS.filter(
    (c) => c.status === "in_transit"
  ).length;
  const totalOrders = DEMO_ORDERS.length;

  const stats = [
    { label: "Total Cars", value: totalCars, icon: "🚗", color: "text-slate-900" },
    {
      label: "Available",
      value: availableCars,
      icon: "✅",
      color: "text-green-400",
    },
    { label: "Sold", value: soldCars, icon: "💰", color: "text-accent-light" },
    {
      label: "In Transit",
      value: inTransitCars,
      icon: "🚢",
      color: "text-purple-400",
    },
    {
      label: "Total Orders",
      value: totalOrders,
      icon: "📦",
      color: "text-gold-light",
    },
  ];

  // ============================================
  // ADMIN DASHBOARD
  // ============================================
  return (
    <section className="section-pad bg-bg min-h-[calc(100vh-64px)]">
      <div className="container-max">
        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-6">
          {/* SIDEBAR */}
          <aside className="lg:sticky lg:top-20 lg:self-start">
            <div className="bg-card rounded-2xl border border-border p-4">
              <div className="flex items-center gap-2 mb-6 px-2">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-accent to-accent-dark flex items-center justify-center font-black text-white text-sm">
                  MD
                </div>
                <div>
                  <div className="font-bold text-slate-900 text-sm leading-none">
                    MustDone Auto
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5">
                    Admin Panel
                  </div>
                </div>
              </div>

              <nav className="space-y-1">
                {SIDEBAR_NAV.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                  >
                    <span className="text-lg">{item.icon}</span>
                    <span>{item.label}</span>
                  </Link>
                ))}
              </nav>

              <div className="mt-6 pt-6 border-t border-border">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-500 hover:bg-accent/10 hover:text-accent-light transition-colors"
                >
                  <span className="text-lg">🚪</span>
                  <span>Log Out</span>
                </button>
              </div>
            </div>
          </aside>

          {/* MAIN CONTENT */}
          <div className="space-y-6">
            {/* Header row */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
                  Dashboard
                </h1>
                <p className="text-sm text-slate-500 mt-1">
                  Overview of your inventory and orders.
                </p>
              </div>
              <Link
                href="/admin/add-car"
                className="text-white btn-accent px-5 py-2.5 rounded-lg text-white font-semibold text-sm inline-flex items-center gap-2 self-start"
              >
                + Add New Car
              </Link>
            </div>

            {/* Stats cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-card rounded-xl border border-border p-4 card-hover"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-2xl">{stat.icon}</span>
                  </div>
                  <div className={`text-2xl font-black ${stat.color}`}>
                    {stat.value}
                  </div>
                  <div className="text-xs text-slate-500 mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Recent cars table */}
            <div className="bg-card rounded-2xl border border-border overflow-hidden">
              <div className="flex items-center justify-between p-5 border-b border-border">
                <h2 className="font-bold text-slate-900">Recent Cars</h2>
                <span className="text-xs text-slate-400">
                  {DEMO_CARS.length} total
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-bg/50 text-left text-slate-500">
                      <th className="px-5 py-3 font-semibold">Vehicle</th>
                      <th className="px-5 py-3 font-semibold">Price</th>
                      <th className="px-5 py-3 font-semibold">Status</th>
                      <th className="px-5 py-3 font-semibold text-right">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {DEMO_CARS.map((car) => (
                      <tr
                        key={car.id}
                        className="border-t border-border hover:bg-white/[0.02]"
                      >
                        <td className="px-5 py-4">
                          <div className="font-semibold text-slate-900">
                            {car.year} {car.make} {car.model}
                          </div>
                          <div className="text-xs text-slate-400 mt-0.5">
                            {car.body_type} · {car.color} · {car.transmission}
                          </div>
                        </td>
                        <td className="px-5 py-4 text-slate-600">
                          ${car.price.toLocaleString()}
                        </td>
                        <td className="px-5 py-4">
                          <StatusBadge status={car.status} />
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              type="button"
                              className="px-3 py-1 rounded-lg text-xs font-semibold text-slate-600 bg-bg border border-border hover:border-accent hover:text-slate-900 transition-colors"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              className="px-3 py-1 rounded-lg text-xs font-semibold text-slate-600 bg-bg border border-border hover:border-accent hover:text-accent-light transition-colors"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Recent orders table */}
            <div className="bg-card rounded-2xl border border-border overflow-hidden">
              <div className="flex items-center justify-between p-5 border-b border-border">
                <h2 className="font-bold text-slate-900">Recent Orders</h2>
                <span className="text-xs text-slate-400">
                  {DEMO_ORDERS.length} total
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-bg/50 text-left text-slate-500">
                      <th className="px-5 py-3 font-semibold">Order ID</th>
                      <th className="px-5 py-3 font-semibold">Client</th>
                      <th className="px-5 py-3 font-semibold">Shipping Line</th>
                      <th className="px-5 py-3 font-semibold">Container</th>
                      <th className="px-5 py-3 font-semibold">ETA</th>
                      <th className="px-5 py-3 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {DEMO_ORDERS.map((order) => {
                      const car = DEMO_CARS.find(
                        (c) => c.id === order.car_id
                      );
                      return (
                        <tr
                          key={order.id}
                          className="border-t border-border hover:bg-white/[0.02]"
                        >
                          <td className="px-5 py-4 font-semibold text-slate-900">
                            {order.id}
                          </td>
                          <td className="px-5 py-4">
                            <div className="text-slate-600">
                              {order.client_name}
                            </div>
                            <div className="text-xs text-slate-400 mt-0.5">
                              {car
                                ? `${car.year} ${car.make} ${car.model}`
                                : "—"}
                            </div>
                          </td>
                          <td className="px-5 py-4 text-slate-600">
                            {order.shipping_line || "—"}
                          </td>
                          <td className="px-5 py-4 text-slate-600">
                            {order.container_number || "—"}
                          </td>
                          <td className="px-5 py-4 text-slate-600">
                            {order.eta || "—"}
                          </td>
                          <td className="px-5 py-4">
                            <StatusBadge status={order.status} />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
