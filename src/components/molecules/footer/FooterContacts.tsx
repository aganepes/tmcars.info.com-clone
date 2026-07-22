import { Mail, Clock, MapPin } from "lucide-react";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const FooterContacts = () => {
  const { t } = useTranslation();
  return (
    <div>
      <h3 className="text-white text-base font-semibold uppercase tracking-wider mb-2">
        {t("footer.contact.title")}
      </h3>
      <div className="w-12 h-0.5 bg-brand-orange mb-4" />
      <ul className="space-y-3 mb-6">
        <li className="flex items-center gap-2.5">
          <Mail className="w-4 h-4 text-brand-orange shrink-0" />
          <Link
            to={`mailto:${t("footer.contact.email1")}`}
            className="hover:text-white transition-colors"
          >
            {t("footer.contact.email1")}
          </Link>
        </li>
        <li className="flex items-center gap-2.5">
          <Mail className="w-4 h-4 text-brand-orange shrink-0" />
          <Link
            to={`mailto:${t("footer.contact.email2")}`}
            className="hover:text-white transition-colors"
          >
            {t("footer.contact.email2")}
          </Link>
        </li>
        <li className="flex items-start gap-2.5">
          <Clock className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
          <span>{t("footer.contact.working_hours")}</span>
        </li>
        <li className="flex items-start gap-2.5">
          <MapPin className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
          <span>{t("footer.contact.address")}</span>
        </li>
      </ul>

      {/* Sosiýal Torlar */}
      <div className="flex items-center gap-3 pt-2">
        <Link
          to="/"
          className="w-9 h-9 rounded-full bg-brand-blue-royal flex items-center justify-center text-white hover:opacity-90 transition-opacity"
        >
          <FaFacebookF className="w-4 h-4" />
        </Link>
        <Link
          to="/"
          className="w-9 h-9 rounded-full bg-brand-blue-light flex items-center justify-center text-white hover:opacity-90 transition-opacity"
        >
          <FaTwitter className="w-4 h-4" />
        </Link>
        <Link
          to="/"
          className="w-9 h-9 rounded-full bg-brand-pink flex items-center justify-center text-white hover:opacity-90 transition-opacity"
        >
          <FaInstagram className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
};

export default FooterContacts;
