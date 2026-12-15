"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon, { IconName } from "./Icon";

const NAV: { href: string; label: string; icon: IconName; match: string }[] = [
  { href: "/home", label: "Início", icon: "pulse", match: "/home" },
  { href: "/doctor/list", label: "Médicos", icon: "stethoscope", match: "/doctor" },
  { href: "/pacient/list", label: "Pacientes", icon: "users", match: "/pacient" },
  { href: "/appointment/list", label: "Consultas", icon: "calendar", match: "/appointment" },
  { href: "/prescription/upload", label: "Receitas", icon: "file", match: "/prescription" },
];

// Moldura das telas internas: barra de navegação em vidro com a logo.
// A tela de login ("/") tem layout próprio e não usa a barra.
export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  if (pathname === "/") {
    return <>{children}</>;
  }

  return (
    <div className="app">
      <header className="topbar glass">
        <Link href="/home" className="topbar__brand" aria-label="MediApp, início">
          <img src="/brand/logo.png" alt="MediApp" />
        </Link>
        <nav className="topbar__nav" aria-label="Seções">
          {NAV.map((item) => {
            const active = pathname.startsWith(item.match);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`topbar__link${active ? " is-active" : ""}`}
                aria-current={active ? "page" : undefined}
              >
                <Icon name={item.icon} size={17} />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <Link href="/" className="btn btn-ghost btn-sm">
          <Icon name="logout" size={16} />
          Sair
        </Link>
      </header>
      <main className="main">{children}</main>
      <footer className="footer">MediApp · Gestão do consultório médico</footer>
    </div>
  );
}
