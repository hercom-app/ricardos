export function Footer() {
  return (
    <footer className="border-t border-white/70 py-10">
      <div className="mx-auto flex max-w-[1040px] flex-col items-center justify-between gap-4 px-5 text-base text-muted sm:flex-row lg:px-[38px]">
        <p>© RICARDOS Y MÁS SAC</p>
        <nav className="flex flex-wrap justify-center gap-5">
          <a href="#contacto" className="hover:text-ink">
            Políticas de Privacidad
          </a>
          <a href="#contacto" className="hover:text-ink">
            Términos de Uso
          </a>
          <a href="#" className="hover:text-ink">
            Inicio
          </a>
        </nav>
      </div>
    </footer>
  );
}