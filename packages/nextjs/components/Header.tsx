"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { RainbowKitCustomConnectButton } from "~~/components/scaffold-eth";

const links = [
  { href: "/", label: "Журнал" },
  { href: "/manage", label: "Мои задачи" },
];

export const Header = () => {
  const pathname = usePathname();

  return (
    <header className="border-b border-base-300 bg-base-100">
      <div className="mx-auto flex min-h-20 max-w-5xl flex-wrap items-center justify-between gap-4 px-5 py-3">
        <Link href="/" className="flex items-center gap-3" aria-label="Журнал задач — главная">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-xl font-bold text-primary-content">✓</span>
          <span className="flex flex-col leading-tight">
            <span className="font-bold">Журнал задач</span>
            <span className="text-xs opacity-60">Записи в блокчейне</span>
          </span>
        </Link>
        <nav className="flex items-center gap-1" aria-label="Основная навигация">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className={`btn btn-sm ${pathname === href ? "btn-primary" : "btn-ghost"}`}
            >
              {label}
            </Link>
          ))}
        </nav>
        <RainbowKitCustomConnectButton />
      </div>
    </header>
  );
};
