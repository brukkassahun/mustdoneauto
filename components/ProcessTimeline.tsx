import { TRACKING_STAGES } from "@/lib/fallback-data";

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Select Your Vehicle",
    desc: "Browse our inventory or request a specific vehicle. We provide full details, photos, and pricing.",
    icon: "🚗",
  },
  {
    num: "02",
    title: "Get a Quote",
    desc: "Receive a detailed quote including vehicle price, shipping cost, and all fees. No hidden charges.",
    icon: "💰",
  },
  {
    num: "03",
    title: "Make Payment",
    desc: "Pay via bank transfer (T/T) or other agreed methods. We confirm receipt and begin processing immediately.",
    icon: "💳",
  },
  {
    num: "04",
    title: "Document Preparation",
    desc: "We handle all export documents: commercial invoice, packing list, bill of lading, certificate of origin, and inspection certificates.",
    icon: "📋",
  },
  {
    num: "05",
    title: "Container Loading",
    desc: "Your vehicle is carefully loaded into a container. We record the entire process on video for your peace of mind.",
    icon: "📦",
  },
  {
    num: "06",
    title: "Shipping & Tracking",
    desc: "Container ships out. You receive a tracking number to monitor your shipment in real-time until it arrives at your port.",
    icon: "🚢",
  },
  {
    num: "07",
    title: "Arrival & Delivery",
    desc: "Your vehicle arrives at the destination port. We provide all documents for customs clearance.",
    icon: "🎉",
  },
];

export default function ProcessTimeline() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {PROCESS_STEPS.map((step, idx) => (
        <div key={step.num} className="relative">
          <div className="bg-card rounded-xl border border-border p-6 card-hover h-full">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-accent-dark flex items-center justify-center text-2xl">
                {step.icon}
              </div>
              <span className="text-3xl font-black text-slate-200">{step.num}</span>
            </div>
            <h3 className="font-bold text-slate-900 mb-2">{step.title}</h3>
            <p className="text-sm text-slate-500 leading-relaxed">{step.desc}</p>
          </div>
          {/* Connector arrow */}
          {idx < PROCESS_STEPS.length - 1 && (
            <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2 text-accent text-xl z-10">
              →
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export { PROCESS_STEPS };
