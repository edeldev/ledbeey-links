import {
  IconBrandWhatsapp,
  IconShoppingBag,
  IconChevronRight,
  IconUsersGroup,
} from "@tabler/icons-react";
import { Link } from "react-router-dom";

export const LinkItem = ({
  link,
  title,
  subtitle,
  subtitleColor,
  highlight,
  icon,
  colorIcon,
  external,
}) => {
  const icons = {
    group: IconUsersGroup,
    whatsapp: IconBrandWhatsapp,
    catalog: IconShoppingBag,
  };

  const Icon = icons[icon];

  const baseClasses = `
    border rounded-xl p-4 flex items-center justify-between cursor-pointer
    transition-all duration-300 ease-out hover:-translate-y-0.5
    ${
      highlight
        ? "border-green-400 bg-green-400/7 hover:shadow-[0_0_25px_rgba(34,197,94,0.35)]"
        : "border-white/10 panel hover:border-white/30"
    }
  `;

  const content = (
    <>
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10">
          {Icon && (
            <Icon size={22} className="text-white/80" color={colorIcon} />
          )}
        </div>

        <div>
          <p className="font-title">{title}</p>
          {subtitle && (
            <p className={`font-mono text-xs ${subtitleColor ?? ""}`}>
              {subtitle}
            </p>
          )}
        </div>
      </div>

      <IconChevronRight className="text-gray-500" size={20} />
    </>
  );

  if (external) {
    return (
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className={baseClasses}
      >
        {content}
      </a>
    );
  }

  return (
    <Link to={link} className={baseClasses}>
      {content}
    </Link>
  );
};
