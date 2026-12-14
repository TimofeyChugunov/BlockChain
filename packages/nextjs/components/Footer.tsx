"use client";

import { SwitchTheme } from "~~/components/SwitchTheme";

export const Footer = () => (
  <footer className="border-t border-base-300 bg-base-100">
    <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-4 text-sm opacity-70">
      <span>Учебный проект · Локальная сеть Hardhat</span>
      <div className="flex items-center gap-3">
        <span>Чугунов Тимофей</span>
        <SwitchTheme />
      </div>
    </div>
  </footer>
);
