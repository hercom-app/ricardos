export type LegalDocId = "privacidad" | "terminos-uso" | "terminos-condiciones";

export type LegalSection = {
  title: string;
  paragraphs: string[];
};

export type LegalDocument = {
  id: LegalDocId;
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
};

export const legalDocuments: Record<LegalDocId, LegalDocument> = {
  privacidad: {
    id: "privacidad",
    title: "Política de Privacidad",
    updated: "30 de noviembre de 2026",
    intro:
      "En RICARDOS Y MÁS SAC (“nosotros”, “la empresa”) tratamos sus datos personales con transparencia y conforme a la Ley N.° 29733, Ley de Protección de Datos Personales del Perú, y su Reglamento. Esta política describe qué información recopilamos, para qué la usamos y qué derechos puede ejercer.",
    sections: [
      {
        title: "1. Responsable del tratamiento",
        paragraphs: [
          "RICARDOS Y MÁS SAC, con domicilio en Av. Huaylas Nro. 914 Urb. San Juan, Chorrillos, Lima, Perú.",
          "Correo de contacto para asuntos de privacidad: ventas@ricardosymas.com · Teléfono: 937 244 089.",
        ],
      },
      {
        title: "2. Datos que podemos recopilar",
        paragraphs: [
          "Datos identificativos y de contacto: nombres, apellidos, correo electrónico, teléfono, empresa y país.",
          "Datos que usted nos facilita voluntariamente en formularios, correos, cotizaciones o reuniones (asunto, mensaje, servicios de interés).",
          "Datos técnicos de navegación: dirección IP, tipo de navegador, páginas visitadas, fecha y hora de acceso, cookies y tecnologías similares cuando utiliza nuestro sitio web.",
        ],
      },
      {
        title: "3. Finalidades del tratamiento",
        paragraphs: [
          "Atender solicitudes de información, cotizaciones, soporte y contratación de servicios de consultoría, desarrollo de software, infraestructura, ciberseguridad y soluciones digitales.",
          "Gestionar la relación comercial y contractual, facturación y cumplimiento de obligaciones legales.",
          "Enviar comunicaciones relacionadas con su consulta o con servicios solicitados, previo consentimiento cuando la ley lo exija.",
          "Mejorar la seguridad, el rendimiento y la experiencia de uso del sitio web; elaborar estadísticas agregadas y anónimas.",
        ],
      },
      {
        title: "4. Base legal",
        paragraphs: [
          "Su consentimiento al enviar formularios o marcar casillas de aceptación.",
          "La ejecución de medidas precontractuales o de un contrato a su solicitud.",
          "El interés legítimo de la empresa en proteger el sitio web, prevenir fraude y mejorar nuestros servicios, sin prevalecer sobre sus derechos.",
          "El cumplimiento de obligaciones legales aplicables en Perú.",
        ],
      },
      {
        title: "5. Plazo de conservación",
        paragraphs: [
          "Conservamos los datos mientras sean necesarios para las finalidades indicadas y, posteriormente, durante los plazos de prescripción legal o los exigidos por la normativa tributaria y mercantil.",
          "Los datos de navegación y cookies se conservan según lo indicado en la configuración de cada tecnología o hasta que usted las elimine.",
        ],
      },
      {
        title: "6. Destinatarios y transferencias",
        paragraphs: [
          "Podemos compartir datos con proveedores tecnológicos que nos prestan servicios de alojamiento web, correo electrónico, analítica o mensajería, bajo contratos que exigen confidencialidad y medidas de seguridad adecuadas.",
          "No vendemos ni alquilamos datos personales a terceros. Podremos comunicar información cuando una autoridad competente lo exija conforme a ley.",
        ],
      },
      {
        title: "7. Sus derechos",
        paragraphs: [
          "Puede acceder, rectificar, cancelar, oponerse al tratamiento, revocar el consentimiento y solicitar la portabilidad de sus datos, conforme a la normativa peruana.",
          "Para ejercer sus derechos, escriba a ventas@ricardosymas.com indicando su solicitud y un medio para verificar su identidad. Responderemos en los plazos establecidos por ley.",
          "Si considera que sus derechos no han sido atendidos, puede presentar un reclamo ante la Autoridad Nacional de Protección de Datos Personales del Perú.",
        ],
      },
      {
        title: "8. Cookies y tecnologías similares",
        paragraphs: [
          "Utilizamos cookies esenciales para el funcionamiento del sitio y, en su caso, cookies analíticas para comprender el uso agregado de las páginas. Puede configurar su navegador para rechazar o eliminar cookies; algunas funciones del sitio podrían verse limitadas.",
        ],
      },
      {
        title: "9. Seguridad",
        paragraphs: [
          "Aplicamos medidas técnicas y organizativas razonables para proteger la información frente a acceso no autorizado, pérdida o alteración. Ningún sistema en internet es totalmente infalible; le recomendamos no enviar datos especialmente sensibles por canales no cifrados si existen alternativas más seguras.",
        ],
      },
      {
        title: "10. Cambios en esta política",
        paragraphs: [
          "Podemos actualizar esta política para reflejar cambios legales o en nuestros servicios. Publicaremos la versión vigente en este sitio con la fecha de actualización indicada al inicio del documento.",
        ],
      },
    ],
  },
  "terminos-uso": {
    id: "terminos-uso",
    title: "Términos de Uso del Sitio Web",
    updated: "30 de noviembre de 2026",
    intro:
      "Estos Términos de Uso regulan el acceso y la utilización del sitio web de RICARDOS Y MÁS SAC. Al navegar o utilizar este sitio, usted acepta estos términos. Si no está de acuerdo, le pedimos que no utilice el sitio.",
    sections: [
      {
        title: "1. Objeto",
        paragraphs: [
          "El sitio tiene fines informativos y comerciales: presentar servicios de consultoría, auditoría, desarrollo de software (incluido RHAFIS), infraestructura, nube y ciberseguridad, y facilitar el contacto con la empresa.",
        ],
      },
      {
        title: "2. Uso permitido",
        paragraphs: [
          "Usted puede consultar el contenido, enlazar a páginas públicas y utilizar los formularios de contacto de buena fe y con información veraz.",
          "Queda prohibido usar el sitio para fines ilícitos, difundir malware, intentar accesos no autorizados, extraer datos de forma masiva (scraping) sin permiso, o afectar la disponibilidad del servicio.",
        ],
      },
      {
        title: "3. Propiedad intelectual",
        paragraphs: [
          "Los textos, diseños, logotipos, marcas, software, imágenes y demás contenidos del sitio son propiedad de RICARDOS Y MÁS SAC o de sus licenciantes y están protegidos por la legislación peruana e internacional.",
          "No se concede licencia alguna salvo la visualización personal y no comercial. Cualquier reproducción o uso comercial requiere autorización escrita previa.",
        ],
      },
      {
        title: "4. Información y disponibilidad",
        paragraphs: [
          "Procuramos que la información publicada sea precisa y esté actualizada, pero no garantizamos que esté libre de errores u omisiones. El sitio puede modificarse, suspenderse o interrumpirse sin previo aviso por mantenimiento o fuerza mayor.",
        ],
      },
      {
        title: "5. Enlaces a terceros",
        paragraphs: [
          "El sitio puede contener enlaces a sitios de terceros (aliados tecnológicos, documentación, etc.). No controlamos ni asumimos responsabilidad por el contenido o las prácticas de privacidad de dichos sitios.",
        ],
      },
      {
        title: "6. Limitación de responsabilidad",
        paragraphs: [
          "En la medida permitida por la ley, RICARDOS Y MÁS SAC no será responsable por daños indirectos, lucro cesante o pérdida de datos derivados del uso o la imposibilidad de uso del sitio.",
          "La contratación de servicios profesionales se rige por propuestas, órdenes de servicio o contratos específicos, no solo por la información general del sitio.",
        ],
      },
      {
        title: "7. Datos personales",
        paragraphs: [
          "El tratamiento de datos facilitados a través del sitio se describe en nuestra Política de Privacidad, que forma parte integrante de estos Términos de Uso.",
        ],
      },
      {
        title: "8. Ley aplicable y jurisdicción",
        paragraphs: [
          "Estos términos se rigen por las leyes de la República del Perú. Cualquier controversia relacionada con el uso del sitio se someterá a los tribunales competentes de Lima, salvo norma imperativa en contrario.",
        ],
      },
      {
        title: "9. Contacto",
        paragraphs: ["Consultas sobre estos términos: ventas@ricardosymas.com · Av. Huaylas Nro. 914, Chorrillos, Lima, Perú."],
      },
    ],
  },
  "terminos-condiciones": {
    id: "terminos-condiciones",
    title: "Términos y Condiciones Generales",
    updated: "30 de noviembre de 2026",
    intro:
      "Estos Términos y Condiciones aplican a la relación comercial entre RICARDOS Y MÁS SAC y sus clientes en la prestación de servicios tecnológicos y de consultoría. Constituyen el marco general; los alcances concretos, plazos, entregables y precios se detallan en cotizaciones, órdenes de compra o contratos firmados.",
    sections: [
      {
        title: "1. Alcance de los servicios",
        paragraphs: [
          "La empresa ofrece, entre otros: consultoría y auditoría financiera/tributaria, control interno y outsourcing contable; desarrollo e implementación de software (incluido el sistema RHAFIS); infraestructura, cableado, nube, telefonía y soporte TI; y servicios de ciberseguridad.",
          "Cada proyecto se define por escrito: objetivos, entregables, cronograma, responsables y criterios de aceptación.",
        ],
      },
      {
        title: "2. Cotizaciones y contratación",
        paragraphs: [
          "Las cotizaciones tienen validez limitada al plazo indicado en el documento y no obligan a la empresa hasta su aceptación formal por el cliente.",
          "El inicio de trabajos puede condicionarse al pago de anticipos, orden de compra o firma de contrato, según se acuerde.",
        ],
      },
      {
        title: "3. Obligaciones del cliente",
        paragraphs: [
          "Facilitar información veraz, accesos, aprobaciones y recursos necesarios en los plazos acordados para no afectar el cronograma.",
          "Designar un interlocutor con facultad para decisiones técnicas y comerciales durante el proyecto.",
          "Cumplir con los pagos en las fechas establecidas y respetar las licencias de software de terceros que deban adquirirse por cuenta del cliente cuando corresponda.",
        ],
      },
      {
        title: "4. Obligaciones de la empresa",
        paragraphs: [
          "Prestar los servicios con diligencia profesional acorde a las buenas prácticas del sector y al alcance contratado.",
          "Mantener confidencialidad sobre la información del cliente que no sea de dominio público, salvo obligación legal o autorización expresa.",
          "Informar de forma oportuna sobre riesgos, dependencias o cambios de alcance que puedan impactar plazos o costos.",
        ],
      },
      {
        title: "5. Propiedad intelectual y licencias",
        paragraphs: [
          "Salvo pacto distinto por escrito, el cliente conserva la propiedad de sus datos, marcas y materiales aportados.",
          "Los desarrollos a medida, documentación y entregables creados específicamente para el cliente se licencian o ceden según lo indicado en el contrato o propuesta. Componentes reutilizables, frameworks, metodologías y know-how preexistente de RICARDOS Y MÁS SAC permanecen como propiedad de la empresa.",
          "Productos propios como RHAFIS se rigen por licencias de uso definidas en la contratación correspondiente.",
        ],
      },
      {
        title: "6. Confidencialidad",
        paragraphs: [
          "Ambas partes se comprometen a no divulgar información confidencial intercambiada durante la relación comercial, excepto a personal o subcontratistas que necesiten conocerla bajo deber de confidencialidad, o cuando la ley lo requiera.",
        ],
      },
      {
        title: "7. Garantías y limitaciones",
        paragraphs: [
          "Los servicios de consultoría y tecnología se prestan “tal como se describe” en el alcance acordado. Salvo garantía expresa en contrato, no se garantiza que el software esté libre de errores en todos los entornos ni resultados económicos específicos.",
          "La responsabilidad total de la empresa por daños directos derivados de un servicio quedará limitada, salvo dolo o norma imperativa, al monto efectivamente pagado por el cliente por ese servicio en los doce (12) meses anteriores al hecho generador.",
        ],
      },
      {
        title: "8. Fuerza mayor",
        paragraphs: [
          "Ninguna parte será responsable por incumplimientos debidos a causas fuera de su control razonable (desastres naturales, fallas masivas de internet, actos de autoridad, conflictos laborales generales, etc.), debiendo notificarse y renegociarse plazos de buena fe.",
        ],
      },
      {
        title: "9. Protección de datos",
        paragraphs: [
          "El tratamiento de datos personales en el marco de los servicios se realizará conforme a la Política de Privacidad y, cuando corresponda, a acuerdos de encargo de tratamiento entre las partes.",
        ],
      },
      {
        title: "10. Resolución de conflictos",
        paragraphs: [
          "Las partes procurarán resolver controversias de manera amigable. De no lograrse, se someterán a la jurisdicción de los tribunales competentes de Lima, Perú, salvo que el contrato específico establezca arbitraje u otro mecanismo.",
        ],
      },
      {
        title: "11. Modificaciones y contacto",
        paragraphs: [
          "RICARDOS Y MÁS SAC puede actualizar estos términos generales publicando la nueva versión en el sitio web. Para proyectos en curso prevalecerá lo pactado en el contrato vigente.",
          "Contacto: ventas@ricardosymas.com · Teléfono 937 244 089 · Av. Huaylas Nro. 914, Chorrillos, Lima, Perú.",
        ],
      },
    ],
  },
};