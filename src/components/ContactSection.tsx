"use client";

import { useState, type FormEvent, type InputHTMLAttributes } from "react";
import { CheckCircle2, Circle, Mail, MapPin, Phone } from "lucide-react";
import { LegalLink } from "@/components/legal/LegalLink";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\d{9}$/;

type Service = {
  id: string;
  title: string;
  content: string;
};

const services: Service[] = [
  {
    id: "gestion",
    title: "Consultoría y Auditoría",
    content: "Auditoría financiera y tributaria, control interno, outsourcing contable.",
  },
  {
    id: "desarrollo",
    title: "Desarrollo de Software",
    content:
      "Contamos con nuestro sistema RHAFIS para empresas con módulos de administración, recursos humanos, logística. Desarrollamos páginas webs, aplicativos móviles y software de escritorio. Diseño UI/UX. Implementación de software para entidades públicas como sistema de gestión documental.",
  },
  {
    id: "infraestructura",
    title: "Infraestructura y Nube",
    content:
      "Cableado Estructurado. Implementación de equipos de networking y servidores. Data Center. Telefonía IP. Equipos. Licencias.",
  },
  {
    id: "ciberseguridad",
    title: "Ciberseguridad",
    content:
      "Pentesting, análisis de vulnerabilidades, firewalls, SOC 24/7, protección contra ransomware, ISO 27001.",
  },
];

const addressLines = [
  "Av. Huaylas Nro. 914 Urb. San Juan",
  "Chorrillos",
  "Lima",
  "Perú",
];

const channels = [
  { Icon: Mail, label: "Correo", value: "ventas@ricardosymas.com", href: "mailto:ventas@ricardosymas.com" },
  { Icon: Phone, label: "Teléfono", value: "937 244 089", href: "tel:+51937244089" },
];

const fieldClass =
  "min-h-11 w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-base text-ink outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-300";

export function ContactSection() {
  const [selected, setSelected] = useState<string[]>([]);
  const [sending, setSending] = useState(false);
  const [resp, setResp] = useState<{ ok: boolean | null; msg: string }>({ ok: null, msg: "" });

  function toggle(id: string) {
    setSelected((prev) => (prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const nombres = String(data.get("nombres") ?? "").trim();
    const apellidos = String(data.get("apellidos") ?? "").trim();
    const correo = String(data.get("correo_electronico") ?? "").trim();
    const telefono = String(data.get("telefono") ?? "").replace(/\D/g, "");
    const asunto = String(data.get("asunto") ?? "").trim();
    const mensaje = String(data.get("mensaje") ?? "").trim();

    if (!nombres || !apellidos || !correo || !telefono || !asunto || !mensaje) {
      setResp({ ok: false, msg: "Completa todos los campos obligatorios. Empresa es opcional." });
      return;
    }

    if (!correo.includes("@") || !EMAIL_RE.test(correo)) {
      setResp({ ok: false, msg: "El correo debe incluir @ y ser válido." });
      return;
    }

    if (!PHONE_RE.test(telefono)) {
      setResp({ ok: false, msg: "El teléfono debe tener 9 dígitos." });
      return;
    }

    if (selected.length === 0) {
      setResp({ ok: false, msg: "Selecciona al menos un servicio de tu interés." });
      return;
    }

    if (!(form.elements.namedItem("chk_pp") as HTMLInputElement).checked) {
      setResp({ ok: false, msg: "Debes aceptar los términos y la política de privacidad." });
      return;
    }

    setSending(true);
    setResp({ ok: null, msg: "" });

    const formData = new FormData(form);
    formData.set("telefono", telefono);
    for (const s of services) {
      if (selected.includes(s.id)) formData.append("servicios[]", s.title);
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });
      const data = (await res.json()) as { ok?: boolean; msg?: string };
      setResp({ ok: !!data.ok, msg: data.msg || "Respuesta inesperada del servidor." });
      if (data.ok) {
        form.reset();
        setSelected([]);
      }
    } catch {
      setResp({ ok: false, msg: "No pudimos enviar tu mensaje. Intenta nuevamente." });
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contacto" className="mt-16 bg-white py-16 lg:mt-20 lg:py-20">
      <div className="mx-auto max-w-[1160px] px-5 lg:px-8">
        <header className="mx-auto max-w-[620px] text-center">
          <p className="text-xs font-semibold tracking-[0.14em] text-slate-500 uppercase">Contáctanos</p>
          <h2 className="mt-3 text-[32px] leading-tight font-semibold tracking-[-0.02em] text-ink sm:text-[42px]">
            Ponte en contacto con nosotros
          </h2>
          <p className="mt-3 text-base leading-relaxed text-balance text-slate-600">
            Indícanos qué necesitas para coordinar una reunión.
          </p>
        </header>

        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-x-16 lg:gap-y-12">
          <div className="lg:col-span-7">
            {resp.msg && (
              <div
                role="status"
                className={`mb-5 rounded-lg px-4 py-3 text-base ${
                  resp.ok
                    ? "border border-emerald-200 bg-emerald-50 text-emerald-800"
                    : "border border-rose-200 bg-rose-50 text-rose-800"
                }`}
              >
                {resp.msg}
              </div>
            )}

            <form className="grid grid-cols-1 gap-y-5 sm:grid-cols-2 sm:gap-x-5" onSubmit={handleSubmit} noValidate>
              <Field label="Nombres" name="nombres" placeholder="Tus nombres" required />
              <Field label="Apellidos" name="apellidos" placeholder="Tus apellidos" required />
              <Field
                label="Correo electrónico"
                name="correo_electronico"
                type="email"
                placeholder="tucorreo@empresa.com"
                required
                wide
              />
              <Field
                label="Teléfono"
                name="telefono"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                placeholder="937244089"
                required
                maxLength={9}
                pattern="[0-9]{9}"
                onInput={(e) => {
                  const el = e.currentTarget;
                  el.value = el.value.replace(/\D/g, "").slice(0, 9);
                }}
              />
              <Field label="Empresa" name="empresa" placeholder="Tu empresa" />
              <Field label="Asunto" name="asunto" placeholder="¿En qué te ayudamos?" required wide />

              <div className="sm:col-span-2">
                <FieldLabel htmlFor="mensaje" required>
                  Mensaje
                </FieldLabel>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  rows={5}
                  required
                  placeholder="Escribe tu mensaje"
                  className={`${fieldClass} min-h-[8.5rem] py-3`}
                />
              </div>

              <div className="flex items-start gap-3 sm:col-span-2">
                <input
                  type="checkbox"
                  id="chk_pp"
                  name="chk_pp"
                  className="mt-1 size-5 shrink-0 rounded border-slate-300"
                  aria-describedby="chk_pp_desc"
                  required
                />
                <p id="chk_pp_desc" className="text-base leading-snug text-slate-600">
                  Acepto los <LegalLink docId="terminos-condiciones">términos y condiciones</LegalLink> y la{" "}
                  <LegalLink docId="privacidad">política de privacidad</LegalLink>.
                </p>
              </div>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  disabled={sending}
                  className="min-h-11 w-full rounded-lg bg-ink px-4 py-3 text-base font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {sending ? "Enviando..." : "Enviar solicitud"}
                </button>
              </div>
            </form>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <h3 className="text-base font-semibold text-ink">Con nuestros servicios puedes lograr más</h3>
            <p className="mt-1 text-sm text-slate-500">Marca los que te interesan.</p>

            <ul className="mt-5 space-y-2">
              {services.map((s) => {
                const active = selected.includes(s.id);
                const Icon = active ? CheckCircle2 : Circle;
                return (
                  <li key={s.id}>
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={active}
                      onClick={() => toggle(s.id)}
                      className={`flex min-h-11 w-full items-start gap-3 rounded-lg border px-3 py-3 text-left transition ${
                        active
                          ? "border-blue-200 bg-blue-50/60"
                          : "border-transparent hover:border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      <Icon
                        className={`mt-0.5 size-5 shrink-0 transition ${active ? "text-blue-600" : "text-slate-400"}`}
                        strokeWidth={1.75}
                        aria-hidden
                      />
                      <span className="text-[15px] leading-relaxed text-slate-600">
                        <strong className="font-semibold text-ink">{s.title}:</strong> {s.content}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-ink">También puedes contactarnos por</p>
            <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
              {channels.map(({ Icon, label, value, href }) => (
                <li key={label}>
                  <a href={href} className="flex items-center gap-3 text-sm text-slate-700 hover:text-ink">
                    <span className="grid size-9 place-items-center rounded-full border border-slate-200 bg-slate-50">
                      <Icon className="size-4" strokeWidth={1.75} aria-label={label} />
                    </span>
                    {value}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <p className="hidden text-sm font-semibold text-ink lg:block" aria-hidden>
              &nbsp;
            </p>
            <div className="flex items-start gap-3 text-sm text-slate-700 lg:mt-4">
              <span className="grid size-9 shrink-0 place-items-center rounded-full border border-slate-200 bg-slate-50">
                <MapPin className="size-4" strokeWidth={1.75} aria-hidden />
              </span>
              <p className="leading-relaxed">
                {addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FieldLabel({ htmlFor, required, children }: { htmlFor: string; required?: boolean; children: string }) {
  return (
    <label htmlFor={htmlFor} className="mb-2 block text-sm font-medium text-slate-700">
      {children}
      {required && <span className="ml-0.5 text-rose-500">*</span>}
    </label>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required = false,
  wide = false,
  ...inputProps
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  wide?: boolean;
} & Omit<InputHTMLAttributes<HTMLInputElement>, "id" | "name" | "type" | "placeholder" | "required" | "className">) {
  return (
    <div className={wide ? "sm:col-span-2" : "sm:col-span-1"}>
      <FieldLabel htmlFor={name} required={required}>
        {label}
      </FieldLabel>
      <input
        id={name}
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className={fieldClass}
        {...inputProps}
      />
    </div>
  );
}
