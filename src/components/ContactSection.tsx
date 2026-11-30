"use client";

import { useState, type FormEvent } from "react";

const servicios = [
  { id: "1", label: "Consultoría y Auditoría" },
  { id: "2", label: "Servicios digitales" },
  { id: "3", label: "Infraestructura y nube" },
  { id: "4", label: "Ciberseguridad" },
  { id: "5", label: "Desarrollo de software" },
  { id: "6", label: "Servicios Generales de TI" },
];

const fieldClass =
  "w-full rounded-xl border border-white/80 bg-white/80 px-3 py-2.5 text-base text-ink outline-none transition focus:border-blue-300 focus:ring-2 focus:ring-blue-200/60";

export function ContactSection() {
  const [sending, setSending] = useState(false);
  const [resp, setResp] = useState<{ ok: boolean | null; msg: string }>({ ok: null, msg: "" });

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;

    if (!(form.elements.namedItem("chk_pp") as HTMLInputElement).checked) {
      setResp({ ok: false, msg: "Debes aceptar las políticas de privacidad." });
      return;
    }

    const checked = form.querySelectorAll<HTMLInputElement>('input[name="servicios[]"]:checked');
    if (checked.length === 0) {
      setResp({ ok: false, msg: "Selecciona al menos un servicio." });
      return;
    }

    setSending(true);
    setResp({ ok: null, msg: "" });

    const formData = new FormData(form);
    formData.set("_ajax", "1");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json", "X-Requested-With": "XMLHttpRequest" },
      });

      const data = (await res.json()) as { ok?: boolean; msg?: string };
      setResp({ ok: !!data.ok, msg: data.msg || "Respuesta inesperada del servidor." });
      if (data.ok) form.reset();
    } catch {
      setResp({ ok: false, msg: "No pudimos enviar tu mensaje. Intenta nuevamente." });
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contacto" className="mx-auto mt-14 max-w-[1040px] px-5 pb-16 lg:px-[38px]">
      <div className="mb-8 text-center">
        <p className="text-xs font-medium tracking-[0.12em] text-muted uppercase">Contacto</p>
        <h2 className="mt-2 text-2xl font-medium tracking-[-0.02em] text-ink sm:text-3xl">
          Conversemos sobre tu proyecto
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-base text-muted">
          Cuéntanos qué necesitas y uno de nuestros especialistas se pondrá en contacto contigo.
        </p>
      </div>

      <div className="mx-auto max-w-3xl rounded-2xl border border-white/80 bg-white/70 p-6 shadow-[0_12px_32px_-16px_rgba(20,25,31,0.14)] backdrop-blur sm:p-8">
        {resp.msg && (
          <div
            className={`mb-5 rounded-xl px-4 py-3 text-base ${
              resp.ok
                ? "border border-emerald-200 bg-emerald-50 text-emerald-800"
                : "border border-rose-200 bg-rose-50 text-rose-800"
            }`}
          >
            {resp.msg}
          </div>
        )}

        <form className="grid grid-cols-1 gap-4 md:grid-cols-2" onSubmit={handleSubmit} noValidate>
          <input type="hidden" name="_ajax" value="1" />

          <fieldset className="md:col-span-2">
            <legend className="mb-2 text-base font-medium text-ink">Servicios de interés</legend>
            <div className="grid grid-cols-1 gap-2 text-base text-muted sm:grid-cols-2 lg:grid-cols-3">
              {servicios.map((s) => (
                <label key={s.id} className="flex items-center gap-2 rounded-lg bg-white/50 px-2 py-1">
                  <input type="checkbox" name="servicios[]" value={s.id} className="rounded border-slate-300" />
                  <span>{s.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <Field label="Nombres *" name="nombres" required />
          <Field label="Apellidos *" name="apellidos" required />
          <Field label="Correo electrónico *" name="correo_electronico" type="email" required />
          <Field label="Teléfono" name="telefono" />
          <Field label="Empresa" name="empresa" />
          <Field label="País" name="pais" />

          <div className="md:col-span-2">
            <label className="mb-1 block text-base font-medium text-ink">Asunto</label>
            <input type="text" name="asunto" className={fieldClass} />
          </div>

          <div className="md:col-span-2">
            <label className="mb-1 block text-base font-medium text-ink">Mensaje</label>
            <textarea name="mensaje" rows={5} className={fieldClass} />
          </div>

          <div className="md:col-span-2 flex items-start gap-2 text-base text-muted">
            <input type="checkbox" id="chk_pp" name="chk_pp" className="mt-1 rounded border-slate-300" required />
            <label htmlFor="chk_pp">
              He leído y acepto las políticas de privacidad.
            </label>
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={sending}
              className="inline-flex h-11 items-center rounded-full bg-pill px-6 text-base font-medium text-white shadow-[0_8px_20px_-6px_rgba(20,25,31,0.45)] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {sending ? "Enviando..." : "Contactarnos"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-1 block text-base font-medium text-ink">{label}</label>
      <input type={type} name={name} required={required} className={fieldClass} />
    </div>
  );
}