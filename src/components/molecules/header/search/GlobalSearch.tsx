import { colors } from "@/components/colors";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react"
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import GlobalDialogSearch from "./GlobalDialogSearch";
import ResultSearchBar from "./ResultSearchBar";


const GlobalSearch: React.FC = () => {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState("");
  const [showResults, setShowResults] = useState(false);
  const menuRef = useRef(null);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);

    if (value.length > 2) {
      setShowResults(true);
    } else {
      setShowResults(false);
    }
  };

  const handleCloseResults = () => {
    setShowResults(false);
    setSearchQuery("");
  }

  useEffect(() => {
    function handleClickOutside(event:MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        handleCloseResults();
      }
    }

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showResults]);

  return (
    <>
      <div className="hidden min-[900px]:flex flex-1 max-w-md" id="global-search" ref={menuRef}>
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" color={colors["accent-orange"]} />
          <Input
            type="text"
            placeholder={t("header.search.placeholder")}
            value={searchQuery}
            onChange={handleSearchChange}
            className="w-full rounded-full pl-9 pr-4 py-2"
          />
          {showResults && <ResultSearchBar query={searchQuery} onClose={handleCloseResults} />}
        </div>
      </div>
      <GlobalDialogSearch />
    </>
  )
}

export default GlobalSearch;