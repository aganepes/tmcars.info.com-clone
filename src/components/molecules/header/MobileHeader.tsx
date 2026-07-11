import { useState } from 'react'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button, Separator } from '@radix-ui/themes';
import { Menu } from 'lucide-react';
import NotificitionHeaderButton from '@/components/atomic/buttons/NotificitionHeaderButton';

const MobilHeader = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className='max-[860px]:flex hidden'>
      <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="1" className="lg:hidden rounded-full hover:bg-emerald-50">
            <Menu className="h-6 w-6" />
          </Button>
        </SheetTrigger>
        <SheetContent side="right" className="w-[300px] sm:w-[400px]">
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-emerald-600 via-yellow-500 to-red-600 text-white font-bold">
                T
              </div>
              <span className="bg-gradient-to-r from-emerald-600 via-yellow-500 to-red-600 bg-clip-text text-transparent">
                Türkmenistan
              </span>
            </SheetTitle>
          </SheetHeader>
          <Separator className="my-4" />
          <NotificitionHeaderButton/>
        </SheetContent>
      </Sheet>
    </div>
  )
}

export default MobilHeader