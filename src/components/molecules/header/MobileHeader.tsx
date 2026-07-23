import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  LogIn,
  Menu,
  UserCircle,
  Crown,
  Moon,
  Sun,
  Languages,
  User,
  MessageCircle,
  LogOut,
  BriefcaseBusiness,
  ShoppingBasket,
  Star,
  LayoutPanelLeft,
} from "lucide-react";
import { FaCarRear } from "react-icons/fa6";
import { Link } from "react-router-dom";
import logoURL from "@/assets/logoV5.png";
import NotificitionHeaderButton from "@/components/atomic/buttons/NotificitionHeaderButton";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";
import { Switch } from "@/components/ui/switch";

const user = {
  name: "Aganepes",
  phoneNumber: "+93361363517",
  imageURL: "/avatar.jpg",
};

interface NavItem {
  icon: React.ElementType | React.ElementType[];
  label: string | string[];
  key?: string;
  href?: string;
  isActive?: boolean;
  isPremium?: boolean;
}

const mainNavItems: NavItem[] = [
  { icon: LayoutPanelLeft, label: "sidebar.home", href: "/" },
  { icon: FaCarRear, label: "sidebar.cars", href: "/cars" },
  { icon: BriefcaseBusiness, label: "sidebar.auto_parts", href: "/parts" },
  { icon: ShoppingBasket, label: "sidebar.ads", href: "/ads" },
  { icon: Star, label: "sidebar.sellers", href: "/sellers" },
  { icon: Crown, label: "sidebar.premium", href: "/premium", isPremium: true },
];
const bottomNavItems: NavItem[] = [
  {
    icon: [Sun, Moon],
    label: ["sidebar.light_mode", "sidebar.dark_mode"],
    key: "theme",
  },
  { icon: Languages, label: "sidebar.language", key: "lang" },
  { icon: User, label: "sidebar.my_profile", href: "/profile" },
  { icon: MessageCircle, label: "sidebar.chat", href: "/chat" },
];

const MobileHeader: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const { theme, setTheme, resolvedTheme } = useTheme();
  const isDarkMode = (resolvedTheme || theme) === "dark";
  const onThemeToggle = () => {
    console.log(resolvedTheme, theme);
    setTheme(resolvedTheme == "dark" ? "light" : "dark");
  };

  const onLanguageToggle = (value: "en" | "tm" | "ru") => {
    i18n.changeLanguage(value);
  };

  return (
    <div className="max-[860px]:flex hidden w-full p-2 bg-brand-blue-royal  sticky top-0 z-50 backdrop-blur-xl supports-backdrop-filter:bg-brand-blue-royal/50">
      <Sheet>
        {/* header */}
        <div className="flex justify-between w-full">
          <SheetTrigger>
            <button className="cursor-pointer">
              <Menu className="h-6 w-6 text-white" />
            </button>
          </SheetTrigger>
          <Link to="/" className="text-xl font-bold text-primary">
            <img src={logoURL} className="h-8" />
          </Link>
          <NotificitionHeaderButton />
        </div>
        <SheetContent side="left" className="overflow-y-scroll scrollbar-none">
          <SheetHeader className="my-4 flex flex-col gap-2 items-center">
            <Link
              to="/"
              className={cn(
                "text-xl font-bold text-primary p-2 rounded-sm transition-colors",
                !isDarkMode && "bg-accent hover:bg-accent-foreground",
              )}
            >
              <img src={logoURL} className="h-8" />
            </Link>
            <div>
              {!isLoggedIn ? (
                <Link
                  to="/login"
                  onClick={() => setIsLoggedIn(true)}
                  className="flex gap-2 hover:text-primary transition-all mt-2"
                >
                  <LogIn className="h-4 w-4" />
                  <span>{t("header.auth.login")}</span>
                </Link>
              ) : (
                <Avatar
                  className="h-10 w-10 cursor-pointer flex flex-col items-center gap-1 group"
                  onClick={() => setIsLoggedIn(false)}
                >
                  {user.imageURL ? (
                    <AvatarImage
                      src={user.imageURL}
                      alt={t("header.auth.user")}
                    />
                  ) : (
                    <AvatarFallback>
                      {" "}
                      <UserCircle />{" "}
                    </AvatarFallback>
                  )}
                  <span className="group-hover:text-accent-foreground transition-colors">{user.name}</span>
                </Avatar>
              )}
            </div>
          </SheetHeader>

          {/* Divider */}
          <div className="h-0.5 shrink-0 bg-muted-foreground/20" />

          {/* Main Navigation */}
          <nav className="flex-1 px-3">
            {mainNavItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  to={item.href!}
                  className={cn(
                    "flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm font-medium transition-all hover:bg-accent hover:text-accent-foreground",
                    item.isActive
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground hover:text-foreground",
                    item.isPremium &&
                      "bg-linear-to-r from-amber-500/10 to-amber-600/10 text-amber-600 hover:from-amber-500/20 hover:to-amber-600/20 dark:from-amber-400/10 dark:to-amber-500/10 dark:text-amber-400",
                  )}
                >
                  {!Array.isArray(Icon) && (
                    <Icon className="h-4.5 w-4.5 shrink-0" />
                  )}
                  <span className="flex-1">{t(item.label)}</span>
                  {item.isPremium && (
                    <span className="rounded-full bg-amber-500/20 px-2 py-0.5 text-[10px] font-semibold text-amber-600 dark:bg-amber-400/20 dark:text-amber-400">
                      PRO
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Divider */}
          <div className="h-0.5 shrink-0 bg-muted-foreground/20" />

          {/* Bottom Navigation */}
          <nav className="px-3 pb-4">
            {bottomNavItems.map((item) => {
              let Icon = item.icon;
              if (
                item?.key == "theme" &&
                Array.isArray(Icon) &&
                Array.isArray(item.label)
              ) {
                Icon = isDarkMode ? Icon[0] : Icon[1];
                const label = isDarkMode ? t(item.label[0]) : t(item.label[1]);
                return (
                  <button
                    onClick={onThemeToggle}
                    className="flex w-full items-center gap-3 rounded-sm pl-3 pr-1 py-2.5 text-sm font-medium text-muted-foreground transition-all hover:bg-accent hover:text-accent-foreground"
                  >
                    <Icon className="h-4.5 w-4.5 shrink-0" />
                    <span className="flex-1 text-left">{label}</span>
                    <span className="text-xs text-muted-foreground/70">
                      <Switch checked={isDarkMode} />
                    </span>
                  </button>
                );
              }
              if (item?.key === "lang" && !Array.isArray(Icon)) {
                return (
                  <button className="flex w-full items-center gap-3 rounded-sm pl-3 pr-1 py-2.5 text-sm font-medium text-muted-foreground transition-all hover:bg-accent hover:text-accent-foreground">
                    <Icon className="h-4.5 w-4.5 shrink-0" />
                    <span className="flex-1 text-left">{t(item.label)}</span>
                    <div className="flex gap-1">
                      <button
                        onClick={() => onLanguageToggle("tm")}
                        className="text-xs text-muted-foreground/70 hover:text-accent-foreground bg-accent p-2 cursor-pointer rounded-sm"
                      >
                        TM
                      </button>
                      <button
                        onClick={() => onLanguageToggle("ru")}
                        className="text-xs text-muted-foreground/70 hover:text-accent-foreground bg-accent p-2 cursor-pointer rounded-sm"
                      >
                        RU
                      </button>
                      <button
                        onClick={() => onLanguageToggle("en")}
                        className="text-xs text-muted-foreground/70 hover:text-accent-foreground bg-accent p-2 cursor-pointer rounded-sm"
                      >
                        EN
                      </button>
                    </div>
                  </button>
                );
              }
              return (
                <Link
                  to={item.href!}
                  className="flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm font-medium text-muted-foreground transition-all hover:bg-accent hover:text-accent-foreground"
                >
                  {!Array.isArray(Icon) && (
                    <Icon className="h-4.5 w-4.5 shrink-0" />
                  )}
                  <span>{t(item.label)}</span>
                </Link>
              );
            })}
          </nav>

          {/* Footer */}
          <SheetFooter>
            {isLoggedIn && (
              <button className="flex w-full items-center gap-2 rounded-sm px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary cursor-pointer">
                <LogOut className="h-4 w-4" />
                <span>{t("header.auth.logout")}</span>
              </button>
            )}
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  );
};
export default MobileHeader;
