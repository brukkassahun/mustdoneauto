"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import CarCard from "@/components/CarCard";
import ProcessTimeline from "@/components/ProcessTimeline";
import { supabase, Car } from "@/lib/supabase";
import { DEMO_CARS } from "@/lib/fallback-data";
import { CONFIG } from "@/lib/config";

export default function CarDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const [car, setCar] = useState<Car | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [toast, setToast] = useState("");

  useEffect(() => {
    async function fetchCar() {
      setLoading(true);
      try {
        const { data } = await supabase
          .from("cars")
          .select("*")
          .eq("slug", id)
          .single();
        if (data) {
          setCar(data as Car);
        } else {
          const demo =
            DEMO_CARS.find((c) => c.slug === id || c.id === id) || DEMO_CARS[0];
          setCar(demo);
        }
      } catch {
        const demo =
          DEMO_CARS.find((c) => c.slug === id || c.id === id) || DEMO_CARS[0];
        setCar(demo);
      } finally {
        setLoading(false);
      }
    }
    fetchCar();
  }, [id]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };

  const handleShare = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    try {
      await navigator.clipboard.writeText(url);
      showToast("✅ Link copied to clipboard!");
    } catch {
      showToast("Could not copy automatically — please copy the URL from your browser.");
    }
  };

  const whatsappLink = car
    ? `https://wa.me/${CONFIG.whatsappRaw}?text=${encodeURIComponent(
        `Hi MustDone Auto, I'm interested in the ${car.year} ${car.make} ${car.model} (Ref: ${car.slug}). Please send me a quote.`
      )}`
    : "";

  const relatedCars = car
    ? DEMO_CARS.filter(
        (c) =>
          c.id !== car.id &&
          (c.make === car.make || c.body_type === car.body_type)
      ).slice(0, 3)
    : [];

  if (loading || !car) {
    return (
      <div className="section-pad bg-bg">
        <div className="container-max text-center text-slate-500 py-32">
          <div className="text-4xl mb-4 animate-pulse">🚗</div>
          Loading vehicle details…
        </div>
      </div>
    );
  }

  const gallery = car.images && car.images.length > 0 ? car.images : [car.thumbnail];
  const carName = `${car.year} ${car.make} ${car.model}`;

  const specs = [
    { label: "Make", value: car.make },
    { label: "Model", value: car.model },
    { label: "Year", value: String(car.year) },
    { label: "Mileage", value: `${car.mileage.toLocaleString()} km` },
    { label: "Transmission", value: car.transmission },
    { label: "Fuel Type", value: car.fuel_type },
    { label: "Color", value: car.color },
    { label: "Body Type", value: car.body_type },
    { label: "Engine Size", value: car.engine_size },
    { label: "VIN", value: car.vin },
  ];

  return (
    <>
      {/* ============================================ */}
      {/* BREADCRUMB */}
      {/* ============================================ */}
      <div className="border-b border-border bg-card">
        <div className="container-max px-4 py-3 flex items-center gap-2 text-sm text-slate-500">
          <Link href="/" className="hover:text-accent-light transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/inventory" className="hover:text-accent-light transition-colors">
            Inventory
          </Link>
          <span>/</span>
          <span className="text-slate-900">{carName}</span>
        </div>
      </div>

      {/* ============================================ */}
      {/* GALLERY + KEY INFO */}
      {/* ============================================ */}
      <section className="section-pad bg-bg">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Image gallery */}
            <div>
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-border bg-card">
                <Image
                  src={gallery[activeImage]}
                  alt={carName}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              </div>
              {gallery.length > 1 && (
                <div className="grid grid-cols-4 gap-3 mt-3">
                  {gallery.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImage(idx)}
                      className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                        activeImage === idx
                          ? "border-accent"
                          : "border-border opacity-60 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`${carName} view ${idx + 1}`}
                        fill
                        className="object-cover"
                        sizes="120px"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Key info & actions */}
            <div className="flex flex-col">
              <div className="flex items-center gap-3 mb-3">
                <span className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent-light text-xs font-semibold uppercase tracking-wider">
                  {car.status.replace("_", " ")}
                </span>
                <span className="text-sm text-slate-400">{car.body_type}</span>
              </div>

              <h1 className="text-3xl md:text-4xl font-black text-slate-900 leading-tight mb-2">
                {carName}
              </h1>

              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-4xl md:text-5xl font-black text-accent-light">
                  ${car.price.toLocaleString()}
                </span>
                <span className="text-lg text-slate-500 font-semibold">
                  {car.currency}
                </span>
              </div>

              {/* Quick specs */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                {[
                  { label: "Mileage", value: `${car.mileage.toLocaleString()} km` },
                  { label: "Transmission", value: car.transmission },
                  { label: "Fuel", value: car.fuel_type },
                  { label: "Color", value: car.color },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="bg-card rounded-lg border border-border px-4 py-3"
                  >
                    <div className="text-xs text-slate-400 uppercase tracking-wider">
                      {s.label}
                    </div>
                    <div className="text-slate-900 font-semibold mt-0.5">
                      {s.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row gap-3 mb-6">
                <button
                  onClick={handleShare}
                  className="flex-1 px-6 py-3.5 rounded-xl border border-border bg-card hover:border-accent transition-colors text-slate-900 font-bold text-center"
                >
                  🔗 Share This Car
                </button>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-accent flex-1 px-6 py-3.5 rounded-xl text-white font-bold text-center"
                >
                  💬 Request Quote for This Car
                </a>
              </div>

              {/* VIN */}
              <div className="bg-card rounded-lg border border-border px-4 py-3 text-sm">
                <span className="text-slate-400">VIN: </span>
                <span className="text-slate-900 font-mono">{car.vin}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* FULL SPECIFICATIONS + FEATURES */}
      {/* ============================================ */}
      <section className="section-pad bg-card">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Specifications */}
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-6">
                Full Specifications
              </h2>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6">
                {specs.map((s) => (
                  <div
                    key={s.label}
                    className="flex justify-between py-3 border-b border-border"
                  >
                    <dt className="text-slate-500">{s.label}</dt>
                    <dd className="text-slate-900 font-semibold text-right">
                      {s.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Features */}
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Features &amp; Options</h2>
              {car.features && car.features.length > 0 ? (
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {car.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-3 bg-bg rounded-lg border border-border px-4 py-3"
                    >
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-accent/15 text-accent-light flex items-center justify-center text-sm font-bold">
                        ✓
                      </span>
                      <span className="text-gray-200">{f}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-slate-400">No additional features listed.</p>
              )}
            </div>
          </div>

          {/* Description */}
          {car.description && (
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                About This Vehicle
              </h2>
              <p className="text-slate-600 leading-relaxed text-lg max-w-3xl">
                {car.description}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ============================================ */}
      {/* VIDEO EXPLANATION */}
      {/* ============================================ */}
      <section className="section-pad bg-bg">
        <div className="container-max">
          <SectionHeading
            badge="Walkthrough"
            title="See This Vehicle in Detail"
            subtitle="A video walkthrough of the vehicle, inspection, and container loading process."
          />
          <div className="relative aspect-video rounded-xl overflow-hidden border border-border bg-card max-w-4xl mx-auto">
            {car.video_url ? (
              <video
                src={car.video_url}
                controls
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                <div className="w-20 h-20 rounded-full bg-accent/15 flex items-center justify-center mb-4">
                  <span className="text-4xl text-accent-light">▶</span>
                </div>
                <p className="text-slate-900 font-semibold text-lg">
                  Video walkthrough coming soon
                </p>
                <p className="text-slate-400 text-sm mt-1">
                  Request a live video of this vehicle via WhatsApp
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* HOW IT WORKS */}
      {/* ============================================ */}
      <section className="section-pad bg-card">
        <div className="container-max">
          <SectionHeading
            badge="How It Works"
            title="From Order to Delivery in 7 Steps"
            subtitle="A transparent process from vehicle selection to arrival at your port."
          />
          <ProcessTimeline />
        </div>
      </section>

      {/* ============================================ */}
      {/* RELATED CARS */}
      {/* ============================================ */}
      {relatedCars.length > 0 && (
        <section className="section-pad bg-bg">
          <div className="container-max">
            <SectionHeading
              badge="You May Also Like"
              title="Related Vehicles"
              subtitle="Similar vehicles available for export."
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedCars.map((rc) => (
                <CarCard key={rc.id} car={rc} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============================================ */}
      {/* TOAST NOTIFICATION */}
      {/* ============================================ */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-slide-up">
          <div className="bg-card border border-accent rounded-xl px-6 py-3.5 shadow-2xl flex items-center gap-3">
            <span className="text-slate-900 font-semibold">{toast}</span>
          </div>
        </div>
      )}
    </>
  );
}
