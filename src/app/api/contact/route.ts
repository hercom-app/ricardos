export async function POST(request: Request) {
  const form = await request.formData();

  const nombres = String(form.get("nombres") ?? "").trim();
  const apellidos = String(form.get("apellidos") ?? "").trim();
  const correo = String(form.get("correo_electronico") ?? "").trim();
  const telefono = String(form.get("telefono") ?? "").trim();
  const empresa = String(form.get("empresa") ?? "").trim();
  const mensaje = String(form.get("mensaje") ?? "").trim();
  const servicios = form.getAll("servicios[]");

  if (!nombres || !apellidos || !correo) {
    return Response.json({ ok: false, msg: "Completa nombres, apellidos y correo." }, { status: 400 });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
    return Response.json({ ok: false, msg: "Correo no válido." }, { status: 400 });
  }

  if (servicios.length === 0) {
    return Response.json({ ok: false, msg: "Selecciona al menos un servicio." }, { status: 400 });
  }

  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
  if (!accessKey) {
    return Response.json(
      {
        ok: false,
        msg: "El formulario aún no está configurado. Añade WEB3FORMS_ACCESS_KEY en Vercel (gratis en web3forms.com).",
      },
      { status: 503 },
    );
  }

  const serviciosTexto = servicios.map((s) => `• ${String(s)}`).join("\n");

  const payload = {
    access_key: accessKey,
    subject: `Contacto web — ${nombres} ${apellidos}`,
    from_name: `${nombres} ${apellidos}`,
    email: correo,
    message: [
      `Nombres: ${nombres}`,
      `Apellidos: ${apellidos}`,
      `Correo: ${correo}`,
      telefono ? `Teléfono: ${telefono}` : null,
      empresa ? `Empresa: ${empresa}` : null,
      "",
      "Servicios de interés:",
      serviciosTexto,
      "",
      mensaje ? `Mensaje:\n${mensaje}` : null,
    ]
      .filter(Boolean)
      .join("\n"),
  };

  try {
    const upstream = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });

    const data = (await upstream.json()) as { success?: boolean; message?: string };
    if (data.success) {
      return Response.json({ ok: true, msg: "¡Gracias! Recibimos tu solicitud y te contactaremos pronto." });
    }
    return Response.json(
      { ok: false, msg: data.message ?? "No pudimos enviar el formulario." },
      { status: 502 },
    );
  } catch {
    return Response.json(
      { ok: false, msg: "No pudimos registrar tu solicitud. Intenta nuevamente." },
      { status: 502 },
    );
  }
}