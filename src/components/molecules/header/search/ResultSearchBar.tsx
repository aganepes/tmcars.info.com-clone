import { SearchIcon } from "lucide-react";
// Suratdaky maglumatlar esasynda gözleg netijeleri
const results = [
  { id: 1, name: "dasg", category: "Автозапчасти" },
  { id: 2, name: "dasoguz", category: "Автозапчасти" },
  { id: 3, name: "das", category: "Объявления" },
  { id: 4, name: "daso", category: "Объявления" },
  { id: 5, name: "dasa", category: "Объявления" },
  { id: 6, name: "dasaf", category: "Объявления" },
  { id: 7, name: "dasogu", category: "Объявления" },
  { id: 8, name: "dasoguz", category: "Объявления" },
  { id: 9, name: "dashoguz", category: "Объявления" },
  { id: 10, name: "dastawşik", category: "Объявления" },
];

type propType = { query: string; onClose: () => void}

const ResultSearchBar: React.FC<propType> = ({ query, onClose }) => {

  const filteredResults = query.length > 2
    ? results.filter(r =>
      r.name.toLowerCase().includes(query.toLowerCase()) ||
      r.category.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 5)
    : [];

  if (!query || filteredResults.length === 0) return null;

  return (
    <div
      className="min-[900px]:absolute min-[900px]:top-11 min-[900px]:left-0 min-[900px]:right-0 min-[900px]:z-50 min-[900px]:mt-0 mt-2 rounded-lg border shadow-lg overflow-hidden bg-card text-sm font-mono font-medium w-full p-1">
      <div className="overflow-y-auto">
        {filteredResults.map((result) => (
          <div
            key={result.id}
            className="flex gap-x-3 px-2 py-1 rounded-md cursor-pointer transition-colors hover:bg-muted"
            onClick={() => {
              onClose();
            }}
          >
            <SearchIcon className="text-sidebar-primary w-4 h-4 mt-1" />
            <div className="flex flex-col">
              <span className="text-foreground">{result.name}</span>
              <span
                className="text-xs text-muted-foreground"
              >
                {result.category}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResultSearchBar;