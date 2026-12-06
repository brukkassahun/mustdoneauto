import Link from "next/link";
import Image from "next/image";

interface CarCardProps {
  car: {
    slug: string;
    make: string;
    model: string;
    year: number;
    price: number;
    currency: string;
    status: string;
    mileage: number;
    transmission: string;
    fuel_type: string;
    color: string;
    thumbnail: string;
    body_type: string;
  };
}

const STATUS_COLORS: Record<string, string> = {
  available: "bg-green-600",
  sold: "bg-gray-600",
  in_transit: "bg-blue-600",
  reserved: "bg-yellow-600",
};

export default function CarCard({ car }: CarCardProps) {
  return (
    <Link href={`/cars/${car.slug}`} className="card-hover block bg-card rounded-xl overflow-hidden border border-border">
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <Image
          src={car.thumbnail}
          alt={`${car.year} ${car.make} ${car.model}`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className={`absolute top-3 right-3 ${STATUS_COLORS[car.status] || "bg-gray-600"} px-3 py-1 rounded-full text-xs font-semibold text-white uppercase`}>
          {car.status.replace("_", " ")}
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="font-bold text-slate-900 text-lg">{car.year} {car.make} {car.model}</h3>
        <div className="flex items-center gap-3 mt-2 text-sm text-slate-500">
          <span>{car.mileage.toLocaleString()} km</span>
          <span>•</span>
          <span>{car.transmission}</span>
          <span>•</span>
          <span>{car.fuel_type}</span>
        </div>

        <div className="flex items-end justify-between mt-4">
          <div>
            <span className="text-xs text-slate-400">Price</span>
            <div className="text-2xl font-bold text-accent-light">
              ${car.price.toLocaleString()} <span className="text-sm text-slate-500">USD</span>
            </div>
          </div>
          <span className="text-accent-light text-sm font-semibold">View Details →</span>
        </div>
      </div>
    </Link>
  );
}
