"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import { supabase, LoadingVideo } from "@/lib/supabase";
import { DEMO_VIDEOS } from "@/lib/fallback-data";

function formatDate(iso: string): string {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function VideosPage() {
  const [videos, setVideos] = useState<LoadingVideo[]>(DEMO_VIDEOS);
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState<LoadingVideo | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const { data, error } = await supabase
          .from("videos")
          .select("*")
          .order("created_at", { ascending: false });
        if (!error && data && data.length > 0) {
          setVideos(data as LoadingVideo[]);
        } else {
          setVideos(DEMO_VIDEOS);
        }
      } catch {
        setVideos(DEMO_VIDEOS);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  // Close modal on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="section-pad bg-bg">
      <div className="container-max">
        <SectionHeading
          badge="Transparency"
          title="Loading Videos"
          subtitle="Watch our container loading process — full transparency"
        />

        {loading ? (
          <div className="text-center text-slate-500 py-16">Loading videos…</div>
        ) : videos.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">🎬</div>
            <p className="text-slate-500 text-lg">No loading videos yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {videos.map((v) => (
              <button
                key={v.id}
                onClick={() => setActive(v)}
                className="text-left bg-card rounded-xl overflow-hidden border border-border card-hover group"
              >
                {/* Thumbnail with play overlay */}
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={v.thumbnail}
                    alt={v.title}
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-accent/90 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <span className="text-2xl text-slate-900 ml-1">▶</span>
                    </div>
                  </div>
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/70 text-slate-900 text-xs font-semibold">
                    🎥 Loading
                  </span>
                </div>

                {/* Info */}
                <div className="p-4">
                  <h3 className="font-bold text-slate-900 text-lg mb-1 line-clamp-1">
                    {v.title}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
                    <span>🚗 {v.car_name}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gold-light">📍 {v.destination}</span>
                    <span className="text-slate-400">
                      {formatDate(v.created_at)}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ============================================ */}
      {/* MODAL VIDEO PLAYER */}
      {/* ============================================ */}
      {active && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in"
          onClick={() => setActive(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-card rounded-xl border border-border overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => setActive(null)}
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-black/60 hover:bg-accent text-white flex items-center justify-center transition-colors"
              aria-label="Close video"
            >
              ✕
            </button>

            {/* Video player / placeholder */}
            <div className="relative aspect-video bg-black">
              {active.video_url ? (
                <video
                  src={active.video_url}
                  controls
                  autoPlay
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                  <Image
                    src={active.thumbnail}
                    alt={active.title}
                    fill
                    className="object-cover opacity-30"
                    sizes="(max-width: 1024px) 100vw, 1024px"
                  />
                  <div className="relative z-10">
                    <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center mb-4 mx-auto">
                      <span className="text-4xl text-accent-light">▶</span>
                    </div>
                    <p className="text-slate-900 font-semibold text-lg">
                      Video processing
                    </p>
                    <p className="text-slate-500 text-sm mt-1 max-w-md">
                      This loading video is being processed and will be available
                      soon.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Video details */}
            <div className="p-5">
              <h3 className="font-bold text-slate-900 text-xl mb-2">{active.title}</h3>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-500 mb-3">
                <span>🚗 {active.car_name}</span>
                <span>📍 {active.destination}</span>
                <span>📅 {formatDate(active.created_at)}</span>
              </div>
              {active.description && (
                <p className="text-slate-600 text-sm leading-relaxed">
                  {active.description}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
