// Contenido de la página. Fuente: "Tokenización WaveWare - Investigación y brief" (corte 23-12-2026).
// Editar aquí, no en index.html. Estados: "op" = Operando, "pi" = Piloto, "id" = Idea.
window.CONTENT = {
  areas: {
    dc: {
      label: "Centros de datos",
      context: 'La IEA proyecta que su consumo eléctrico pase de 485 TWh en 2025 a unos 950 TWh en 2030.',
      contextSrc: "https://iea.blob.core.windows.net/assets/3179f7f8-01f6-4dd6-bffa-c9f7b73f1dc9/KeyQuestionsonEnergyandAI.pdf",
      rows: [
        { uso: "Certificado de energía limpia por hora", problema: "Demostrar qué energía usó, cuándo y dónde", token: "Bloque de energía con hora y lugar, de un solo uso", estado: "pi", nota: "Piloto en el mercado; idea para nosotros" },
        { uso: "Financiamiento de equipos (GPU, ampliaciones)", problema: "Conseguir capital para hardware", token: "Participación en deuda respaldada por equipos y contratos", estado: "pi" },
        { uso: "Capacidad prepagada", problema: "Vender capacidad antes de construirla", token: "Derecho a usar racks u horas de cómputo en una fecha", estado: "id" },
        { uso: "Flexibilidad de consumo", problema: "Mover cargas a horas con excedente", token: "Comprobante de consumo desplazado", estado: "id" }
      ],
      risks: "Depreciación rápida del hardware, impago, datos de utilización difíciles de verificar y posible tratamiento como valor."
    },
    en: {
      label: "Infraestructura energética",
      context: "Casi 200 TWh de solar y eólica se recortaron en 2025. La tokenización no construye redes: sirve para registrar y repartir.",
      contextSrc: "https://www.iea.org/files/2e65f28e-b5f9-4f1b-86eb-942fc2946ceb/Renewables2026.pdf",
      rows: [
        { uso: "Contratos de energía trazables", problema: "Gestión dispersa de contratos y consumo", token: "1 MWh contratado", estado: "op", nota: "Operando en Argentina" },
        { uso: "Deuda para solar y baterías", problema: "Proyectos pequeños sin acceso a capital", token: "Participación en un préstamo", estado: "op", nota: "Operando en otros mercados" },
        { uso: "Certificados de origen renovable", problema: "Doble conteo y afirmaciones dudosas", token: "Certificado único que se retira", estado: "pi" },
        { uso: "Excedentes de generación distribuida", problema: "Medir y retribuir energía inyectada", token: "Registro de kWh inyectados", estado: "id" },
        { uso: "Activos de transmisión", problema: "Financiar nuevas líneas", token: "Derecho sobre ingresos de un activo", estado: "pi", nota: "En estudio" }
      ],
      risks: "La red no verifica los medidores: el dato de entrada debe venir de una fuente confiable."
    },
    co: {
      label: "Commodities",
      context: "Las materias primas tokenizadas suman alrededor de 5.000 millones de dólares, en su gran mayoría oro.",
      contextSrc: "https://onino.io/blog/how-to-tokenize-precious-metals-and-commodities",
      rows: [
        { uso: "Trazabilidad de lote", problema: "Probar origen ante compradores, de la mina o el campo al puerto", token: "Lote con historial y certificados", estado: "id" },
        { uso: "Certificado de depósito digital", problema: "Usar inventario como garantía", token: "Derecho sobre un lote almacenado", estado: "pi", nota: "China, metales; fuente por verificar" },
        { uso: "Grano como medio de pago", problema: "Agricultor sin crédito", token: "Toneladas respaldadas", estado: "op", nota: "Argentina (Agrotoken); fuente secundaria" },
        { uso: "Oro y metales en bóveda", problema: "Acceso fraccionado", token: "Cantidad de metal en custodia", estado: "op" }
      ],
      risks: "Existencia y calidad física, doble pignoración, custodia, canje difícil en productos agrícolas y lavado de dinero (crítico en oro)."
    }
  },

  cases: [
    { name: "Enertoken", where: "YPF Luz y Justoken · Argentina", what: "Grandes usuarios simulan, firman y siguen su energía. Un token JMWH equivale a 1 MWh y se quema al consumirse.", lesson: "El cliente no necesita entender blockchain.", estado: "op", src: "https://www.justoken.com/press-releases/ypf-luz-and-justoken-announce-one-of-the-worlds-largest-tokenized-energy-asset-projects-on-the-xrp-ledger" },
    { name: "CSD BR y BTG Pactual", where: "Brasil", what: "Copian en XRP Ledger los registros de fondos con tokens MPT. Su base de datos sigue siendo la oficial.", lesson: "Empezar como registro espejo reduce el riesgo.", estado: "op", src: "https://www.coindesk.com/tech/2026/09/30/xrp-ledger-starts-carrying-fund-records-from-brazil-operator-overseeing-usd4-trillion" },
    { name: "Agrotoken", where: "Argentina", what: "Toneladas de grano respaldan tokens que el agricultor usa como medio de pago.", lesson: "El valor está en el respaldo físico verificable.", estado: "op", src: "https://a-bots.com/blog/commodity-tokenization-platform-development", srcNote: "Fuente secundaria" }
  ],

  quiz: [
    "¿Hay varias partes que hoy llevan registros separados?",
    "¿Importa probar origen, propiedad o uso único?",
    "¿Hay una fuente de datos confiable (medidores, inspectores, almacenes, auditores)?",
    "¿Existe un marco legal para el derecho que representaría el token?"
  ],

  countries: [
    { id: "bo", name: "Bolivia", situacion: "El DS 5384 (mayo de 2025) define \"activo tokenizado\" y crea las Empresas de Tecnología Financiera, que necesitan licencia de ASFI. ASFI reformó el reglamento en 2026 (Resolución 373/2026). Si el token es un valor, aplica la Ley 1834 del Mercado de Valores.", enfoque: "Agroindustria (evidencias para EUDR) y minería: trazabilidad de origen y de lote. Energía distribuida a media escala tras el DS 5549.", src: "https://www.asfi.gob.bo/sites/default/files/2025-08/Decreto%20Supremo%20N%C2%B0%205384%20de%20fecha%207%20de%20mayo%20de%202025.pdf", srcLabel: "DS 5384 (ASFI)", open: "Pregunta legal abierta: el decreto no aclara si un proveedor de software que solo sirve a entidades autorizadas necesita licencia." },
    { id: "pe", name: "Perú", situacion: "Sin régimen propio de tokenización. Hay financiamiento participativo regulado y la SMV evalúa un sandbox.", enfoque: "Trazabilidad minera y agro.", src: "https://practiceguides.chambers.com/practice-guides/fintech-2026/peru/trends-and-developments", srcLabel: "Chambers" },
    { id: "py", name: "Paraguay", situacion: "La Ley 7572/2025 admite valores en registros distribuidos; faltan reglas.", enfoque: "Energía, agro y centros de datos.", src: "https://www.unknowngravity.com/en/articulos/asset-tokenization-in-latin-america", srcLabel: "Mapa regional" },
    { id: "br", name: "Brasil", situacion: "El mercado más activo de la región. La CVM realiza un piloto hasta 2027.", enfoque: "Aprender y aliarse.", src: "https://www.ativovirtual.com.br/avnews/artigos/cvm-aprova-8-projetos-de-tokenizacao-de-ativos", srcLabel: "AVNews" },
    { id: "ar", name: "Argentina", situacion: "Referencia regional en energía (Enertoken) y grano (Agrotoken).", enfoque: "Aprender y aliarse." },
    { id: "us", name: "Estados Unidos", situacion: "Un valor tokenizado sigue siendo un valor.", enfoque: "Tecnología B2B, con asesoría legal.", src: "https://www.investor.gov/introduction-investing/investing-basics/investment-products/tokenized-securities", srcLabel: "SEC" },
    { id: "cl", name: "Chile", situacion: "Se estima que la demanda de los centros de datos subirá de 552 MW en 2026 a 1.381 MW en 2030. Falta revisar la regulación.", enfoque: "Certificados de energía para centros de datos.", src: "https://www.bnamericas.com/en/news/open-letter-chile-and-the-ai-economy-the-energy-challenge-of-data-centers", srcLabel: "BNamericas" }
  ],

  packages: [
    { n: "01", name: "Diagnóstico", what: "Caso de uso, prueba de utilidad, mapa legal y de datos. Termina con una decisión: seguir o no.", time: "1 sprint · 2 semanas" },
    { n: "02", name: "Prototipo", what: "Demo en red de pruebas con datos simulados.", time: "2 a 3 sprints" },
    { n: "03", name: "Plataforma", what: "Producción para un cliente autorizado: portal, integraciones, KYC de terceros y auditoría.", time: "Según alcance" },
    { n: "04", name: "Operación", what: "Monitoreo, soporte y mejoras.", time: "Mensual" }
  ]
};
