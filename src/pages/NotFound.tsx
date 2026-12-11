import { ui } from "@/data/portfolio";
import { useLanguage } from "@/contexts/LanguageContext";

const NotFound = () => {
  const { t } = useLanguage();

  return (
    <main className="grid min-h-screen place-content-center justify-items-start gap-6 bg-sea p-6 text-white">
      <h1 className="text-4xl font-extrabold">{t(ui.notFound)}</h1>
      <a href="/" className="btn bg-sash text-ink hover:bg-white">{t(ui.home)}</a>
    </main>
  );
};

export default NotFound;
