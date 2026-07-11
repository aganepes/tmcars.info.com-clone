import { AvatarFallback, AvatarImage, Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Text } from "@radix-ui/themes"
import { LogIn, LogOut, Settings, UserCircle } from "lucide-react"
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

const user = {
  name: "Aganepes",
  phoneNumber: "+93361363517",
  imageURL: "/avatar.jpg"
}

const UserMenu: React.FC = () => {
  const { t } = useTranslation();
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  if (!isLoggedIn) {
    return (
      <Link to="/login">
        <Button variant="ghost" className="hover:bg-transparent" onClick={() => setIsLoggedIn(true)}>
          <LogIn className="h-4 w-4" />
          <Text>{t('header.auth.login')}</Text>
        </Button>
      </Link>
    );
  }
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Avatar className="h-8">
          {user.imageURL ? (<AvatarImage src={user.imageURL} alt={t("header.auth.user")} />) : (<AvatarFallback> <UserCircle /> </AvatarFallback>)}
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        className="w-40"
        align="end"
      >
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">
              {t("header.auth.user")}
            </p>
            <p className="text-xs leading-none">
              {user.phoneNumber}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <Link to='/profile'>
          <DropdownMenuItem className="cursor-pointer">
            <UserCircle className="mr-2 h-4 w-4" />
            <span>{t("header.auth.profile")}</span>
          </DropdownMenuItem>
        </Link>
        <Link to='/profile/setting'>
          <DropdownMenuItem className="cursor-pointer">
            <Settings className="mr-2 h-4 w-4" />
            <span>{t("header.auth.settings")}</span>
          </DropdownMenuItem>
        </Link>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="cursor-pointer" onClick={() => setIsLoggedIn(false)}>
          <LogOut className="mr-2 h-4 w-4" />
          <span>{t("header.auth.logout")}</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserMenu;