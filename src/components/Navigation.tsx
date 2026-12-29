"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";

const sections = ["Intro", "Skills", "Experience", "CV", "Contact"] as const;

export function Navigation() {
  const menu = useRef<HTMLDetailsElement>(null);
  const [active, setActive] = useState("intro");

  useEffect(() => {
    const elements = sections.map(label => document.getElementById(label.toLowerCase())!);
    const disclosure = menu.current!;
    const summary = disclosure.querySelector("summary")!;

    function update() {
      const end = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const marker = Math.min(window.innerHeight * 0.32, 240);
      const visible = elements.filter(el => el.getBoundingClientRect().top <= marker);
      const target = elements.find(el => "#" + el.id === window.location.hash);
      const atEnd = target && target.getBoundingClientRect().top >= 0 ? target : elements.at(-1);
      setActive((end ? atEnd : visible.at(-1))?.id ?? "intro");
    }

    function dismiss(event: Event) {
      if (!disclosure.contains(event.target as Node)) disclosure.open = false;
    }

    function escape(event: KeyboardEvent) {
      if (event.key === "Escape" && disclosure.open) {
        disclosure.open = false;
        summary.focus();
      }
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("hashchange", update);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("click", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("hashchange", update);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("click", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  const links = sections.map(label => {
    const id = label.toLowerCase();
    return (
      <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}
        onClick={() => { if (menu.current) menu.current.open = false; }}>
        {label}{id === "contact" && <Icon name="external" size={17} />}
      </a>
    );
  });

  return (
    <nav aria-label="Main">
      <div className="desktop-links">{links}</div>
      <details ref={menu}>
        <summary>Menu <Icon name="menu" /><Icon name="close" /></summary>
        <div className="mobile-links">{links}</div>
      </details>
    </nav>
  );
}
