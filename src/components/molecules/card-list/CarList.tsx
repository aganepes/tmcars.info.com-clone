import CarCard from "@/components/atomic/cards/CarCard";
import { carsData } from "@/data/cards";

export const CarList = () => {
  return (
    <div className="p-6 bg-slate-900 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
      {carsData.map((car) => (
        <CarCard
          key={car.id}
          id={car.id}
          image={car.image}
          price={car.price}
          currency={car.currency}
          title={car.title}
          location={car.location}
          link={car.link}
          dateText={car.dateText}
          isVip={car.isVip}
          brand={car.brand}
          onClick={() => console.log("Car clicked:", car.id)}
          onFavoriteToggle={(id, isFav) =>
            console.log(`Car ${id} favorite:`, isFav)
          }
        />
      ))}
    </div>
  );
};
