import React from "react";
import { useTranslation } from "react-i18next";

import toyotaBrand from "@/assets/brand/toyota.png";
import lexusBrand from "@/assets/brand/lexus.png";
import bmwBrand from "@/assets/brand/bmw.png";
import mercedesBrand from "@/assets/brand/mercedes-benz.png";
import hyundaiBrand from "@/assets/brand/hyundai.png";
import nissanBrand from "@/assets/brand/nissan.png";
import vwBrand from "@/assets/brand/volkswagen.png";
import chevroletBrand from "@/assets/brand/chevrolet.png";
import mazdaBrand from "@/assets/brand/mazda.png";
import infinitiBrand from "@/assets/brand/infiniti.png";
import { Link } from "react-router-dom";

interface BrandItem {
  name: string;
  count: number;
  link: string;
}

const categories = [
  { key: "header.mega_menu.cars.white_colors", link: "cars/all/white-colors" },
  { key: "header.mega_menu.cars.credit", link: "cars/all/credit" },
  { key: "header.mega_menu.cars.vip", link: "cars/all/vip" },
  { key: "header.mega_menu.cars.new_cars", link: "cars/all/new-cars" },
  { key: "header.mega_menu.cars.suv", link: "cars/all/suv" },
  { key: "header.mega_menu.cars.trucks", link: "cars/all/trucks" },
  { key: "header.mega_menu.cars.construction", link: "cars/all/construction" },
  { key: "header.mega_menu.cars.motorcycles", link: "cars/all/motorcycles" },
];

const topBrands = [
  { img: toyotaBrand, alt: "Toyota", link: "cars/all/toyota" },
  { img: lexusBrand, alt: "Lexus", link: "cars/all/lexus" },
  { img: bmwBrand, alt: "BMW", link: "cars/all/bmw" },
  { img: mercedesBrand, alt: "Mercedes-Benz", link: "cars/all/mercedes-benz" },
  { img: hyundaiBrand, alt: "Hyundai", link: "cars/all/hyundai" },
  { img: nissanBrand, alt: "Nissan", link: "cars/all/nissan" },
  { img: vwBrand, alt: "Volkswagen", link: "cars/all/volkswagen" },
  { img: chevroletBrand, alt: "Chevrolet", link: "cars/all/chevrolet" },
  { img: mazdaBrand, alt: "Mazda", link: "cars/all/mazda" },
  { img: infinitiBrand, alt: "Infiniti", link: "cars/all/infiniti" },
];

const CarsMegaMenu: React.FC = () => {
  const { t } = useTranslation();

  const brandsList: BrandItem[][] = [
    [
      { name: "Toyota", count: 14867, link: "cars/all/toyota" },
      { name: "Hyundai", count: 2583, link: "cars/all/hyundai" },
      { name: "Mazda", count: 105, link: "cars/all/mazda" },
      { name: "Audi", count: 97, link: "cars/all/audi" },
      { name: "Honda", count: 96, link: "cars/all/honda" },
      { name: "Mitsubishi", count: 796, link: "cars/all/mitsubishi" },
      { name: "Volvo", count: 285, link: "cars/all/volvo" },
      { name: "Kogel", count: 372, link: "cars/all/kogel" },
      { name: "Kamaz", count: 506, link: "cars/all/kamaz" },
      { name: "Iveco", count: 84, link: "cars/all/iveco" },
    ],
    [
      { name: "Lexus", count: 1862, link: "cars/all/lexus" },
      { name: "Genesis", count: 178, link: "cars/all/genesis" },
      { name: "Infiniti", count: 201, link: "cars/all/infiniti" },
      { name: "Jeep", count: 136, link: "cars/all/jeep" },
      { name: "Opel", count: 4179, link: "cars/all/opel" },
      { name: "DAF", count: 337, link: "cars/all/daf" },
      { name: "Waz", count: 7, link: "cars/all/waz" },
      { name: "UAZ", count: 357, link: "cars/all/uaz" },
      { name: "Maz", count: 383, link: "cars/all/maz" },
      { name: "Scania", count: 13, link: "cars/all/scania" },
    ],
    [
      { name: "BMW", count: 1929, link: "cars/all/bmw" },
      { name: "Volkswagen", count: 324, link: "cars/all/volkswagen" },
      { name: "Nissan", count: 1777, link: "cars/all/nissan" },
      { name: "Ford", count: 950, link: "cars/all/ford" },
      { name: "Peugeot", count: 70, link: "cars/all/peugeot" },
      { name: "Man", count: 188, link: "cars/all/man" },
      { name: "Citroen", count: 9, link: "cars/all/citroen" },
      { name: "Gaz", count: 924, link: "cars/all/gaz" },
      { name: "Howo", count: 41, link: "cars/all/howo" },
      { name: "Hidromek", count: 3, link: "cars/all/hidromek" },
    ],
    [
      { name: "Mercedes-Benz", count: 830, link: "cars/all/mercedes-benz" },
      { name: "Chevrolet", count: 121, link: "cars/all/chevrolet" },
      { name: "Kia", count: 1689, link: "cars/all/kia" },
      { name: "Lada", count: 2499, link: "cars/all/lada" },
      { name: "Chrysler", count: 29, link: "cars/all/chrysler" },
      { name: "Dodge", count: 11, link: "cars/all/dodge" },
      { name: "Renault", count: 70, link: "cars/all/renault" },
      { name: "Zil", count: 473, link: "cars/all/zil" },
      { name: "Ural", count: 190, link: "cars/all/ural" },
    ],
  ];

  return (
    <div className="w-3xl p-4 flex gap-8">
      
      <div className="w-1/4 flex flex-col gap-2 border-r border-border pr-8">
        <Link
          to="cars/all"
          className="font-semibold text-base mb-2 hover:text-primary transition-all duration-300"
        >
          {t("header.mega_menu.cars.title", "Awtomobiller")}
        </Link>

        {categories.map((cat, index) => (
          <Link
            key={index}
            to={cat.link}
            className="text-sm text-foreground hover:text-primary transition-all duration-300"
          >
            {t(cat.key)}
          </Link>
        ))}
      </div>

      <div className="w-3/4 flex flex-col gap-4">
      
        <div className="flex items-center gap-1 justify-between pb-1 border-b border-border">
          {topBrands.map((brand, idx) => (
            <Link
              key={idx}
              to={brand.link}
              className="pb-1 mb-2 border-b border-transparent hover:border-foreground transition duration-300"
              title={brand.alt}
            >
              <img
                src={brand.img}
                alt={brand.alt}
                className="h-10"
              />
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-4 gap-1 gap-x-6">
          {brandsList.map((column, colIdx) => (
            <div key={colIdx} className="flex flex-col gap-1.5">
              {column.map((brand, brandIdx) => (
                <Link
                  key={brandIdx}
                  to={brand.link}
                  className="flex justify-between items-center group cursor-pointer"
                >
                  <span className="text-xs  font-medium group-hover:text-primary  transition duration-150">
                    {brand.name}
                  </span>
                  <span className="text-ring text-sm font-mono">
                    {brand.count}
                  </span>
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CarsMegaMenu;
