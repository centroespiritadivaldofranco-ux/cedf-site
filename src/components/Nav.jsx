import { useEffect, useState } from "react";
import { Menu, X, LogIn } from "lucide-react";
import Wordmark from "./Wordmark";
import { InstagramIcon } from "./BrandIcons";

const links = [
  { href: "/#sobre", label: "Sobre" },
  { href: "/#angelis", label: "Ângelis" },
  { href: "/#atividades", label: "Atividades" },
  { href: "/#videos", label: "Vídeos" },
  { href: "/psicografias", label: "Psicografias" },
  { href: "/oracoes", label: "Prece" },
  { href: "/#contato", label: "Localização" },
  { href: "/livraria", label: "Livraria" },
  { href: "/estudo", label: "Estudo" },
  { href: "/prestacao-de-contas", label: "Transparência" },
];

const PORTAL_URL = "https://portal.cedf.com.br/";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${
        scrolled ? "border-paper-0/10 bg-navy-950 shadow-md" : "border-transparent bg-navy-950"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 md:px-10">
        <a href="/">
          <Wordmark tone="light" size="sm" />
        </a>

        <div className="hidden items-center gap-6 xl:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-paper-0 transition hover:text-blue-400"
            >
              {l.label}
            </a>
          ))}
          <div className="flex items-center gap-2">
          <a
            href="https://www.instagram.com/centroespiritadivaldofranco/"
            target="_blank"
            rel="noreferrer"
            title="Fale conosco pelo Instagram"
            aria-label="Fale conosco pelo Instagram"
            className="flex h-8 w-8 items-center justify-center border border-paper-0/20 text-paper-0 transition hover:border-paper-0/60"
          >
            <InstagramIcon size={15} />
          </a>
          <a
            href={PORTAL_URL}
            target="_blank"
            rel="noreferrer"
            title="Área exclusiva para membros e tesouraria"
            aria-label="Área exclusiva para membros e tesouraria"
            className="flex h-8 w-8 items-center justify-center border border-paper-0/20 text-paper-0/50 transition hover:border-paper-0/60 hover:text-paper-0"
          >
            <LogIn size={15} />
          </a>
          </div>
        </div>

        <button
          className="text-paper-0 xl:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Abrir menu"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-navy-950/10 bg-paper-50 px-6 pb-6 pt-2 xl:hidden">
          <div className="flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-base font-medium text-navy-950"
              >
                {l.label}
              </a>
            ))}
            <a
              href="https://www.instagram.com/centroespiritadivaldofranco/"
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
              className="mt-1 bg-navy-950 px-5 py-3 text-center text-sm font-bold uppercase tracking-wide text-paper-0"
            >
              Fale conosco
            </a>

            <a
              href={PORTAL_URL}
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 flex items-center justify-center gap-1.5 border-t border-navy-950/10 pt-4 text-xs font-medium text-navy-950/40"
            >
              <LogIn size={13} /> Área exclusiva para membros e tesouraria
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
