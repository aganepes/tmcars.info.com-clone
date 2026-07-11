import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown, Globe } from "lucide-react";
import { useTranslation } from "react-i18next";

const languages = [
  { label: "Русский", value: "ru" },
  { label: "Türkmençe", value: "tm" },
  { label: "English", value: "en" },
];

const LanguagesDropdown = () => {
  const { t, i18n } = useTranslation();
  console.log(i18n.language)
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex items-center gap-1 px-2 py-1 text-sm font-medium hover:cursor-pointer">
          <Globe className="h-4 w-4 text-amber-500" />
          <span>{t('header.language')}</span>
          <ChevronDown className="h-3 w-3" />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-40 border">
        {languages.map((lang) => (
          <DropdownMenuItem
            key={lang.value}
            onClick={() => i18n.changeLanguage(lang.value)}
            className={`cursor-pointer rounded-lg px-3 py-2 ${lang.value === i18n.language
              ? "bg-gray-100 dark:bg-background text-amber-600 dark:text-amber-500"
              : ""
              }`}
          >
            {lang.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default LanguagesDropdown;