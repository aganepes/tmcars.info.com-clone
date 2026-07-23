import React, { useState } from "react";
import { Heart, MapPin, Calendar, Star } from "lucide-react";
import { Link } from "react-router-dom";

export interface CarCardProps {
  id: string | number;
  image: string;
  price: string | number;
  currency?: string;
  title: string;
  link:string;
  location: string;
  dateText: string;
  isVip?: boolean;
  brand?: string;
  onFavoriteToggle?: (id: string | number, isFav: boolean) => void;
  onClick?: () => void;
}

export const CarCard: React.FC<CarCardProps> = ({
  id,
  image,
  price,
  currency = "TMT",
  title,
  location,
  link,
  dateText,
  isVip = false,
  brand,
  onFavoriteToggle,
  onClick,
}) => {
  const [isFav, setIsFav] = useState(false);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Card kliklenmegini bökdeýär
    const nextState = !isFav;
    setIsFav(nextState);
    if (onFavoriteToggle) {
      onFavoriteToggle(id, nextState);
    }
  };

  return (
    <div
      onClick={onClick}
      className="group relative cursor-pointer w-full max-w-70 rounded-xl bg-[oklch(38.961%_0.02163_235.202)] border border-slate-700/50 overflow-hidden shadow-md transition-all duration-200 hover:scale-[1.02] hover:shadow-lg"
    >
      {/* Suratyň konteýneri */}
      <div className="relative w-full h-52 overflow-hidden bg-slate-800">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />

        {/* 1. VIP Badge (Eger isVip = true bolsa) */}
        {isVip && (
          <div className="absolute top-0 left-0 bg-brand-orange text-white font-bold text-xs px-3 py-1 rounded-br-lg shadow-md uppercase tracking-wide flex items-center gap-1 z-10">
            VIP
          </div>
        )}

        {/* 2. Heart (Izbrannoe) düwmesi */}
        <button
          onClick={handleFavoriteClick}
          className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/60 transition-colors z-10"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isFav ? "fill-red-500 text-red-500" : "text-white"
            }`}
          />
        </button>

        {/* 3. Brand Badge (Eger brand bar bolsa gök reňkli bägç) */}
        {brand && (
          <div className="absolute bottom-2 left-2 bg-brand-blue-light text-white font-medium text-xs px-2.5 py-1 rounded-md shadow flex items-center gap-1.5 max-w-[90%] truncate z-10">
            <Star className="w-3 h-3 fill-white shrink-0" />
            <span className="truncate uppercase">{brand}</span>
          </div>
        )}
      </div>

      {/* Maglumat bölümi */}
      <div className="p-3.5 flex flex-col gap-1.5 bg-linear-to-b from-transparent to-black/20">
        {/* Baha */}
        <div className="text-brand-orange font-bold text-lg tracking-tight">
          {typeof price === "number" ? price.toLocaleString() : price} {currency}
        </div>

        {/* Maşynyň ady / Yyly */}
        <Link to={link}>
        <h3 className="text-slate-100 font-semibold text-base truncate group-hover:text-white transition-colors">
          {title}
        </h3>
        </Link>

        {/* Ýeri we Wagty */}
        <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
          <div className="flex items-center gap-1 truncate">
            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="truncate">{location}</span>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span>{dateText}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarCard;