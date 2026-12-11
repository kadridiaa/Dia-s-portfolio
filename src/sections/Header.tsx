import { useState } from "react";
import { Menu, X } from "lucide-react";
import { me, ui } from "@/data/portfolio";
import { useLanguage } from "@/contexts/LanguageContext";

const Header = () => {
  const { lang, toggleLang, t } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-sea text-white">
      <a href="#contenu" className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:bg-sash focus:p-3 focus:text-ink">
        {t(ui.skip)}
      </a>
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <a href="#accueil" className="whitespace-nowrap text-lg font-bold">{me.name}</a>
        <div className="flex items-center gap-1">
          <nav
            id="menu"
            className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-16 flex-col bg-sea px-5 pb-5 lg:static lg:flex lg:flex-row lg:p-0`}
          >
            {ui.nav.map((n) => (
              <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)} className="flex min-h-11 items-center px-3 underline-offset-4 hover:underline">
                {t(n.label)}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={toggleLang}
            aria-label={lang === "fr" ? "Switch to English" : "Passer en français"}
            className="min-h-11 min-w-11 rounded-md px-3 font-semibold hover:bg-white/15"
          >
            {lang === "fr" ? "EN" : "FR"}
          </button>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="menu"
            aria-label={t(ui.menu)}
            className="grid h-11 w-11 place-items-center rounded-md hover:bg-white/15 lg:hidden"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
