"use client";

import { useState } from "react";
import SectionHeading from "@/components/SectionHeading";
import { TRACKING_STAGES, DEMO_ORDERS, DEMO_CARS } from "@/lib/fallback-data";
import { supabase, Order } from "@/lib/supabase";

const STAGE_META: Record<string, { location: string; description: string }> = {
  pending: {
    location: "Online Order System",
    description: "Your order has been placed and confirmed in our system.",
  },
  paid: {
    location: "Bank Transfer",
    description: "Payment received and verified. Processing begins immediately.",
  },
  preparing_docs: {
    location: "MustDone Auto Office, China",
    description:
      "Export documents being prepared: commercial invoice, packing list, certificate of origin.",
  },
  exported: {
    location: "Chinese Customs",
    description:
      "Export customs clearance completed. Vehicle is ready for container loading.",
  },
  shipped: {
    location: "Port of Departure, China",
    description: "Vehicle loaded into container and vessel has departed.",
  },
  delivered: {
    location: "Destination Port",
    description:
      "Container arrived at the destination port. Ready for customs clearance and pickup.",
  },
};

const STAGE_OFFSETS: Record<string, number> = {
  pending: 0,
  paid: 2,
  preparing_docs: 4,
  exported: 6,
  shipped: 8,
  delivered: 20,
};

function dateOffset(base: string, days: number): string {
  const d = new Date(base);
  if (isNaN(d.getTime())) return "—";
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function TrackPage() {
  const [query, setQuery] = useState("");
  const [order, setOrder] = useState<Order | null>(null);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;

    setLoading(true);
    setSearched(true);

    let found: Order | null = null;
    const upper = q.toUpperCase();

    // Try Supabase first
    try {
      const { data } = await supabase
        .from("orders")
        .select("*")
        .or(`container_number.eq.${upper},id.eq.${upper}`)
        .single();
      if (data) found = data as Order;
    } catch {
      // Supabase not configured — fall through to demo data
    }

    // Fallback to demo orders
    if (!found) {
      found =
        DEMO_ORDERS.find(
          (o) =>
            o.container_number.toUpperCase() === upper ||
            o.id.toUpperCase() === upper
        ) || null;
    }

    setOrder(found);
    setLoading(false);
  };

  const currentIndex = order
    ? TRACKING_STAGES.findIndex((s) => s.key === order.status)
    : -1;

  const car = order
    ? DEMO_CARS.find((c) => c.id === order.car_id)
    : null;

  return (
    <div className="section-pad bg-bg">
      <div className="container-max">
        <SectionHeading
          badge="Track Your Shipment"
          title="Container Tracking"
          subtitle="Enter your container number or order ID to see real-time tracking status."
        />

        {/* Search form */}
        <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-12">
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. MSCU1234567 or ORD-001"
              className="flex-1 bg-card border border-border text-slate-900 rounded-xl px-5 py-3.5 text-sm focus:outline-none focus:border-accent transition-colors placeholder:text-slate-400"
            />
            <button
              type="submit"
              disabled={loading || !query.trim()}
              className="text-white btn-accent px-8 py-3.5 rounded-xl text-white font-bold disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
            >
              {loading ? "Searching…" : "Track →"}
            </button>
          </div>
          <p className="text-xs text-slate-400 mt-3 text-center">
            💡 Try a demo: <code className="text-gold-light">ORD-001</code> or{" "}
            <code className="text-gold-light">MSCU1234567</code>
          </p>
        </form>

        {/* Loading */}
        {loading && (
          <div className="text-center text-slate-500 py-16">Searching shipments…</div>
        )}

        {/* No results */}
        {!loading && searched && !order && (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">📭</div>
            <p className="text-slate-600 text-lg font-semibold">
              No shipment found for &ldquo;{query}&rdquo;
            </p>
            <p className="text-slate-400 text-sm mt-2">
              Double-check your container number or order ID and try again.
            </p>
          </div>
        )}

        {/* Results */}
        {!loading && order && (
          <div className="max-w-3xl mx-auto animate-fade-in">
            {/* Shipment summary */}
            <div className="bg-card rounded-xl border border-border p-6 mb-8">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <span className="text-xs text-slate-400 uppercase tracking-wider">
                    Order ID
                  </span>
                  <div className="text-slate-900 font-bold text-lg">{order.id}</div>
                </div>
                <span className="px-3 py-1 rounded-full bg-accent/15 text-accent-light text-xs font-semibold uppercase">
                  {order.status.replace("_", " ")}
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <span className="text-xs text-slate-400 uppercase tracking-wider block">
                    Container No.
                  </span>
                  <span className="text-slate-900 font-mono text-sm">
                    {order.container_number || "—"}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-slate-400 uppercase tracking-wider block">
                    BL Number
                  </span>
                  <span className="text-slate-900 font-mono text-sm">
                    {order.bl_number || "—"}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-slate-400 uppercase tracking-wider block">
                    Shipping Line
                  </span>
                  <span className="text-slate-900 text-sm">
                    {order.shipping_line || "—"}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-slate-400 uppercase tracking-wider block">
                    ETA
                  </span>
                  <span className="text-slate-900 text-sm">
                    {order.eta ? formatDate(order.eta) : "—"}
                  </span>
                </div>
              </div>

              {car && (
                <div className="mt-4 pt-4 border-t border-border flex items-center gap-3">
                  <span className="text-slate-400 text-sm">Vehicle:</span>
                  <span className="text-slate-900 font-semibold">
                    {car.year} {car.make} {car.model}
                  </span>
                  <span className="text-slate-400 text-sm">→</span>
                  <span className="text-gold-light text-sm">
                    {order.client_country}
                  </span>
                </div>
              )}
            </div>

            {/* Vertical timeline */}
            <div className="bg-card rounded-xl border border-border p-6 md:p-8">
              <h3 className="text-slate-900 font-bold text-lg mb-6">
                Tracking History
              </h3>
              <div className="relative">
                {TRACKING_STAGES.map((stage, idx) => {
                  const meta = STAGE_META[stage.key];
                  const isCompleted = idx < currentIndex;
                  const isCurrent = idx === currentIndex;
                  const date =
                    order && order.created_at
                      ? dateOffset(order.created_at, STAGE_OFFSETS[stage.key] || 0)
                      : "—";

                  return (
                    <div key={stage.key} className="relative flex gap-4 pb-8 last:pb-0">
                      {/* Vertical line */}
                      {idx < TRACKING_STAGES.length - 1 && (
                        <div
                          className={`absolute left-5 top-10 bottom-0 w-0.5 ${
                            isCompleted || isCurrent
                              ? "bg-accent/40"
                              : "bg-border"
                          }`}
                        />
                      )}

                      {/* Dot */}
                      <div className="relative flex-shrink-0 z-10">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center text-lg border-2 ${
                            isCurrent
                              ? "bg-accent border-accent-light animate-pulse-glow"
                              : isCompleted
                              ? "bg-accent/20 border-accent"
                              : "bg-card border-border"
                          }`}
                        >
                          {isCompleted ? (
                            <span className="text-accent-light font-bold">✓</span>
                          ) : (
                            <span>{stage.icon}</span>
                          )}
                        </div>
                      </div>

                      {/* Content */}
                      <div
                        className={`flex-1 ${
                          isCurrent || isCompleted ? "" : "opacity-50"
                        }`}
                      >
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <h4
                            className={`font-bold ${
                              isCurrent ? "text-accent-light" : "text-slate-900"
                            }`}
                          >
                            {stage.label}
                          </h4>
                          {isCurrent && (
                            <span className="px-2 py-0.5 rounded-full bg-accent text-white text-xs font-semibold uppercase">
                              Current
                            </span>
                          )}
                        </div>
                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-500">
                          <span>📅 {isCurrent || isCompleted ? formatDate(date) : "Pending"}</span>
                          <span>📍 {meta.location}</span>
                        </div>
                        <p className="text-sm text-slate-400 mt-1">
                          {meta.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Initial state */}
        {!loading && !searched && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🚢</div>
            <p className="text-slate-500 text-lg">
              Enter your tracking number above to get started.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
