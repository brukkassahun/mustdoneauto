"use client";
import { useState } from "react";
import Link from "next/link";
import { CONFIG } from "@/lib/config";

export default function AddCarPage() {
  const [images, setImages] = useState<string[]>([]);
  const [features, setFeatures] = useState<string[]>([""]);
  const [form, setForm] = useState({
    make: "",
    model: "",
    year: "",
    price: "",
    currency: "USD",
    status: "available",
    mileage: "",
    transmission: "Automatic",
    fuel_type: "Petrol",
    color: "",
    body_type: "SUV",
    engine_size: "",
    vin: "",
    description: "",
    video_url: "",
  });
  const [saved, setSaved] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addImageField = () => setImages([...images, ""]);
  const updateImage = (idx: number, val: string) => {
    const next = [...images];
    next[idx] = val;
    setImages(next);
  };
  const removeImage = (idx: number) => setImages(images.filter((_, i) => i !== idx));

  const addFeatureField = () => setFeatures([...features, ""]);
  const updateFeature = (idx: number, val: string) => {
    const next = [...features];
    next[idx] = val;
    setFeatures(next);
  };
  const removeFeature = (idx: number) => setFeatures(features.filter((_, i) => i !== idx));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would POST to Supabase
    console.log("Car data:", { ...form, images, features: features.filter(Boolean) });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="section-pad">
      <div className="container-max max-w-3xl">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-slate-500 mb-6">
          <Link href="/admin" className="hover:text-accent-light">Admin</Link>
          <span>/</span>
          <span className="text-slate-900">Add Car</span>
        </div>

        <h1 className="text-3xl font-bold text-slate-900 mb-2">Add New Vehicle</h1>
        <p className="text-slate-500 mb-8">Fill in the details below to add a new car to the inventory.</p>

        {saved && (
          <div className="bg-green-600/20 border border-green-600 rounded-lg p-4 mb-6 text-green-400">
            ✓ Car saved successfully! (Demo mode — connect Supabase to persist data)
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Info */}
          <div className="bg-card rounded-xl border border-border p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-4">Basic Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-slate-500 mb-1">Make *</label>
                <input name="make" value={form.make} onChange={handleChange} required
                  className="w-full bg-bg border border-border rounded-lg px-4 py-2 text-slate-900 focus:border-accent outline-none" placeholder="e.g. Jetour" />
              </div>
              <div>
                <label className="block text-sm text-slate-500 mb-1">Model *</label>
                <input name="model" value={form.model} onChange={handleChange} required
                  className="w-full bg-bg border border-border rounded-lg px-4 py-2 text-slate-900 focus:border-accent outline-none" placeholder="e.g. T2" />
              </div>
              <div>
                <label className="block text-sm text-slate-500 mb-1">Year *</label>
                <input name="year" type="number" value={form.year} onChange={handleChange} required
                  className="w-full bg-bg border border-border rounded-lg px-4 py-2 text-slate-900 focus:border-accent outline-none" placeholder="2024" />
              </div>
              <div>
                <label className="block text-sm text-slate-500 mb-1">Price (USD) *</label>
                <input name="price" type="number" value={form.price} onChange={handleChange} required
                  className="w-full bg-bg border border-border rounded-lg px-4 py-2 text-slate-900 focus:border-accent outline-none" placeholder="18500" />
              </div>
              <div>
                <label className="block text-sm text-slate-500 mb-1">Status</label>
                <select name="status" value={form.status} onChange={handleChange}
                  className="w-full bg-bg border border-border rounded-lg px-4 py-2 text-slate-900 focus:border-accent outline-none">
                  <option value="available">Available</option>
                  <option value="reserved">Reserved</option>
                  <option value="in_transit">In Transit</option>
                  <option value="sold">Sold</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-slate-500 mb-1">Mileage (km)</label>
                <input name="mileage" type="number" value={form.mileage} onChange={handleChange}
                  className="w-full bg-bg border border-border rounded-lg px-4 py-2 text-slate-900 focus:border-accent outline-none" placeholder="0" />
              </div>
            </div>
          </div>

          {/* Specifications */}
          <div className="bg-card rounded-xl border border-border p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-4">Specifications</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-slate-500 mb-1">Transmission</label>
                <select name="transmission" value={form.transmission} onChange={handleChange}
                  className="w-full bg-bg border border-border rounded-lg px-4 py-2 text-slate-900 focus:border-accent outline-none">
                  <option>Automatic</option>
                  <option>Manual</option>
                  <option>CVT</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-slate-500 mb-1">Fuel Type</label>
                <select name="fuel_type" value={form.fuel_type} onChange={handleChange}
                  className="w-full bg-bg border border-border rounded-lg px-4 py-2 text-slate-900 focus:border-accent outline-none">
                  <option>Petrol</option>
                  <option>Diesel</option>
                  <option>Hybrid</option>
                  <option>Electric</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-slate-500 mb-1">Color</label>
                <input name="color" value={form.color} onChange={handleChange}
                  className="w-full bg-bg border border-border rounded-lg px-4 py-2 text-slate-900 focus:border-accent outline-none" placeholder="White" />
              </div>
              <div>
                <label className="block text-sm text-slate-500 mb-1">Body Type</label>
                <select name="body_type" value={form.body_type} onChange={handleChange}
                  className="w-full bg-bg border border-border rounded-lg px-4 py-2 text-slate-900 focus:border-accent outline-none">
                  <option>SUV</option>
                  <option>Sedan</option>
                  <option>Pickup</option>
                  <option>Van</option>
                  <option>Hatchback</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-slate-500 mb-1">Engine Size</label>
                <input name="engine_size" value={form.engine_size} onChange={handleChange}
                  className="w-full bg-bg border border-border rounded-lg px-4 py-2 text-slate-900 focus:border-accent outline-none" placeholder="1.5T" />
              </div>
              <div>
                <label className="block text-sm text-slate-500 mb-1">VIN</label>
                <input name="vin" value={form.vin} onChange={handleChange}
                  className="w-full bg-bg border border-border rounded-lg px-4 py-2 text-slate-900 focus:border-accent outline-none" placeholder="LJT12345678901234" />
              </div>
            </div>
          </div>

          {/* Images */}
          <div className="bg-card rounded-xl border border-border p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-4">Image URLs</h2>
            <p className="text-sm text-slate-400 mb-4">Paste image URLs. The first image will be used as the thumbnail.</p>
            {images.map((url, idx) => (
              <div key={idx} className="flex gap-2 mb-2">
                <input value={url} onChange={(e) => updateImage(idx, e.target.value)}
                  className="flex-1 bg-bg border border-border rounded-lg px-4 py-2 text-slate-900 focus:border-accent outline-none"
                  placeholder="https://example.com/car-image.jpg" />
                <button type="button" onClick={() => removeImage(idx)}
                  className="px-3 py-2 bg-accent/20 text-accent-light rounded-lg hover:bg-accent/30">✕</button>
              </div>
            ))}
            <button type="button" onClick={addImageField}
              className="text-sm text-accent-light hover:text-accent font-semibold">+ Add Image URL</button>
          </div>

          {/* Features */}
          <div className="bg-card rounded-xl border border-border p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-4">Features</h2>
            {features.map((feat, idx) => (
              <div key={idx} className="flex gap-2 mb-2">
                <input value={feat} onChange={(e) => updateFeature(idx, e.target.value)}
                  className="flex-1 bg-bg border border-border rounded-lg px-4 py-2 text-slate-900 focus:border-accent outline-none"
                  placeholder="e.g. Panoramic Sunroof" />
                <button type="button" onClick={() => removeFeature(idx)}
                  className="px-3 py-2 bg-accent/20 text-accent-light rounded-lg hover:bg-accent/30">✕</button>
              </div>
            ))}
            <button type="button" onClick={addFeatureField}
              className="text-sm text-accent-light hover:text-accent font-semibold">+ Add Feature</button>
          </div>

          {/* Description & Video */}
          <div className="bg-card rounded-xl border border-border p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-4">Description & Video</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-slate-500 mb-1">Description</label>
                <textarea name="description" value={form.description} onChange={handleChange} rows={4}
                  className="w-full bg-bg border border-border rounded-lg px-4 py-2 text-slate-900 focus:border-accent outline-none"
                  placeholder="Full description of the vehicle..." />
              </div>
              <div>
                <label className="block text-sm text-slate-500 mb-1">Video URL (optional)</label>
                <input name="video_url" value={form.video_url} onChange={handleChange}
                  className="w-full bg-bg border border-border rounded-lg px-4 py-2 text-slate-900 focus:border-accent outline-none"
                  placeholder="https://example.com/walkaround.mp4" />
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className="flex gap-4">
            <button type="submit" className="text-white btn-accent px-8 py-3 rounded-xl text-white font-bold">
              Save Vehicle
            </button>
            <Link href="/admin" className="px-8 py-3 rounded-xl border border-border bg-card hover:border-accent transition-colors text-slate-900 font-bold">
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
