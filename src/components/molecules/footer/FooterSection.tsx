import React from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

interface FooterLink {
  label: string;
  href: string;
}

export interface FooterSectionData {
  title: string;
  links: FooterLink[];
}

const FooterSection: React.FC<{ section: FooterSectionData }> = ({
  section,
}) => {
  const { t } = useTranslation();

  return (
    <div>
      <h3 className="text-white text-base font-semibold uppercase tracking-wider mb-2">
        {t(section.title)}
      </h3>
      <div className="w-12 h-0.5 bg-brand-orange mb-4" />
      <ul className="space-y-2.5">
        {section.links.map((link, index) => (
          <li key={index}>
            <Link to={link.href} className="hover:text-white transition-colors">
              {t(link.label)}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FooterSection;
