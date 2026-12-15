import React from "react";
import Link from "next/link";
import Icon from "./Icon";

export default function PageHeader({
  eyebrow,
  title,
  subtitle,
  back,
  actions,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  back?: { href: string; label: string };
  actions?: React.ReactNode;
}) {
  return (
    <div className="page-header">
      <div>
        {back && (
          <Link href={back.href} className="page-header__back">
            <Icon name="back" size={15} />
            {back.label}
          </Link>
        )}
        <div className="eyebrow">{eyebrow}</div>
        <h1 className="page-title">{title}</h1>
        {subtitle && <p className="page-subtitle">{subtitle}</p>}
      </div>
      {actions && <div className="page-actions">{actions}</div>}
    </div>
  );
}
