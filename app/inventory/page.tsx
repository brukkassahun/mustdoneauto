"use client";

import { useEffect, useMemo, useState } from "react";
import CarCard from "@/components/CarCard";
import SectionHeading from "@/components/SectionHeading";
import { supabase, Car } from "@/lib/supabase";
import { DEMO_CARS } from "@/lib/fallback-data";

const PRICE_RANGES = [
  { key: "all", label: "All Prices", min: 0, max: Infinity },
  { key: "under-15k", label: "Under $15,000", min: 0, max: 14999 },
  { key: "15k-25k", label: "$15,000 – $25,000", min: 15000, max: 25000 },
  { key: "over-25k", label: "Over $25,000", min: 25001, max: Infinity },
];

export default function InventoryPage() {
  const [cars, setCars] = useState<Car[]>(DEMO_CARS);
  const [loading, setLoading] = useState(true);
  const [makeFilter, setMakeFilter] = useState("all");
  const [bodyFilter, setBodyFilter] = useState("all");
  const [priceFilter, setPriceFilter] = useState("all");

  useEffect(() => {
    async function load() {
      try {
        const { data, error } = await supabase
          .from("cars")
          .select("*")
          .order("created_at", { ascending: false });
        if (!error && data && data.length > 0) {
          setCars(data as Car[]);
        } else {
          setCars(DEMO_CARS);
        }
      } catch {
        setCars(DEMO_CARS);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const makes = useMemo(
    () => ["all", ...Array.from(new Set(cars.map((c) => c.make)))],
    [cars]
  );
  const bodyTypes = useMemo(
    () => ["all", ...Array.from(new Set(cars.map((c) => c.body_type)))],
    [cars]
  );

  const filtered = useMemo(() => {
    return cars.filter((c) => {
      if (makeFilter !== "all" && c.make !== makeFilter) return false;
      if (bodyFilter !== "all" && c.body_type !== bodyFilter) return false;
      if (priceFilter !== "all") {
        const range = PRICE_RANGES.find((r) => r.key === priceFilter);
        if (range && (c.price < range.min || c.price > range.max)) return false;
      }
      return true;
    });
  }, [cars, makeFilter, bodyFilter, priceFilter]);

  const availableCount = cars.filter((c) => c.status === "available").length;

  const selectClass =
    "bg-card border border-border text-slate-900 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-accent transition-colors cursor-pointer min-w-[160px]";

  const clearFilters = () => {
    setMakeFilter("all");
    setBodyFilter("all");
    setPriceFilter("all");
  };

  const hasFilters =
    makeFilter !== "all" || bodyFilter !== "all" || priceFilter !== "all";

  return (
    <div className="section-pad bg-bg">
      <div className="container-max">
        <SectionHeading
          badge="Inventory"
          title="Browse Our Vehicle Inventory"
          subtitle={`${availableCount} ${availableCount === 1 ? "vehicle" : "vehicles"} available and ready for export right now.`}
        />

        {/* Filter bar */}
        <div className="bg-card rounded-xl border border-border p-4 md:p-6 mb-8">
          <div className="flex flex-wrap items-end gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Make
              </label>
              <select
                value={makeFilter}
                onChange={(e) => setMakeFilter(e.target.value)}
                className={selectClass}
              >
                {makes.map((m) => (
                  <option key={m} value={m}>
                    {m === "all" ? "All Makes" : m}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Body Type
              </label>
              <select
                value={bodyFilter}
                onChange={(e) => setBodyFilter(e.target.value)}
                className={selectClass}
              >
                {bodyTypes.map((b) => (
                  <option key={b} value={b}>
                    {b === "all" ? "All Body Types" : b}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Price Range
              </label>
              <select
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value)}
                className={selectClass}
              >
                {PRICE_RANGES.map((r) => (
                  <option key={r.key} value={r.key}>
                    {r.label}
                  </option>
                ))}
              </select>
            </div>

            {hasFilters && (
              <button
                onClick={clearFilters}
                className="text-sm text-slate-500 hover:text-accent-light transition-colors px-3 py-2.5"
              >
                ✕ Clear Filters
              </button>
            )}
          </div>
        </div>

        {/* Count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-slate-500 text-sm">
            Showing{" "}
            <span className="text-slate-900 font-semibold">{filtered.length}</span> of{" "}
            {cars.length} vehicles
          </p>
          {loading && <span className="text-xs text-slate-400">Loading…</span>}
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-slate-500 text-lg">No vehicles match your filters.</p>
            <button
              onClick={clearFilters}
              className="text-accent-light font-semibold mt-3 hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
