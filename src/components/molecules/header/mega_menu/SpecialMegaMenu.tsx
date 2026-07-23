import React from "react";
import { useTranslation } from "react-i18next";

import trucksBody from "@/assets/body/truck.png";
import tractorsBody from "@/assets/body/artic.png";
import trailersBody from "@/assets/body/trailer.png";
import agriculturalBody from "@/assets/body/agricultural.png";
import constructionBody from "@/assets/body/construction.png";
import forkliftsBody from "@/assets/body/forklifts.png";
import cranesBody from "@/assets/body/crane.png";
import excavatorsBody from "@/assets/body/dredge.png";
import bulldozersBody from "@/assets/body/bulldozers.png";
import municipalBody from "@/assets/body/municipal.png";
import { Link } from "react-router-dom";

interface TechItem {
  key: string;
  fallback: string;
  img: string;
  link: string;
}

const leftCategories = [
  { key: "header.mega_menu.cars.white_colors", link: "cars/all/white-colors" },
  { key: "header.mega_menu.cars.credit", link: "cars/all/credit" },
  { key: "header.mega_menu.cars.vip", link: "cars/all/vip" },
  { key: "header.mega_menu.cars.new_cars", link: "cars/all/new-cars" },
  { key: "header.mega_menu.cars.suv", link: "cars/all/suv" },
  { key: "header.mega_menu.cars.trucks", link: "cars/all/trucks" },
  { key: "header.mega_menu.cars.construction", link: "cars/all/construction" },
  { key: "header.mega_menu.cars.motorcycles", link: "cars/all/motorcycles" },
];

const techColumns: TechItem[][] = [
  [
    {
      key: "header.mega_menu.spestehnika.trucks",
      fallback: "Ýük awtomobilleri",
      img: trucksBody,
      link: "spestehnika/all/trucks",
    },
    {
      key: "header.mega_menu.spestehnika.tractors",
      fallback: "Sedyel tçagç",
      img: tractorsBody,
      link: "spestehnika/all/tractors",
    },
  ],
  [
    {
      key: "header.mega_menu.spestehnika.trailers",
      fallback: "Tirkegler we ýarym tirkegler",
      img: trailersBody,
      link: "spestehnika/all/trailers",
    },
    {
      key: "header.mega_menu.spestehnika.agricultural",
      fallback: "Oba hojalyk tehnikasy",
      img: agriculturalBody,
      link: "spestehnika/all/agricultural",
    },
  ],
  [
    {
      key: "header.mega_menu.spestehnika.construction_equipment",
      fallback: "Gurluşyk tehnikasy",
      img: constructionBody,
      link: "spestehnika/all/construction-equipment",
    },
    {
      key: "header.mega_menu.spestehnika.forklifts",
      fallback: "Awtobaglaýjylar",
      img: forkliftsBody,
      link: "spestehnika/all/forklifts",
    },
  ],
  [
    {
      key: "header.mega_menu.spestehnika.cranes",
      fallback: "Awtokranlar",
      img: cranesBody,
      link: "spestehnika/all/cranes",
    },
    {
      key: "header.mega_menu.spestehnika.excavators",
      fallback: "Ekskawatorlar",
      img: excavatorsBody,
      link: "spestehnika/all/excavators",
    },
  ],
  [
    {
      key: "header.mega_menu.spestehnika.bulldozers",
      fallback: "Buldozerler",
      img: bulldozersBody,
      link: "spestehnika/all/bulldozers",
    },
    {
      key: "header.mega_menu.spestehnika.municipal",
      fallback: "Kommunal tehnika",
      img: municipalBody,
      link: "spestehnika/all/municipal",
    },
  ],
];

const SpestehnikaMegaMenu: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="w-3xl p-4 flex gap-8">
      <div className="w-1/4 flex flex-col gap-2 border-r border-border pr-8">
        <Link
          to="cars/all"
          className="font-semibold text-base mb-2 hover:text-primary transition-all duration-300"
        >
          {t("header.mega_menu.cars.title", "Awtomobiller")}
        </Link>

        {leftCategories.map((cat, index) => (
          <Link
            key={index}
            to={cat.link}
            className="text-sm text-foreground hover:text-primary transition-all duration-300"
          >
            {t(cat.key)}
          </Link>
        ))}
      </div>

      <div className="w-3/4 grid grid-cols-5 gap-4 items-start pt-4">
        {techColumns.map((column, colIdx) => (
          <div key={colIdx} className="flex flex-col gap-12">
            {column.map((item, itemIdx) => (
              <Link
                key={itemIdx}
                to={item.link}
                className="flex flex-col items-center text-center group transition duration-200"
              >
                <div className="h-16 flex items-center justify-center mb-4 transition-transform duration-200 group-hover:scale-105">
                  <img
                    src={item.img}
                    alt={item.fallback}
                  />
                </div>

                <span className="text-xs font-medium group-hover:text-primary transition-colors duration-150 line-clamp-2 px-1 h-8">
                  {t(item.key, item.fallback)}
                </span>
              </Link>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};


export default SpestehnikaMegaMenu;