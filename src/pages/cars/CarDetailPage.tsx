import { useParams, useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Car, MapPin, Phone, ArrowLeft, Heart, Share2 } from 'lucide-react';

export function CarDetailPage() {
  const { carId } = useParams<{ carId: string }>();
  const navigate = useNavigate();

  // Mock data
  const car = {
    id: Number(carId),
    title: 'Toyota Camry 2022',
    price: '45,000 TMT',
    location: 'Ашхабад',
    date: '2 gun oz',
    description: 'Ajaýyp ýagdaýda, 50,000 km, benzin, awtomat, 2.5 L',
    specs: {
      brand: 'Toyota',
      model: 'Camry',
      year: '2022',
      engine: '2.5 L',
      transmission: 'Awtomat',
      color: 'Ak',
    },
  };

  return (
    <div>
      {/* Back button */}
      <Button
        variant="ghost"
        className="gap-2 mb-4"
        onClick={() => navigate(-1)}
      >
        <ArrowLeft className="h-4 w-4" />
        Yza
      </Button>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-4">
          {/* Image */}
          <Card>
            <div className="aspect-[16/9] bg-muted flex items-center justify-center">
              <Car className="h-20 w-20 text-muted-foreground/30" />
            </div>
          </Card>

          {/* Title & Price */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h1 className="text-2xl font-bold">{car.title}</h1>
                  <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    {car.location}
                    <span>•</span>
                    {car.date}
                  </div>
                </div>
                <div className="text-2xl font-bold text-primary">{car.price}</div>
              </div>
            </CardContent>
          </Card>

          {/* Description */}
          <Card>
            <CardContent className="p-4">
              <h3 className="font-semibold mb-2">Описание</h3>
              <p className="text-muted-foreground">{car.description}</p>
            </CardContent>
          </Card>

          {/* Specs */}
          <Card>
            <CardContent className="p-4">
              <h3 className="font-semibold mb-2">Характеристики</h3>
              <div className="grid grid-cols-2 gap-2">
                {Object.entries(car.specs).map(([key, value]) => (
                  <div key={key} className="flex justify-between border-b py-2">
                    <span className="text-sm text-muted-foreground">
                      {key.charAt(0).toUpperCase() + key.slice(1)}
                    </span>
                    <span className="text-sm font-medium">{value}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          <Card>
            <CardContent className="p-4 space-y-3">
              <Button className="w-full gap-2">
                <Phone className="h-4 w-4" />
                Показать номер
              </Button>
              <Button variant="outline" className="w-full gap-2">
                <Heart className="h-4 w-4" />
                Избранное
              </Button>
              <Button variant="outline" className="w-full gap-2">
                <Share2 className="h-4 w-4" />
                Поделиться
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <h4 className="font-semibold mb-2">Похожие объявления</h4>
              <div className="space-y-2">
                {[1, 2, 3].map((i) => (
                  <Link key={i} to={`/cars/${i}`} className="block">
                    <div className="flex items-center gap-2 rounded p-2 hover:bg-muted">
                      <Car className="h-8 w-8 text-muted-foreground/30" />
                      <div>
                        <p className="text-sm font-medium">Toyota Camry 202{i}</p>
                        <p className="text-sm font-bold text-primary">45,000 TMT</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default CarDetailPage