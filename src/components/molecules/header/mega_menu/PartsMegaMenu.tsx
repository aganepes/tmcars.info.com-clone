import React from "react";
import { useTranslation } from "react-i18next";

import toolsImg from "@/assets/parts/tools.jpg";
import batteriesImg from "@/assets/parts/batteries.jpg";
import accessoriesImg from "@/assets/parts/accessories.jpg";
import partsImg from "@/assets/parts/parts.jpg";
import wheelsImg from "@/assets/parts/wheels.jpg";
import oilsImg from "@/assets/parts/oils.jpg";
import { Link } from "react-router-dom";

interface ServiceItem {
  key: string;
  fallback: string;
  link: string;
}

interface PartCardItem extends ServiceItem {
  img: string;
}

const servicesList: ServiceItem[] = [
  {
    key: "header.mega_menu.parts.engine",
    fallback: "Dwigatelleriň hyzmaty we bejergisi",
    link: "services/all/engine",
  },
  {
    key: "header.mega_menu.parts.gearbox",
    fallback: "Geçiriş gutusynyň bejergisi",
    link: "services/all/gearbox",
  },
  {
    key: "header.mega_menu.parts.body",
    fallback: "Kuzow bejergisi",
    link: "services/all/body",
  },
  {
    key: "header.mega_menu.parts.chassis",
    fallback: "Ýöriş bölegi, balansirleme, razwal",
    link: "services/all/chassis",
  },
  {
    key: "header.mega_menu.parts.electrics",
    fallback: "Maşynlarda elektrik bejergisi",
    link: "services/all/electrics",
  },
  {
    key: "header.mega_menu.parts.diagnostics",
    fallback: "Kompýuter diagnostikasy",
    link: "services/all/diagnostics",
  },
  {
    key: "header.mega_menu.parts.restoration",
    fallback: "Awtoulaglary we zapas çäkleri restawrasiýa",
    link: "services/all/restoration",
  },
  {
    key: "header.mega_menu.parts.other",
    fallback: "Beýleki",
    link: "services/all/other",
  },
];

const partCards: PartCardItem[] = [
  {
    key: "header.mega_menu.parts.tools.tools",
    fallback: "Awtogurallar",
    img: toolsImg,
    link: "parts/all/tools",
  },
  {
    key: "header.mega_menu.parts.tools.batteries",
    fallback: "Akkumulýatorlar",
    img: batteriesImg,
    link: "parts/all/batteries",
  },
  {
    key: "header.mega_menu.parts.tools.accessories",
    fallback: "Aksesuarlar",
    img: accessoriesImg,
    link: "parts/all/accessories",
  },
  {
    key: "header.mega_menu.parts.parts.parts",
    fallback: "Zapas çäkler",
    img: partsImg,
    link: "parts/all/spare-parts",
  },
  {
    key: "header.mega_menu.parts.parts.wheels",
    fallback: "Tegirmenler (Tekerler)",
    img: wheelsImg,
    link: "parts/all/wheels",
  },
  {
    key: "header.mega_menu.parts.parts.oils",
    fallback: "Ýaglar we awtohimiýa",
    img: oilsImg,
    link: "parts/all/oils",
  },
];

const PartsMegaMenu: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="w-3xl p-4 flex gap-8">
      <div className="w-1/4 flex flex-col gap-2 border-r border-border pr-8">
        <Link
          to="services/all"
          className="font-semibold text-base mb-2 hover:text-primary transition-all duration-300"
        >
          {t("header.mega_menu.parts.title", "Hyzmatlar")}
        </Link>

        {servicesList.map((service, index) => (
          <Link
            key={index}
            to={service.link}
            className="text-sm text-foreground hover:text-primary transition-all duration-300"
          >
            {t(service.key, service.fallback)}
          </Link>
        ))}
      </div>

      <div className="w-3/4 grid grid-cols-3 gap-6 items-center">
        {partCards.map((card, idx) => (
          <Link
            key={idx}
            to={card.link}
            className="flex flex-col items-center group transition duration-300"
          >
            
            <div className="w-full h-32 flex items-center justify-center transition-transform duration-300 group-hover:scale-[1.02]">
              <img
                src={card.img}
                alt={card.fallback}
              />
            </div>
            <span className="text-xs font-medium group-hover:text-primary transition-colors duration-300 text-center">
              {t(card.key, card.fallback)}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default PartsMegaMenu;
