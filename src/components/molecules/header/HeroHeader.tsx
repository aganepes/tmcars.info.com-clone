import ThemeSwitch from "@/components/atomic/selectors/ThemeSwitch";
import RegionDropdowm from "@/components/atomic/selectors/RegionDropdowm";
import LanguagesDropdown from "@/components/atomic/selectors/LanguagesDropdown";
import GlobalSearch from "./search/GlobalSearch";
import NotificitionHeaderButton from "@/components/atomic/buttons/NotificitionHeaderButton";
import MessageHeaderButton from "@/components/atomic/buttons/MessageHeaderButton";
import UserMenu from "@/components/atomic/headers/UserMenu";
import DateHeader from "@/components/atomic/headers/DatePicker";


const MacroHeader = () => {
  return (
      <div className="max-[860px]:hidden flex gap-3 h-20 w-full max-w-7xl items-center justify-between px-2 lg:px-6 border-b">
        {/* Region & Language */}
        <div className="flex items-baseline gap-3 text-sm">
          <RegionDropdowm/>
          <div className="flex gap-2 flex-wrap">

          <DateHeader/>
          <LanguagesDropdown/>
          </div>
        </div>

        {/* Search */}
        <GlobalSearch/>

        {/* Actions */}
        <div className="flex items-center gap-2 pr-1">
          {/* Login Button */}
          <UserMenu />
          <MessageHeaderButton/>
          <NotificitionHeaderButton/>
          <ThemeSwitch/>
        </div>
      </div>
  );
};

export default MacroHeader;