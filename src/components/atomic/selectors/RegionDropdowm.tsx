import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown, MapPin } from "lucide-react";
import { useTranslation } from 'react-i18next';
import { useRegion, RegionData } from "@/store/global/useRegion";

const RegionDropdowm = () => {
  const { regionId, changeRegion } = useRegion();
  const { t } = useTranslation();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="hover:cursor-pointer flex items-center gap-1 px-3 py-1.5 text-sm font-medium">
        <MapPin className="h-4 w-4 text-amber-600" />
        <span>{t(`header.location.${regionId}`)}</span>
        <ChevronDown className="h-3 w-3" />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-40 p-2 border">
        {RegionData.map((region) => (
          <DropdownMenuItem
            key={region.id}
            onClick={() => changeRegion(region.id)}
            className={`cursor-pointer rounded-lg px-3 py-2 ${regionId === region.id
              ? "bg-gray-100 dark:bg-background text-amber-600 dark:text-amber-500"
              : ""
              }`}
          >
            <div className="flex items-center gap-2 w-full">
              {t(`header.location.${region.id}`)}
            </div>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu >
  )
}

export default RegionDropdowm;