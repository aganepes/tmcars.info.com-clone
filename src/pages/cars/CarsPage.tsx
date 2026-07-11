import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Car, MapPin, Clock, Filter } from 'lucide-react';

export function CarsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('q') || '');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchParams({ q: search });
  };

  // Mock data
  const cars = [
    { id: 1, title: 'Toyota Camry 2022', price: '45,000 TMT', location: 'Ашхабад', date: '2 gun oz' },
    { id: 2, title: 'Hyundai Sonata 2021', price: '32,500 TMT', location: 'Ашхабад', date: '3 gun oz' },
    { id: 3, title: 'BMW X5 2020', price: '68,000 TMT', location: 'Мары', date: '5 gun oz' },
    { id: 4, title: 'Lexus ES 350 2019', price: '52,500 TMT', location: 'Ашхабад', date: '1 hepde oz' },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Автомобили</h1>
        <Button className="gap-2">
          <Filter className="h-4 w-4" />
          Фильтр
        </Button>
      </div>

      {/* Search */}
      <form onSubmit={handleSearch} className="flex gap-2 mb-4">
        <Input
          placeholder="Поиск автомобилей..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1"
        />
        <Button type="submit">Поиск</Button>
      </form>

      {/* Results */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cars.map((car) => (
          <Card key={car.id} className="overflow-hidden">
            <div className="aspect-[4/3] bg-muted flex items-center justify-center">
              <Car className="h-12 w-12 text-muted-foreground/30" />
            </div>
            <CardContent className="p-4">
              <Link to={`/cars/${car.id}`}>
                <h3 className="font-semibold hover:text-primary">{car.title}</h3>
              </Link>
              <p className="text-xl font-bold text-primary">{car.price}</p>
              <div className="mt-2 flex items-center gap-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {car.location}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {car.date}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default CarsPage