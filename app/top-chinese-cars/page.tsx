import Image from "next/image";
import { CONFIG } from "@/lib/config";
import SectionHeading from "@/components/SectionHeading";

export const metadata = {
  title: "Top 10 Chinese Car Brands — MustDone Auto",
  description: "Discover the top 10 Chinese car brands we export to Africa. From Jetour to BYD, Chery to Geely — quality vehicles at factory-direct prices.",
};

const TOP_BRANDS = [
  {
    rank: 1,
    name: "Jetour",
    parent: "Chery Holding",
    logo: "/images/brands/jetour.png",
    popular_models: ["T2", "T1", "G700", "X70"],
    starting_price: "$14,200",
    best_for: "SUVs & Off-Road",
    description: "Jetour is our flagship brand — rugged SUVs built for African terrain. The T2 is our top seller, offering premium features at an unbeatable price. Direct from Chery's factory.",
    strengths: ["Rugged build quality", "Excellent value for money", "Strong off-road capability", "Full options available"],
    color: "#DC2626",
  },
  {
    rank: 2,
    name: "Chery",
    parent: "Chery Automobile",
    logo: "/images/brands/chery.png",
    popular_models: ["Tiggo 7", "Tiggo 8", "Tiggo 4 Pro", "Arrizo 6"],
    starting_price: "$12,500",
    best_for: "Family SUVs",
    description: "Chery is one of China's largest exporters, with a massive presence in Africa. The Tiggo series is known for reliability, comfort, and affordability. Excellent parts availability.",
    strengths: ["Huge export experience", "Wide dealer network in Africa", "Proven reliability", "Affordable maintenance"],
    color: "#2563EB",
  },
  {
    rank: 3,
    name: "Geely",
    parent: "Zhejiang Geely",
    logo: "/images/brands/geely.png",
    popular_models: ["Coolray", "Tugella", "Emgrand", "Atlas"],
    starting_price: "$13,800",
    best_for: "Tech-Loaded SUVs",
    description: "Geely owns Volvo, and it shows — their vehicles feature Scandinavian-influenced design and safety. The Coolray is a compact SUV packed with tech at a great price.",
    strengths: ["Volvo-derived safety tech", "Premium interior quality", "Strong turbo engines", "Modern design language"],
    color: "#7C3AED",
  },
  {
    rank: 4,
    name: "BYD",
    parent: "Build Your Dreams",
    logo: "/images/brands/byd.png",
    popular_models: ["Song Plus", "Yuan Plus (Atto 3)", "Seal", "Dolphin"],
    starting_price: "$18,500",
    best_for: "Electric & Hybrid",
    description: "The world's largest EV manufacturer. BYD makes everything from affordable hybrids to luxury electric vehicles. The Yuan Plus (Atto 3) is a global bestseller exporting to over 50 countries.",
    strengths: ["World leader in EV technology", "Blade Battery safety", "Excellent range", "Government-backed R&D"],
    color: "#059669",
  },
  {
    rank: 5,
    name: "Haval",
    parent: "Great Wall Motors",
    logo: "/images/brands/haval.png",
    popular_models: ["H6", "Jolion", "H2", "Dargo"],
    starting_price: "$15,300",
    best_for: "Mid-Size SUVs",
    description: "Haval is GWM's SUV-focused brand and one of the best-selling SUV brands in the world. The H6 is China's best-selling SUV — proven, reliable, and perfect for African families.",
    strengths: ["China's #1 selling SUV (H6)", "Proven on African roads", "Spacious interiors", "Strong after-sales support"],
    color: "#EA580C",
  },
  {
    rank: 6,
    name: "MG",
    parent: "SAIC Motor",
    logo: "/images/brands/mg.png",
    popular_models: ["MG ZS", "MG3", "MG5", "MG HS"],
    starting_price: "$11,900",
    best_for: "Budget-Friendly",
    description: "MG (originally British, now owned by SAIC) is one of the most exported Chinese brands. The MG ZS is one of the cheapest SUVs you can buy — and it sells in huge numbers across Africa.",
    strengths: ["British heritage badge", "Lowest entry price point", "Massive global sales volume", "Simple, reliable mechanics"],
    color: "#DC2626",
  },
  {
    rank: 7,
    name: "Changan",
    parent: "Changan Automobile",
    logo: "/images/brands/changan.png",
    popular_models: ["CS35 Plus", "CS55", "CS75", "Eado"],
    starting_price: "$13,200",
    best_for: "Sedans & SUVs",
    description: "Changan is one of China's oldest automakers (since 1862!) and partners with Ford and Mazda. Their CS series SUVs are well-built, feature-rich, and competitively priced for export.",
    strengths: ["160+ years of manufacturing heritage", "Ford/Mazda engineering influence", "Wide model range", "Excellent build quality"],
    color: "#0891B2",
  },
  {
    rank: 8,
    name: "BAIC",
    parent: "Beijing Auto",
    logo: "/images/brands/baic.png",
    popular_models: ["BJ40", "X3", "X5", "X7"],
    starting_price: "$14,800",
    best_for: "Off-Road & Luxury",
    description: "BAIC partners with Mercedes-Benz and Jeep, and it shows in their luxury-oriented lineup. The BJ40 is a proper off-road SUV styled like a Wrangler — popular for buyers who want ruggedness with style.",
    strengths: ["Mercedes-Benz partnership", "Real off-road capability (BJ40)", "Bold, distinctive designs", "Premium interior options"],
    color: "#9333EA",
  },
  {
    rank: 9,
    name: "Dongfeng",
    parent: "Dongfeng Motor",
    logo: "/images/brands/dongfeng.png",
    popular_models: ["AX7", "SX5", "EX1", "Rich"],
    starting_price: "$12,000",
    best_for: "Commercial & Fleet",
    description: "Dongfeng is a massive state-owned manufacturer that partners with Nissan, Honda, and PSA Peugeot. Their vehicles are popular for fleet buyers and commercial use across Africa.",
    strengths: ["Partnerships with Nissan/Honda", "Strong commercial vehicle lineup", "Parts commonality with Japanese brands", "State-backed stability"],
    color: "#65A30D",
  },
  {
    rank: 10,
    name: "Maxus",
    parent: "SAIC Motor",
    logo: "/images/brands/maxus.png",
    popular_models: ["G50", "G20", "T60", "V90"],
    starting_price: "$16,500",
    best_for: "MPVs & Pickups",
    description: "Maxus (formerly LDV) is SAIC's commercial and people-mover brand. Their MPVs and pickups are excellent for businesses, large families, and transport companies in Africa.",
    strengths: ["Best Chinese MPV lineup", "Pickup trucks available", "Diesel engine options", "Built for heavy-duty use"],
    color: "#4F46E5",
  },
];

export default function TopChineseCarsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative hero-gradient overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-50 via-bg to-bg" />
        <div className="container-max relative z-10 px-4 py-16 md:py-24 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent-light text-sm font-semibold mb-4">
            🇨🇳 China's Best Brands
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">
            Top 10 Chinese Car Brands
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            We export vehicles from the best Chinese manufacturers. Here are the top 10 brands
            we recommend for the African market — ranked by reliability, value, and parts availability.
          </p>
        </div>
      </section>

      {/* Brand Rankings */}
      <section className="section-pad bg-bg">
        <div className="container-max">
          <SectionHeading
            badge="Ranked #1 to #10"
            title="The Brands We Trust & Export"
            subtitle="Each brand is evaluated on build quality, African road suitability, parts availability, and value for money."
          />

          <div className="space-y-6">
            {TOP_BRANDS.map((brand) => (
              <div
                key={brand.name}
                className="bg-card rounded-2xl border border-border overflow-hidden card-hover"
              >
                <div className="flex flex-col md:flex-row">
                  {/* Rank + Logo */}
                  <div
                    className="flex md:flex-col items-center justify-center gap-3 md:gap-3 p-6 md:w-40"
                    style={{ backgroundColor: `${brand.color}08` }}
                  >
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center text-xl font-black text-white shrink-0"
                      style={{ backgroundColor: brand.color }}
                    >
                      {brand.rank}
                    </div>
                    <div className="w-24 h-20 flex items-center justify-center bg-white rounded-lg p-2 shrink-0">
                      <Image
                        src={brand.logo}
                        alt={`${brand.name} logo`}
                        width={96}
                        height={72}
                        className="object-contain max-w-full max-h-full"
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 p-6">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-2xl font-bold text-slate-900">{brand.name}</h3>
                          <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 font-medium">
                            {brand.parent}
                          </span>
                        </div>
                        <div className="text-sm text-accent-light font-semibold mt-1">
                          Best for: {brand.best_for}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-slate-400">Starting from</div>
                        <div className="text-xl font-bold text-slate-900">{brand.starting_price}</div>
                      </div>
                    </div>

                    <p className="text-slate-500 text-sm leading-relaxed mb-4">{brand.description}</p>

                    {/* Strengths */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {brand.strengths.map((s) => (
                        <span
                          key={s}
                          className="text-xs px-3 py-1 rounded-full bg-slate-100 text-slate-600 font-medium"
                        >
                          ✓ {s}
                        </span>
                      ))}
                    </div>

                    {/* Popular Models */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                        Popular Models:
                      </span>
                      {brand.popular_models.map((model) => (
                        <span
                          key={model}
                          className="text-xs px-2.5 py-1 rounded-md text-white font-medium"
                          style={{ backgroundColor: brand.color }}
                        >
                          {model}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-12 bg-gradient-to-r from-red-50 via-bg to-bg rounded-2xl border border-border p-8 md:p-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
              Interested in Any of These Brands?
            </h2>
            <p className="text-slate-500 mb-6 max-w-xl mx-auto">
              We can source any vehicle from any of these Chinese brands. Send us the model
              and we'll get you a factory-direct quote within 24 hours.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href={`https://wa.me/${CONFIG.whatsappRaw}?text=Hi%20MustDone%20Auto,%20I%20am%20interested%20in%20a%20Chinese%20brand%20car.%20Can%20you%20help%20me%20choose?`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent px-8 py-3 rounded-xl text-white font-bold"
              >
                💬 WhatsApp Us
              </a>
              <a
                href="/quote"
                className="px-8 py-3 rounded-xl border border-border bg-card hover:border-accent transition-colors text-slate-900 font-bold"
              >
                📝 Get a Quote
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
