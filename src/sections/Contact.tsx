import { me, ui } from "@/data/portfolio";
import { useLanguage } from "@/contexts/LanguageContext";

const links = [
  { text: me.phone, href: `tel:${me.phone.replace(/\s/g, "")}` },
  { text: "LinkedIn", href: me.linkedin },
  { text: "GitHub", href: me.github },
];

const Contact = () => {
  const { t } = useLanguage();

  return (
    <footer id="contact" className="band bg-sea text-white">
      <div className="wrap">
        <h2>{t(ui.contactTitle)}</h2>
        <p className="mt-4 max-w-[38rem] text-lg">{t(ui.contactText)}</p>
        <a
          href={`mailto:${me.email}`}
          className="mt-8 inline-block text-[clamp(1.45rem,4.5vw,3rem)] font-extrabold text-sash underline decoration-2 underline-offset-8 hover:text-white"
        >
          {me.email}
        </a>
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="flex min-h-11 items-center font-semibold underline underline-offset-4 hover:text-sash"
            >
              {l.text}
            </a>
          ))}
        </div>
        <p className="mt-12">© {new Date().getFullYear()} {me.name}, Nice</p>
      </div>
    </footer>
  );
};

export default Contact;
