import { Calendar } from "lucide-react"
import {timeHelpers} from "@/lib/dateFormat";
import { useTranslation } from "react-i18next";

const DateHeader = () => {
  const {i18n } = useTranslation();
  return (
    <div className="flex items-center gap-2 px-2">
      <Calendar className="h-4 w-4 text-amber-500" />
      <span>{timeHelpers.formatWithMonthUnit(i18n.language)}</span>
    </div>
  )
}

export default DateHeader;