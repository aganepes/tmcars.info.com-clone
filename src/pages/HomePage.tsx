import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Car, ChevronRight } from 'lucide-react';

function Home() {
  return (<div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Новые автомобили</h1>
        <Link to="/cars">
          <Button variant="link" className="gap-1">
            Все <ChevronRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i} className="overflow-hidden">
            <div className="aspect-[4/3] bg-muted flex items-center justify-center">
              <Car className="h-12 w-12 text-muted-foreground/30" />
            </div>
            <CardContent className="p-4">
              <h3 className="font-semibold">Toyota Camry 2022</h3>
              <p className="text-xl font-bold text-primary">45,000 TMT</p>
              <Link to={`/cars/${i}`}>
                <Button variant="outline" size="sm" className="mt-2 w-full">
                  Подробнее
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>)
}

export default Home