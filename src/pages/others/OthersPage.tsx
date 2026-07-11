import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, Upload, Check } from 'lucide-react';
import { useState } from 'react';

export function OthersPage() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        navigate('/profile');
      }, 1500);
    }, 1500);
  };

  return (
    <div>
      <Button
        variant="ghost"
        className="gap-2 mb-4"
        onClick={() => navigate(-1)}
      >
        <ArrowLeft className="h-4 w-4" />
        Yza
      </Button>

      <Card>
        <CardHeader>
          <h1 className="text-2xl font-bold">Добавить автомобиль</h1>
          <p className="text-sm text-muted-foreground">
            Заполните все поля для публикации объявления
          </p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Info */}
            <div className="space-y-4">
              <h3 className="font-semibold">Основная информация</h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>Марка *</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Выберите марку" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="toyota">Toyota</SelectItem>
                      <SelectItem value="hyundai">Hyundai</SelectItem>
                      <SelectItem value="bmw">BMW</SelectItem>
                      <SelectItem value="mercedes">Mercedes-Benz</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Модель *</Label>
                  <Input placeholder="Например: Camry" />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="space-y-2">
                  <Label>Год выпуска *</Label>
                  <Input type="number" placeholder="2023" />
                </div>
                <div className="space-y-2">
                  <Label>Пробег (км)</Label>
                  <Input type="number" placeholder="50000" />
                </div>
                <div className="space-y-2">
                  <Label>Состояние *</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Состояние" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="new">Новый</SelectItem>
                      <SelectItem value="excellent">Отличное</SelectItem>
                      <SelectItem value="good">Хорошее</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Price */}
            <div className="space-y-4">
              <h3 className="font-semibold">Цена</h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>Цена *</Label>
                  <Input type="number" placeholder="45000" />
                </div>
                <div className="space-y-2">
                  <Label>Валюта</Label>
                  <Select defaultValue="tmt">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="tmt">TMT</SelectItem>
                      <SelectItem value="usd">USD</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Location */}
            <div className="space-y-4">
              <h3 className="font-semibold">Местоположение</h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>Город/Велаят *</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Выберите город" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ashgabat">Ашхабад</SelectItem>
                      <SelectItem value="mary">Мары</SelectItem>
                      <SelectItem value="turkmenabat">Туркменабат</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Телефон *</Label>
                  <Input placeholder="99365999990" />
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-4">
              <h3 className="font-semibold">Описание</h3>
              <div className="space-y-2">
                <Label>Заголовок объявления *</Label>
                <Input placeholder="Toyota Camry 2022, отличное состояние" />
              </div>
              <div className="space-y-2">
                <Label>Описание *</Label>
                <Textarea
                  placeholder="Подробное описание автомобиля..."
                  className="min-h-[150px]"
                />
              </div>
            </div>

            {/* Submit */}
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
              <Button variant="outline" type="button" onClick={() => navigate(-1)}>
                Отмена
              </Button>
              <Button type="submit" disabled={isSubmitting} className="gap-2">
                {isSubmitting ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-background border-t-transparent" />
                    Публикация...
                  </>
                ) : isSuccess ? (
                  <>
                    <Check className="h-4 w-4" />
                    Опубликовано!
                  </>
                ) : (
                  <>
                    <Upload className="h-4 w-4" />
                    Опубликовать объявление
                  </>
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

export default OthersPage