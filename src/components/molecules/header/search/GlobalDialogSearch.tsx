import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useTranslation } from "react-i18next";
import ResultSearchBar from "./ResultSearchBar";
import { colors } from "@/components/colors";

export const GlobalDialogSearch: React.FC = () => {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState("");
  const [showResults, setShowResults] = useState(false);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);

    if (value.length > 2) {
      setShowResults(true);
    }
  };

  const handleCloseResults = () => {
    setShowResults(false);
    setSearchQuery("");
  };

  return (
    <div className="flex flex-1 justify-end min-[900px]:hidden">
      <div>
        <Button
          variant="outline"
          size="icon"
          onClick={() => setShowResults(true)}
        >
          <Search color={colors["accent-orange"]} />
        </Button>
      </div>

      <Dialog open={showResults} onOpenChange={handleCloseResults}>
        <DialogContent className="max-w-xl max-h-96 gap-0 overflow-hidden p-4 pt-6">
          <div className="relative w-full mt-4">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" color={colors["accent-orange"]} />
            <Input
              type="text"
              placeholder={t("header.search.placeholder")}
              value={searchQuery}
              onChange={handleSearchChange}
              className="w-full rounded-full pl-9 pr-4 py-2  focus-visible:ring-1"
            />
          </div>
          <DialogDescription>
            <ResultSearchBar query={searchQuery} onClose={handleCloseResults} />
          </DialogDescription>
        </DialogContent>
      </Dialog>
    </div>
  );
};


export default GlobalDialogSearch;