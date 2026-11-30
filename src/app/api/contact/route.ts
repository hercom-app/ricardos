import { getMailConfig, sendTeamLeadEmail, sendVisitorConfirmation } from "@/lib/mail";

export async function POST(request: Request) {
  const form = await request.formData();

  const payload = {
    nombres: String(form.get("nombres") ?? "").trim(),
    apellidos: String(form.get("apellidos") ?? "").trim(),
    correo: String(form.get("correo_electronico") ?? "").trim(),
    telefono: String(form.get("telefono") ?? "").replace(/\D/g, ""),
    empresa: String(form.get("empresa") ?? "").trim(),
    asunto: String(form.get("asunto") ?? "").trim(),
    mensaje: String(form.get("mensaje") ?? "").trim(),
    servicios: form.getAll("servicios[]").map((s) => String(s).trim()).filter(Boolean),
  };

  if (!payload.nombres || !payload.apellidos || !payload.correo || !payload.telefono || !payload.asunto || !payload.mensaje) {
    return Response.json({ ok: false, msg: "Completa todos los campos obligatorios." }, { status: 400 });
  }

  if (!payload.correo.includes("@") || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.correo)) {
    return Response.json({ ok: false, msg: "El correo debe incluir @ y ser válido." }, { status: 400 });
  }

  if (!/^\d{9}$/.test(payload.telefono)) {
    return Response.json({ ok: false, msg: "El teléfono debe tener 9 dígitos." }, { status: 400 });
  }

  if (payload.servicios.length === 0) {
    return Response.json({ ok: false, msg: "Selecciona al menos un servicio." }, { status: 400 });
  }

  const config = getMailConfig();
  if (!config) {
    return Response.json(
      { ok: false, msg: "El envío de correo aún no está configurado. Faltan variables SMTP." },
      { status: 503 },
    );
  }

  try {
    await sendTeamLeadEmail(config, payload);
    try {
      await sendVisitorConfirmation(config, payload);
    } catch (confirmError) {
      console.error("No se pudo enviar la confirmación al visitante:", confirmError);
    }
    return Response.json({ ok: true, msg: "¡Gracias! Recibimos tu solicitud y te contactaremos pronto." });
  } catch (error) {
    console.error("Error SMTP al enviar contacto:", error);
    return Response.json(
      { ok: false, msg: "No pudimos registrar tu solicitud. Intenta nuevamente." },
      { status: 502 },
    );
  }
}
