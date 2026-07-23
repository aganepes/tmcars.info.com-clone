import React, { useState } from "react";
import { useTranslation } from "react-i18next";

interface Category {
  id: string;
  key: string;
}

const categories: Category[] = [
  { id: "latest", key: "home_page.news.categories.latest" },
  { id: "politics", key: "home_page.news.categories.politics" },
  { id: "culture", key: "home_page.news.categories.culture" },
  { id: "science", key: "home_page.news.categories.science" },
  { id: "tourism", key: "home_page.news.categories.tourism" },
  { id: "sport", key: "home_page.news.categories.sport" },
  { id: "incidents", key: "home_page.news.categories.incidents" },
  { id: "all", key: "home_page.news.categories.all" },
];

interface NewsCategoriesProps {
  onCategoryChange?: (categoryId: string) => void;
  defaultActiveId?: string;
}

export const NewsCategories: React.FC<NewsCategoriesProps> = ({
  onCategoryChange,
  defaultActiveId = "latest",
}) => {
  const { t } = useTranslation();
  const [activeCategory, setActiveCategory] = useState<string>(defaultActiveId);

  const handleCategoryClick = (id: string) => {
    setActiveCategory(id);
    if (onCategoryChange) {
      onCategoryChange(id);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      {categories.map((category) => {
        const isActive = activeCategory === category.id;

        return (
          <button
            key={category.id}
            onClick={() => handleCategoryClick(category.id)}
            className={`px-3 py-2 rounded-[5px] text-xs font-normal uppercase tracking-wide transition-all duration-150 outline-none select-none cursor-pointer ${
              isActive
                ? "bg-brand-orange-dark text-white shadow-sm"
                : "bg-muted text-muted-foreground hover:opacity-90"
            }`}
          >
            {t(category.key)}
          </button>
        );
      })}
    </div>
  );
};

export default NewsCategories;