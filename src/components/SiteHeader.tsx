"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { brand, navigation } from "@/data/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <Link className="brand" href="/" onClick={() => setOpen(false)}>
        <span className="brand-badge brand-badge-logo">
          <Image
            src="/brand/lunera-mark.png"
            alt="Lunera logo"
            fill
            sizes="44px"
            className="brand-logo-image"
          />
        </span>
        <span className="brand-copy">
          <strong>{brand.shortName}</strong>
          <small>studio · brest · belarus</small>
        </span>
      </Link>

      <button
        className="nav-toggle"
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Закрыть меню" : "Открыть меню"}
        aria-expanded={open}
      >
        <span />
        <span />
      </button>

      <nav className={`site-nav${open ? " is-open" : ""}`}>
        {navigation.map((item) => (
          <Link href={item.href} key={item.href} onClick={() => setOpen(false)}>
            {item.label}
          </Link>
        ))}
        <Link className="button button-signal nav-button" href="/brief" onClick={() => setOpen(false)}>
          Подобрать решение
        </Link>
      </nav>
    </header>
  );
}
