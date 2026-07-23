import React from "react";
import { Link } from "react-router-dom";

interface BusinessProfileCardProps {
  logo: string;
  title: string;
  description: string;
  link:string;
}

export const BusinessProfileCard: React.FC<BusinessProfileCardProps> = ({
  logo,
  title,
  description,
  link
}) => {
  return (
    <div
      className="cursor-pointer w-full max-w-60 min-w-40 rounded-sm bg-secondary border border-border/50 overflow-hidden shadow-md transition-all duration-200 hover:shadow-lg p-2 flex flex-col items-center justify-between gap-1"
    >
      {/* Tegelek Logotip */}
      <div className="w-28 h-28 rounded-full overflow-hidden flex items-center justify-center p-2 mb-4">
        <img
          src={logo}
          alt={title}
          className="w-full h-full object-contain scale-120"
        />
      </div>

      {/* Biznes ady */}
      <Link to={link} className="text-sm font-medium text-secondary-foreground/80 line-clamp-3 leading-snug hover:text-brand-orange transition-colors text-center">
        {title}
      </Link>

      {/* Dusundiris (Description) */}
      <p className="text-xs text-center p-1 text-muted-foreground font-medium">
        {description}
      </p>
    </div>
  );
};

export default BusinessProfileCard;