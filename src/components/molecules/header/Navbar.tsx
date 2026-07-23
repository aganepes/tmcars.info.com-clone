import { Link, useLocation } from "react-router-dom";
import * as React from "react";
import logoURL from "@/assets/logoV5.png";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import CarsMegaMenu from "./mega_menu/CarsMegaMenu";
import SpecialMegaMenu from "./mega_menu/SpecialMegaMenu";
import PartsMegaMenu from "./mega_menu/PartsMegaMenu";
import AddProductButton from "@/components/atomic/buttons/AddProductButton";
import OthersMegaMenu from "./mega_menu/OthersMegaMenu";
import { useTranslation } from "react-i18next";

interface NavLink {
  id: string;
  path: string;
  label: string;
  description: string;
  MenuContent?: React.JSX.Element;
}

export const navLinks: NavLink[] = [
  {
    id: "cars",
    path: "/cars",
    label: "header.nav.cars",
    description: "header.nav.carsDesc",
    MenuContent: <CarsMegaMenu />,
  },
  {
    id: "special",
    path: "/special",
    label: "header.nav.special",
    description: "header.nav.specialDesc",
    MenuContent: <SpecialMegaMenu />,
  },
  {
    id: "parts",
    path: "/parts",
    label: "header.nav.parts",
    description: "header.nav.partsDesc",
    MenuContent: <PartsMegaMenu />,
  },
  {
    id: "sellers",
    path: "/sellers",
    label: "header.nav.sellers",
    description: "header.nav.sellersDesc",
    MenuContent: <OthersMegaMenu />,
  },
  {
    id: "ads",
    path: "/ads",
    label: "header.nav.ads",
    description: "header.nav.adsDesc",
  },
  {
    id: "news",
    path: "/news",
    label: "header.nav.news",
    description: "header.nav.newsDesc",
  },
];

const Navbar = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const currentPath = location.pathname;
  return (
    <nav className="max-[860px]:hidden flex border-b px-2 lg:px-6 bg-brand-blue-royal  sticky top-0 z-50 w-full backdrop-blur-xl supports-backdrop-filter:bg-brand-blue-royal/50">
      <div className="flex h-16 w-full items-center justify-between gap-2">
        <Link
          to="/"
          className="text-xl font-bold text-primary max-[940px]:hidden"
        >
          <img src={logoURL} className="h-8" />
        </Link>
        <NavigationMenu className="w-full flex flex-1">
          <NavigationMenuList className="w-full">
            {navLinks.map((link) => {
              return link.MenuContent ? (
                <NavigationMenuItem>
                  <NavigationMenuTrigger
                    className={
                      currentPath.includes(link.path)
                        ? "bg-brand-orange text-white"
                        : "text-white"
                    }
                  >
                    <NavigationMenuLink
                      className={navigationMenuTriggerStyle()}
                    >
                      <Link to={link.path}>{t(link.label)}</Link>
                    </NavigationMenuLink>
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    {link.MenuContent}
                  </NavigationMenuContent>
                </NavigationMenuItem>
              ) : (
                <NavigationMenuItem
                  className={
                    currentPath.includes(link.path)
                      ? "bg-brand-orange text-white"
                      : "text-white"
                  }
                >
                  <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                    <Link to={link.path}>{t(link.label)}</Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              );
            })}
          </NavigationMenuList>
        </NavigationMenu>
        {/* product button */}
        <AddProductButton />
      </div>
    </nav>
  );
};

export default Navbar;
