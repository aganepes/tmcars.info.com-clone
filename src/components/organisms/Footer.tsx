import React from "react";
import { useTranslation } from "react-i18next";
import FooterContacts from "@/components/molecules/footer/FooterContacts";
import FooterSection from "../molecules/footer/FooterSection";
import type { FooterSectionData } from "../molecules/footer/FooterSection";

const FOOTER_SECTIONS: FooterSectionData[] = [
  {
    title: "footer.information.title",
    links: [
      { label: "footer.information.about", href: "/about" },
      { label: "footer.information.rules", href: "/rules" },
      { label: "footer.information.review_rules", href: "/review-rules" },
      { label: "footer.information.advertising", href: "/advertising" },
      { label: "footer.information.faq", href: "/faq" },
      { label: "footer.information.android", href: "/android" },
      { label: "footer.information.ios", href: "/ios" },
    ],
  },
  {
    title: "footer.services.title",
    links: [
      { label: "footer.services.plumbing", href: "/services/plumbing" },
      { label: "footer.services.installation", href: "/services/installation" },
      { label: "footer.services.restoration", href: "/services/restoration" },
      { label: "footer.services.photo_video", href: "/services/photo-video" },
      { label: "footer.services.transport", href: "/services/transport" },
      { label: "footer.services.events", href: "/services/events" },
      { label: "footer.services.tourism", href: "/services/tourism" },
      { label: "footer.services.insurance", href: "/services/insurance" },
    ],
  },
  {
    title: "footer.auto_services.title",
    links: [
      { label: "footer.auto_services.repair", href: "/auto/repair" },
      { label: "footer.auto_services.engine", href: "/auto/engine" },
      { label: "footer.auto_services.gearbox", href: "/auto/gearbox" },
      { label: "footer.auto_services.body", href: "/auto/body" },
      { label: "footer.auto_services.chassis", href: "/auto/chassis" },
      { label: "footer.auto_services.electrics", href: "/auto/electrics" },
      { label: "footer.auto_services.diagnostics", href: "/auto/diagnostics" },
      {
        label: "footer.auto_services.restoration_auto",
        href: "/auto/restoration",
      },
    ],
  },
];

export const Footer: React.FC = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-brand-footer text-slate-300 w-full pt-12 pb-6 px-4 md:px-8 text-sm">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
        
        {FOOTER_SECTIONS.map((section, idx) => (
          <FooterSection key={idx} section={section} />
        ))}

        {/* ARAGATNAŞYK */}
        <FooterContacts />
      </div>

      {/* Copyright */}
      <div className="border-t border-border/50 pt-6 text-center text-xs text-ring">
        <p>{t("footer.bottom.rights")}</p>
      </div>
    </footer>
  );
};

export default Footer;
