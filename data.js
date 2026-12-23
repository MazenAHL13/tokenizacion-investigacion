// Contenido de la página. Fuente: investigación "Tokenización WaveWare" (corte 23-12-2026).
// Estados: op = Operando, pi = Piloto, id = Idea, ref = Referencia (no es tokenización).
// Sectores: en = Energía, dc = Centros de datos, in = Infraestructura, co = Commodities.
window.DATA = {
  sectors: {
    en: { name: "Energía", short: "Energía" },
    dc: { name: "Centros de datos", short: "Data centers" },
    in: { name: "Infraestructura", short: "Infraestructura" },
    co: { name: "Commodities", short: "Commodities" }
  },

  cases: [
    { name: "Enertoken", org: "YPF Luz + Justoken", country: "Argentina", sector: "en", estado: "op",
      plain: "Contratos de electricidad que se siguen MWh por MWh",
      problem: "Las empresas grandes que compran electricidad manejan contratos y consumo en sistemas separados. Es difícil comprobar qué energía compraron y cuánta ya usaron.",
      how: "YPF Luz y Justoken crearon una plataforma donde el cliente simula, firma y sigue su contrato. Cada MWh contratado es una ficha digital (token JMWH). Cuando esa energía se consume, la ficha se destruye.",
      why: "Cada MWh es una ficha única en un registro que vendedor y comprador ven igual. Una misma energía no puede contarse dos veces.",
      flow: ["Se genera 1 MWh", "Se crea 1 ficha", "El cliente la recibe", "Se destruye al consumir"],
      lesson: "El cliente usa una plataforma normal: no necesita entender blockchain.",
      src: "https://www.justoken.com/press-releases/ypf-luz-and-justoken-announce-one-of-the-worlds-largest-tokenized-energy-asset-projects-on-the-xrp-ledger" },
    { name: "RZK Energia FIP", org: "Fondo de inversión en energía (hoy Thopen)", country: "Brasil", sector: "en", estado: "op",
      plain: "Un fondo de energía publica una copia de su registro de dueños",
      problem: "Quien invierte en un fondo depende del registro interno del administrador para saber cuántas partes (cuotas) existen y de quién son.",
      how: "La empresa CRX copia las cuotas de este fondo en XRP Ledger, una blockchain pública. Esas cuotas no se pueden vender ni pasar a otra persona por esa vía.",
      why: "La copia pública permite que cualquiera compruebe el registro. Es un «registro espejo»: refleja el registro oficial, que sigue siendo el tradicional.",
      flow: ["Registro oficial del fondo", "Copia en blockchain", "Cualquiera puede verificar"],
      lesson: "Poner algo en blockchain no lo hace más fácil de vender: estas cuotas siguen sin poder transferirse.",
      src: "https://app.rwa.xyz/assets/BR0DP3CTF002" },
    { name: "GetSolar", org: "Préstamo tokenizado", country: "Singapur", sector: "en", estado: "op",
      plain: "Un préstamo para paneles solares dividido en partes pequeñas",
      problem: "Los proyectos solares pequeños son demasiado chicos para que un banco o un fondo grande les preste.",
      how: "GetSolar lanzó un préstamo respaldado por proyectos solares y lo dividió en fichas. Cada ficha es una parte de ese préstamo.",
      why: "Al dividir la deuda en fichas, más personas pueden prestar montos menores, y el registro lleva quién tiene cada parte. Requiere que la ley reconozca esas partes.",
      flow: ["Proyectos solares", "Necesitan un préstamo", "Se divide en fichas", "Muchos inversionistas"],
      lesson: "Sirve para juntar capital de muchas fuentes pequeñas.",
      src: "https://investax.io/blog/q3-2026-real-world-asset-tokenization-market-report" },
    { name: "Enerdex", org: "Mercado de energía en desarrollo", country: "Global", sector: "en", estado: "pi",
      plain: "Comprar y vender energía con el pago registrado en automático",
      problem: "En un mercado de energía varias partes deben acordar cuánta energía se entregó y cuánto se debe pagar. Cada una lleva sus propias cuentas y luego hay que cuadrarlas.",
      how: "Enerdex propone hacer esa coordinación y el pago (la «liquidación») sobre XRP Ledger. Todavía es un diseño en desarrollo, con una demo en la red de pruebas.",
      why: "Un solo registro compartido evita que cada parte tenga su versión y haya que cuadrarlas después.",
      flow: ["Lectura del medidor", "Registro compartido", "Pago automático"],
      lesson: "Su propio documento reconoce que la blockchain no comprueba si el medidor dice la verdad.",
      src: "https://enerdex.org/whitepaper" },

    { name: "CoreWeave", org: "Proveedor de cómputo para IA", country: "EE. UU.", sector: "dc", estado: "ref",
      plain: "Las tarjetas gráficas (GPU) ya sirven como garantía de un préstamo",
      problem: "Equipar centros de datos para IA cuesta muchísimo. Las GPU, los chips que hacen el cálculo, son la mayor parte del gasto.",
      how: "CoreWeave obtuvo un préstamo de USD 8.500 M garantizado por su infraestructura de cómputo y un contrato con un cliente de IA.",
      whyLabel: "Por qué lo incluimos",
      why: "No usa tokenización. Muestra que el cómputo ya se trata como un activo que respalda deuda; tokenizar sería dividir ese tipo de deuda en fichas.",
      flow: ["GPU + contratos", "Sirven de garantía", "Préstamo de USD 8.500 M"],
      lesson: "Las GPU pierden valor rápido, así que la garantía se desgasta.",
      src: "https://blockmaze.bloq.ink/blog/tokenized-gpu-compute-financing" },
    { name: "Falcon Finance", org: "Deuda tokenizada para GPU", country: "El Salvador", sector: "dc", estado: "pi",
      plain: "Prestar dinero para comprar GPU, dividido en fichas",
      problem: "Quien compra GPU para un centro de datos paga mucho antes de recibirlas y empezar a ganar dinero. Necesita financiar esa espera.",
      how: "Falcon Finance arma un préstamo para comprar GPU en El Salvador y lo divide en fichas. Los inversionistas prestan dinero y recuperan su parte cuando el negocio paga. A agosto de 2026 aún no se vendía.",
      why: "Las fichas permiten repartir el préstamo entre muchos inversionistas y, según el proyecto, venderlas a otro antes de que termine.",
      flow: ["Inversionistas prestan", "Se compran GPU", "El cómputo genera ingresos", "Se devuelve el préstamo"],
      lesson: "Riesgo alto: si el hardware pierde valor o el negocio no paga, el inversionista pierde.",
      src: "https://alexablockchain.com/falcon-finance-turns-the-wait-for-ai-gpus-into-a-tradable-investment/" },
    { name: "Energy Web", org: "Herramientas abiertas de energía limpia", country: "Global", sector: "dc", estado: "pi",
      plain: "Probar hora por hora que un centro de datos usó energía limpia",
      problem: "Los certificados verdes tradicionales cubren periodos largos. No muestran si la energía limpia se produjo a la misma hora en que se consumió.",
      how: "Energy Web publicó herramientas para emitir certificados por hora y lugar y emparejarlos con el consumo. Granular Energy y Xpansiv trabajan en lo mismo.",
      why: "Cada certificado es una ficha única que se «retira» al usarse, así no se cuenta dos veces. Ojo: no todas estas soluciones usan blockchain.",
      flow: ["Energía solar 14–15 h", "Certificado de esa hora", "Consumo 14–15 h", "Se retira"],
      lesson: "Lo que importa es el dato por hora; la blockchain es una de varias formas de registrarlo.",
      src: "https://medium.com/energy-web-insights/energy-web-shares-open-source-tech-toolkit-for-simplifying-24-7-clean-energy-procurement-41ac2e8225eb" },

    { name: "CSD BR + BTG Pactual", org: "Entidad registradora + banco", country: "Brasil", sector: "in", estado: "op",
      plain: "Una copia pública y verificable de registros oficiales de fondos",
      problem: "El registro de quién posee cada parte de un fondo está en la base de datos privada de la entidad registradora. Los demás solo ven lo que ella informa.",
      how: "CSD BR, que registra activos en Brasil, copia en XRP Ledger los registros de fondos, como los de BTG Pactual, usando las fichas propias de esa red (MPT). Su base de datos sigue siendo la oficial.",
      why: "Es un «registro espejo»: la blockchain refleja el registro oficial sin reemplazarlo. Se gana una copia que todos pueden comprobar sin cambiar las reglas legales.",
      flow: ["Registro oficial", "Se copia a blockchain", "Copia verificable por todos"],
      lesson: "Empezar como espejo es la forma de menor riesgo.",
      src: "https://www.coindesk.com/tech/2026/09/30/xrp-ledger-starts-carrying-fund-records-from-brazil-operator-overseeing-usd4-trillion" },
    { name: "Zuvia", org: "Plataforma de financiamiento colectivo", country: "Brasil", sector: "in", estado: "op",
      plain: "Invertir desde R$ 25 en un proyecto y poder revender tu parte",
      problem: "En el financiamiento colectivo, muchas personas aportan poco dinero a un proyecto. Normalmente ese aporte queda atrapado hasta que el proyecto termina: no hay dónde venderlo.",
      how: "Zuvia convierte cada aporte en una ficha y permite revenderla usando la infraestructura de B3, la bolsa de valores de Brasil. Se puede invertir desde R$ 25.",
      why: "La ficha registra quién es dueño de cada parte. Eso facilita dividir la inversión en montos pequeños y pasarla a otra persona.",
      flow: ["Muchas personas aportan", "Cada aporte es una ficha", "Se puede revender en B3"],
      lesson: "Zuvia advierte que puedes perder todo y que tal vez no haya comprador cuando quieras vender.",
      src: "https://app.zuvia.com.br/material_didatico_v2.pdf" },
    { name: "Maharashtra", org: "Gobierno estatal", country: "India", sector: "in", estado: "pi",
      plain: "Un gobierno estudia financiar líneas eléctricas vendiendo partes de sus ingresos",
      problem: "Construir nuevas líneas de transmisión eléctrica cuesta mucho y el Estado necesita capital.",
      how: "El estado de Maharashtra estudia tokenizar parte de su red de transmisión: vender fichas que dan derecho a una parte de los ingresos que generan esas líneas.",
      why: "Dividir los ingresos en fichas podría atraer a muchos inversionistas con montos menores. Todavía está en estudio.",
      flow: ["Líneas eléctricas", "Generan ingresos", "Fichas con derecho a esos ingresos", "Capital para nuevas líneas"],
      lesson: "Los Estados ya miran la tokenización para financiar infraestructura.",
      src: "https://www.coindesk.com/markets/2026/09/11/india-s-richest-state-is-exploring-tokenizing-its-own-assets-to-fund-new-infrastructure" },

    { name: "Agrotoken", org: "Hoy parte de Justoken", country: "Argentina", sector: "co", estado: "op",
      plain: "El agricultor paga sus insumos con grano convertido en fichas",
      problem: "Un agricultor puede tener grano guardado pero no dinero ni crédito para comprar semillas o fertilizantes.",
      how: "Agrotoken convierte toneladas de grano respaldadas en fichas digitales. El agricultor paga a sus proveedores con esas fichas.",
      why: "Cada ficha representa grano real y verificado. El proveedor acepta un pago que puede comprobar.",
      flow: ["Grano en el silo", "Se convierte en fichas", "Paga semillas y fertilizantes"],
      lesson: "Todo depende de que el grano exista y esté verificado.",
      src: "https://a-bots.com/blog/commodity-tokenization-platform-development", srcNote: "fuente secundaria" },
    { name: "Oro en bóveda", org: "Ejemplo: PAX Gold (Paxos)", country: "EE. UU. / Global", sector: "co", estado: "op",
      plain: "Tener una fracción de oro sin comprar un lingote entero",
      problem: "Comprar oro físico exige montos grandes, transporte y un lugar seguro donde guardarlo.",
      how: "Una entidad guarda el oro en una bóveda y emite fichas. Cada ficha representa una cantidad de ese metal.",
      why: "Permite tener fracciones pequeñas y traspasarlas fácilmente. La bóveda y los auditores garantizan que el oro existe. Es el uso más grande en commodities.",
      flow: ["Oro en una bóveda", "Fichas por cada gramo u onza", "El inversionista compra una parte"],
      lesson: "Funciona porque la custodia y la auditoría ya existían.",
      src: "https://onino.io/blog/how-to-tokenize-precious-metals-and-commodities" },
    { name: "Recibos de almacén", org: "Registro de recibos de Shanghái (NCWR)", country: "China", sector: "co", estado: "pi",
      plain: "Usar metal guardado en un almacén como garantía de un crédito",
      problem: "Una empresa con metal en un almacén necesita crédito. El banco quiere saber que el metal existe y que no está comprometido con otro préstamo.",
      how: "Shanghái creó en 2022 un registro independiente de recibos de almacén para metales. Las empresas inscriben sus recibos y los dan en prenda a bancos; un piloto ya cubre 993 t.",
      why: "Si cada lote tiene un solo certificado registrado, es más difícil usarlo como garantía de dos préstamos a la vez (la «doble pignoración»).",
      flow: ["Metal en almacén", "Certificado digital único", "Garantía para un crédito"],
      lesson: "La blockchain ayuda a compartir datos, pero siguen haciendo falta auditorías físicas.",
      src: "https://english.shanghai.gov.cn/en-FinancialReformandInnovation/20260508/50afe7d30da64ae59f17b66276f1fafa.html" }
  ],

  glossary: [
    ["Token (ficha)", "Un registro digital que representa algo real: 1 MWh, una parte de un préstamo, un gramo de oro."],
    ["Blockchain", "Un registro compartido entre muchas computadoras. Lo que se anota ahí es muy difícil de borrar o cambiar."],
    ["XRP Ledger (XRPL)", "Una blockchain pública muy usada para tokens. Aparece en varios de estos casos."],
    ["Registro espejo", "Una copia en blockchain de un registro oficial que sigue existiendo aparte. Sirve para verificar, no para reemplazar."],
    ["Retirar o destruir", "Marcar una ficha como usada para que no pueda usarse otra vez."],
    ["Fraccionar", "Dividir algo grande (un préstamo, un lingote) en partes pequeñas que distintas personas pueden tener."]
  ],

  // Usos por sector (tabla de la investigación)
  uses: {
    en: [
      ["Contratos de energía trazables", "1 MWh contratado", "op"],
      ["Deuda para solar y baterías", "Participación en un préstamo", "op"],
      ["Certificados de origen renovable", "Certificado único que se retira", "pi"],
      ["Activos de transmisión", "Derecho sobre ingresos de un activo", "pi"],
      ["Excedentes de generación distribuida", "Registro de kWh inyectados", "id"]
    ],
    dc: [
      ["Certificado de energía limpia por hora", "Bloque de energía con hora y lugar", "pi"],
      ["Financiamiento de GPU y ampliaciones", "Deuda respaldada por equipos y contratos", "pi"],
      ["Capacidad prepagada", "Derecho a usar racks u horas de cómputo", "id"],
      ["Flexibilidad de consumo", "Comprobante de consumo desplazado", "id"]
    ],
    co: [
      ["Grano como medio de pago", "Toneladas respaldadas", "op"],
      ["Oro y metales en bóveda", "Cantidad de metal en custodia", "op"],
      ["Certificado de depósito digital", "Derecho sobre un lote almacenado", "pi"],
      ["Trazabilidad de lote (mina o campo a puerto)", "Lote con historial y certificados", "id"]
    ]
  },

  quiz: [
    "¿Hay varias partes que hoy llevan registros separados?",
    "¿Importa probar origen, propiedad o uso único?",
    "¿Hay una fuente de datos confiable (medidores, inspectores, almacenes, auditores)?",
    "¿Existe un marco legal para el derecho que representaría el token?"
  ],

  bolivia: [
    { sector: "Agroindustria", oferta: "Trazabilidad de origen y evidencias para EUDR", prio: 4, label: "Alta", why: "El reglamento europeo contra la deforestación aplica desde el 30-12-2026. No exige blockchain: el valor está en los datos." },
    { sector: "Minería", oferta: "Trazabilidad de lote y certificados", prio: 3, label: "Media-alta", why: "Exportaciones de USD 11.733 M entre enero y octubre de 2026, impulsadas por plata, oro y zinc." },
    { sector: "Energía", oferta: "Registro de generación distribuida y certificados de origen", prio: 2, label: "Media", why: "El DS 5549 (2026) incorpora generación distribuida de 1 a 6 MW. Mercado por confirmar." },
    { sector: "Entidades financieras", oferta: "Plataforma de emisión y registro", prio: 2, label: "Media", why: "Requiere un cliente con licencia de ASFI." },
    { sector: "Centros de datos", oferta: "Certificados de energía y contratos de capacidad", prio: 1, label: "Baja", why: "Conviene ofrecerlo primero en mercados con más centros, como Chile." }
  ],

  region: [
    { name: "Bolivia", txt: "Marco propio: DS 5384 y licencia de ASFI." },
    { name: "Brasil", txt: "Mercado más activo; piloto de la CVM hasta 2027." },
    { name: "Argentina", txt: "Referencia en energía y grano." },
    { name: "Paraguay", txt: "Ley 7572/2025 admite registros distribuidos; faltan reglas." },
    { name: "Perú", txt: "Sin régimen propio; la SMV evalúa un sandbox." },
    { name: "Chile", txt: "Demanda de centros de datos en fuerte alza; regulación por revisar." },
    { name: "EE. UU.", txt: "Un valor tokenizado sigue siendo un valor (SEC)." }
  ]
};
