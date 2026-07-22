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

const navLinks: {
  id: string;
  path: string;
  label: string;
  description: string;
  MenuContent?: React.JSX.Element;
}[] = [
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
                  <NavigationMenuTrigger>
                    <NavigationMenuLink
                      className={navigationMenuTriggerStyle()}
                    >
                      <Link
                        to={link.path}
                        className={
                          currentPath.includes(link.path)
                            ? "text-amber-500"
                            : ""
                        }
                      >
                        {t(link.label)}
                      </Link>
                    </NavigationMenuLink>
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    {link.MenuContent}
                  </NavigationMenuContent>
                </NavigationMenuItem>
              ) : (
                <NavigationMenuItem>
                  <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                    <Link
                      to={link.path}
                      className={
                        currentPath.includes(link.path) ? "text-amber-500" : ""
                      }
                    >
                      {t(link.label)}
                    </Link>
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

/* 

const components: { title: string; href: string; description: string }[] = [
  {
    title: "Alert Dialog",
    href: "/docs/primitives/alert-dialog",
    description:
      "A modal dialog that interrupts the user with important content and expects a response.",
  },
  {
    title: "Hover Card",
    href: "/docs/primitives/hover-card",
    description:
      "For sighted users to preview content available behind a link.",
  },
  {
    title: "Progress",
    href: "/docs/primitives/progress",
    description:
      "Displays an indicator showing the completion progress of a task, typically displayed as a progress bar.",
  },
  {
    title: "Scroll-area",
    href: "/docs/primitives/scroll-area",
    description: "Visually or semantically separates content.",
  },
  {
    title: "Tabs",
    href: "/docs/primitives/tabs",
    description:
      "A set of layered sections of content—known as tab panels—that are displayed one at a time.",
  },
  {
    title: "Tooltip",
    href: "/docs/primitives/tooltip",
    description:
      "A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it.",
  },
]

export function NavigationMenuDemo() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="w-96">
              <ListItem href="/docs" title="Introduction">
                Re-usable components built with Tailwind CSS.
              </ListItem>
              <ListItem href="/docs/installation" title="Installation">
                How to install dependencies and structure your app.
              </ListItem>
              <ListItem href="/docs/primitives/typography" title="Typography">
                Styles for headings, paragraphs, lists...etc
              </ListItem>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem className="hidden md:flex">
          <NavigationMenuTrigger>Components</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[400px] gap-2 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
              {components.map((component) => (
                <ListItem
                  key={component.title}
                  title={component.title}
                  href={component.href}
                >
                  {component.description}
                </ListItem>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>With Icon</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[200px]">
              <li>
                <NavigationMenuLink render={<Link href="#" className="flex-row items-center gap-2"><CircleAlertIcon />Backlog</Link>} />
                <NavigationMenuLink render={<Link href="#" className="flex-row items-center gap-2"><CircleDashedIcon />To Do</Link>} />
                <NavigationMenuLink render={<Link href="#" className="flex-row items-center gap-2"><CircleCheckIcon />Done</Link>} />
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink className={navigationMenuTriggerStyle()} render={<Link href="/docs">Docs</Link>} />
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
} */
