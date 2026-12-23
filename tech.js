// Detalle técnico por caso. Cada dato lleva su fuente. Investigación al 23-12-2026.
// Reglas: "analisis" = opinión nuestra, siempre rotulada. "noConfirmado" = lo que no pudimos verificar.
// Clave = nombre del caso en data.js.
window.TECH = {
  "Enertoken": {
    red: "XRP Ledger (pública)",
    estandar: "Token emitido en XRPL (RWA.xyz lo rotula «XRPL-Token»; no se publica si usa líneas de confianza o MPT)",
    modelo: "Distribuido, transferible solo dentro de una lista blanca",
    actores: [["YPF Luz", "Generadora de electricidad del grupo YPF; socio de energía"], ["Justoken", "Desarrolló la plataforma Enertoken y ofrece el token JMWH"], ["Clientes", "Empresas y grandes consumidores de energía"]],
    pasos: [
      "El cliente simula costos y firma su contrato de energía dentro de la plataforma Enertoken.",
      "Según el contrato firmado, se le asignan tokens JMWH: cada uno vale 1 MWh.",
      "Los tokens solo pueden moverse entre cuentas autorizadas (lista blanca).",
      "La plataforma sigue el consumo, factura y genera reportes en tiempo real.",
      "Cuando la energía se entrega y se consume, los tokens correspondientes se queman (se destruyen)."
    ],
    cifras: [["Valor al lanzamiento (mar. 2026)", "> USD 800 M"], ["Valor total según RWA.xyz (dato en vivo)", "≈ USD 2.420 M"], ["Titulares según RWA.xyz", "176"], ["Plazo", "5 años"]],
    negocio: "Justoken no publica precios. RWA.xyz indica 0 % de suscripción y de rescate, y comisiones «por emisión, transferencia o uso como garantía» según el caso. Justoken también vende otros productos de tokenización (garantías de crédito para bancos, trazabilidad, emisión institucional).",
    porque: "El comunicado no da una razón técnica concreta. Destaca la estabilidad de XRPL durante una década, sus «funciones institucionales integradas» y la claridad regulatoria.",
    analisisPorque: "XRPL permite emitir, restringir (lista blanca) y quemar tokens con funciones nativas, sin programar contratos inteligentes, y con comisiones de fracciones de centavo. Eso encaja con un uso de muchas emisiones y quemas pequeñas atadas a contratos.",
    ventajas: ["Generadora y cliente ven el mismo registro de cada MWh.", "La quema al consumir impide contar la misma energía dos veces.", "El cliente usa una plataforma normal; la blockchain queda por debajo.", "Comisiones de red mínimas: en una muestra de pagos JMWH sumaron 0,000396 XRP."],
    desventajas: ["Con lista blanca no hay mercado abierto: el token es una herramienta de gestión, no un activo líquido.", "El consumo sigue dependiendo del medidor y de quien lo informa.", "Las cifras públicas no cuadran entre sí (USD 800 M vs ≈ USD 2.420 M).", "El emisor legal, el custodio y el auditor no son públicos."],
    cuando: "Contratos de energía entre varias partes que hoy concilian entregas y facturas por separado. No vale la pena si una sola empresa lleva todo el registro.",
    noConfirmado: ["Tipo exacto de token en XRPL (línea de confianza o MPT).", "Emisor legal y custodio (RWA.xyz los oculta tras inicio de sesión).", "Público objetivo: el comunicado habla de grandes consumidores; la web de Justoken, de generadoras y distribuidoras."],
    fuentes: [["Justoken: comunicado YPF Luz + Justoken (mar. 2026)", "https://www.justoken.com/press-releases/ypf-luz-and-justoken-announce-one-of-the-worlds-largest-tokenized-energy-asset-projects-on-the-xrp-ledger"], ["RWA.xyz: ficha del token JMWH", "https://app.rwa.xyz/assets/JMWH"], ["Cenário Energia: Enertoken en XRPL", "https://cenarioenergia.com.br/2026/03/17/ypf-luz-tokenizacao-energia-enertoken-blockchain/"], ["CryptoSlate: análisis de transferencias JMWH", "https://cryptoslate.com/an-electricity-token-logged-2-3-billion-across-91-transfers-where-did-xrp-come-in/"]]
  },

  "RZK Energia FIP": {
    red: "XRP Ledger",
    estandar: "Token de XRPL (rotulado «XRPL-Token» por RWA.xyz)",
    modelo: "Representado (registro espejo): no transferible y sin rescate",
    actores: [["RZK Energia FIP", "Fondo de inversión en participaciones de infraestructura (RZK pasó a llamarse Thopen)"], ["CRX Digital Assets", "Plataforma que ofrece el token"]],
    pasos: [
      "El fondo lleva su registro oficial de cuotistas fuera de la blockchain, como cualquier fondo brasileño.",
      "La clase única de cuotas del fondo se refleja como token en XRP Ledger.",
      "Los tokens no se pueden transferir ni rescatar: solo muestran la foto del registro.",
      "Cualquiera puede consultar en la cadena cuántos tokens existen y cuántos titulares hay."
    ],
    cifras: [["Tokens en circulación", "1.416,29"], ["Titulares", "2"], ["Transferencias en 30 días", "0"], ["Inicio", "24-08-2026"]],
    negocio: "No publicado. El gestor, el emisor legal y el custodio aparecen ocultos o «no suministrados» en RWA.xyz.",
    porque: "No hay una explicación pública de por qué se eligió XRPL.",
    analisisPorque: "Un registro espejo da transparencia sin cambiar el régimen legal del fondo: la cuota sigue siendo la misma, solo se agrega una copia verificable.",
    ventajas: ["Cualquiera puede comprobar el número de cuotas y titulares.", "No exige nuevas autorizaciones: el registro oficial no cambia."],
    desventajas: ["No crea liquidez: los tokens no se mueven (0 transferencias en 30 días).", "Datos clave del fondo no son públicos en la ficha.", "Si el registro oficial cambia y la copia no se actualiza, la copia engaña."],
    cuando: "Cuando se busca transparencia y auditoría del registro, sin abrir un mercado nuevo ni cambiar el marco legal.",
    noConfirmado: ["Rol exacto de CRX en el registro en cadena.", "Gestor, emisor legal y custodio.", "Tamaño real del fondo representado."],
    fuentes: [["RWA.xyz: ficha RZK Energia FIP", "https://app.rwa.xyz/assets/BR0DP3CTF002"], ["Cenário Energia: Thopen y Pontal Energy", "https://cenarioenergia.com.br/2025/03/11/pontal-energy-acelera-expansao-da-thopen-e-investe-r-23-bilhoes-em-energia-renovavel/"]]
  },

  "GetSolar": {
    red: "No publicada. InvestaX opera en varias redes (Ethereum, Polygon, Base, Hedera, XDC, BNB Chain, Kaia, según fuentes secundarias)",
    estandar: "No publicado",
    modelo: "Valor tokenizado (deuda) vendido por una plataforma con licencia",
    actores: [["GetSolar", "Instaladora solar residencial de Singapur, fundada en 2020"], ["Getsolar AssetCo A Pte Ltd", "Filial que emite el token"], ["InvestaX (IC SG Pte. Ltd.)", "Plataforma con licencia de mercados de capitales de la Autoridad Monetaria de Singapur (CMS100635)"]],
    pasos: [
      "GetSolar agrupa su cartera de instalaciones solares residenciales en una filial (AssetCo).",
      "La filial emite tokens que representan partes de una deuda, para refinanciar esa cartera.",
      "InvestaX hace la verificación de identidad (KYC) y ofrece los tokens solo a inversionistas acreditados, institucionales o expertos.",
      "InvestaX registra la titularidad en su tecnología de registro distribuido y puede habilitar la reventa en su mercado organizado."
    ],
    cifras: [["Monto proyectado", "USD 450.000"], ["Inversionistas permitidos", "Acreditados, institucionales o expertos"]],
    negocio: "InvestaX vende la tokenización como servicio con licencia: emisión, mercado secundario, custodia y gestión posterior. GetSolar paga por ese servicio para acceder a inversionistas.",
    porque: "La ventaja no es una red concreta, sino usar una plataforma ya licenciada que resuelve emisión, KYC, custodia y reventa.",
    analisisPorque: "Para una pyme es más barato contratar una plataforma regulada que montar su propia emisión. A cambio, depende de ella.",
    ventajas: ["Acceso a capital para un proyecto demasiado pequeño para un banco grande.", "Cumplimiento regulatorio resuelto por la plataforma."],
    desventajas: ["Solo para inversionistas acreditados: el fraccionamiento no llega al público.", "Montos pequeños y poca liquidez esperable.", "Ni la red ni los términos (plazo, interés) son públicos."],
    cuando: "Proyectos de energía pequeños que necesitan capital y pueden pagar a una plataforma regulada.",
    noConfirmado: ["Red y estándar del token.", "Plazo, tasa de interés y estado actual de la oferta (la ficha ya no aparece en el listado público de InvestaX)."],
    fuentes: [["InvestaX: ficha GetSolar AssetCo Series 1", "https://investax.io/deals/getsolar-assetco-series-1"], ["InvestaX: tokenización como servicio", "https://investax.io/tokenization-saas"], ["InvestaX: informe de mercado Q3 2026", "https://investax.io/blog/q3-2026-real-world-asset-tokenization-market-report"]]
  },

  "Enerdex": {
    red: "XRP Ledger",
    estandar: "El documento no menciona tokens; usa XRPL como registro de liquidación",
    modelo: "Registro de coordinación y liquidación (diseño en desarrollo)",
    actores: [["Enerdex", "Proyecto de infraestructura para mercados de energía"], ["Usuarios previstos", "Productores, operadores de red y participantes del mercado"]],
    pasos: [
      "Explorer muestra la red de energía y su actividad.",
      "Mesh conecta a los participantes y sus equipos.",
      "Grid Ops apoya la operación diaria.",
      "Epoch coordina los registros de liquidación en XRPL, usando sus firmas, comisiones, rutas de pago y resultados validados."
    ],
    cifras: [["Estado", "Diseño; demo en red de pruebas pública de XRPL"]],
    negocio: "No publicado.",
    porque: "El documento enumera lo que aporta XRPL: resultados validados (finalidad), registros públicos, firmas autorizadas y rutas de pago.",
    analisisPorque: "XRPL da un registro barato y rápido de quién acordó qué. Enerdex lo usa para la parte financiera, no para la física.",
    ventajas: ["Un solo registro de liquidación para todos los participantes.", "Es honesto sobre sus límites."],
    desventajas: ["No está en operación: la demo mezcla transacciones reales de prueba con registros de energía ilustrativos.", "La red no verifica lecturas de medidores ni la entrega física: lo dice su propio documento.", "Sin modelo de negocio publicado."],
    cuando: "Mercados locales de energía con muchos participantes que liquidan entre sí, siempre que exista una fuente confiable de mediciones.",
    noConfirmado: ["Cómo entran los datos de medidores (no se mencionan oráculos).", "Socios reales: los logos de su web no prueban alianzas."],
    fuentes: [["Enerdex: whitepaper", "https://enerdex.org/whitepaper/"], ["Enerdex: sitio", "https://enerdex.org"]]
  },

  "CoreWeave": {
    red: "Ninguna: es un préstamo tradicional",
    estandar: "No aplica",
    modelo: "Préstamo sin recurso, garantizado por infraestructura y un contrato de cliente",
    actores: [["CoreWeave", "Proveedor de nube de cómputo para IA"], ["Blackstone Credit & Insurance", "Prestamista ancla"], ["MUFG, Morgan Stanley, Goldman Sachs, JPMorgan", "Estructuración y colocación"]],
    pasos: [
      "CoreWeave crea una sociedad vehículo (CoreWeave Compute Acquisition Co. VIII) que tiene la infraestructura de cómputo y un contrato con un cliente de IA.",
      "La sociedad recibe un préstamo de giro diferido: puede pedir hasta ≈ USD 7.500 M al inicio y hasta USD 8.500 M cuando los activos se estabilizan.",
      "La garantía son prácticamente todos los activos de esa sociedad: la infraestructura y el contrato de cliente.",
      "Si no paga, los prestamistas cobran sobre esos activos, no sobre el resto de CoreWeave (sin recurso)."
    ],
    cifras: [["Tamaño", "USD 8.500 M"], ["Calificación", "A3 (Moody's) / A low (DBRS)"], ["Tasa", "SOFR + 2,25 % (flotante) o ≈ 5,9 % (fija)"], ["Vencimiento", "Marzo de 2032"]],
    negocio: "Financia servicios de nube ya contratados por una empresa de IA. El contrato garantiza los ingresos que pagan la deuda.",
    porque: "Es el primer financiamiento con grado de inversión respaldado por infraestructura de cómputo y un contrato de cliente.",
    analisisPorque: "Lo incluimos porque muestra que el cómputo ya sirve de garantía. Tokenizar sería dividir este tipo de deuda en fichas para más inversionistas; aquí solo participan grandes instituciones.",
    ventajas: ["Grado de inversión: tasa más baja.", "Estructura probada en mercados tradicionales."],
    desventajas: ["Solo accesible a grandes instituciones.", "Las GPU se deprecian rápido; el contrato de cliente es clave."],
    cuando: "Empresas grandes con contratos firmes. La tokenización tendría sentido para operadores medianos que no llegan a estos prestamistas.",
    noConfirmado: ["Nombre del cliente de IA (la prensa menciona a Meta; el comunicado oficial no lo nombra)."],
    fuentes: [["CoreWeave: comunicado oficial (31-03-2026)", "https://investors.coreweave.com/news/news-details/2026/CoreWeave-Closes-Landmark-8-5-Billion-Financing-Facility-Achieving-First-Investment-Grade-Rated-GPU-backed-Financing/default.aspx"]]
  },

  "Falcon Finance": {
    red: "No publicada. Se negociaría en plataformas abiertas como Uniswap",
    estandar: "No publicado",
    modelo: "Deuda tokenizada: «forward de GPU» emitido bajo la par",
    actores: [["Falcon Finance", "Protocolo de finanzas en cadena, emisor del dólar sintético USDf"], ["NOTA S.A.S. de C.V. (PSAD-0088)", "Emisor con licencia bajo la Ley de Emisión de Activos Digitales de El Salvador (supervisa la CNAD)"], ["Sociedad vehículo (SPV)", "Deudora de la obligación"], ["NEAR AI", "Comprador ancla del cómputo"], ["vGPU", "Suministra, instala y mantiene el equipo"]],
    pasos: [
      "Una sociedad vehículo compra GPU y paga meses antes de recibirlas e instalarlas (4 a 8 meses).",
      "Para financiar esa espera emite una deuda tokenizada por debajo de su valor final («bajo la par»). Ejemplo: se compra a 95 y vale 100 al vencer.",
      "La compra y el rescate inicial pasan por un proceso con permisos y verificación de identidad (KYC).",
      "Instaladas las GPU, la deuda se paga con el arriendo del cómputo, que compra NEAR AI.",
      "Después de emitida, se podría negociar en plataformas abiertas, y con suficiente volumen usarse como garantía para acuñar USDf."
    ],
    cifras: [["Estado (18-08-2026)", "En estructuración"], ["Plazo de espera financiado", "4 a 8 meses"]],
    negocio: "Falcon busca traer activos reales que sirvan como garantía de su dólar sintético USDf. También planea deuda soberana e infraestructura energética.",
    porque: "La licencia salvadoreña da un marco legal para emitir activos digitales; Falcon recuerda que Tether Gold se emite bajo el mismo régimen.",
    analisisPorque: "Negociar en Uniswap implica una red compatible con Ethereum. Eso da liquidez, pero mezcla un activo con KYC de entrada con un mercado abierto de salida.",
    ventajas: ["Financia un hueco real: la espera entre pagar y usar las GPU.", "Un comprador ancla del cómputo reduce el riesgo de ingresos."],
    desventajas: ["Aún no se vende (en estructuración).", "Las GPU se deprecian rápido.", "Riesgo de impago de la sociedad vehículo.", "Red y términos no publicados."],
    cuando: "Financiamiento de corto plazo atado a un contrato de uso concreto. No conviene para hardware sin comprador asegurado.",
    noConfirmado: ["Red y estándar.", "Monto y tasa."],
    fuentes: [["Falcon Finance: anuncio oficial (18-08-2026)", "https://falcon.finance/news/falcon-finance-opens-regulated-tokenization-pipeline-in-el-salvador-led-by-gpu-financing"], ["Falcon Finance: envío de emisores", "https://tokenize.falcon.finance/"]]
  },

  "Energy Web": {
    red: "Energy Web X: cadena «parachain» de Polkadot, construida con Substrate",
    estandar: "Certificados como tokens en pruebas de concepto (p. ej. con Elia)",
    modelo: "Herramientas abiertas + nodos de trabajo que calculan fuera de la cadena",
    actores: [["Energy Web", "Organización sin fines de lucro de tecnología energética"], ["Elia, SB Energy, Shell", "Socios del kit 24/7"]],
    pasos: [
      "Se incorporan las organizaciones (generadores y consumidores) con su identidad.",
      "Se recogen datos de generación y consumo por hora.",
      "Se rastrea el origen de cada bloque de energía.",
      "Un algoritmo empareja generación limpia con consumo según preferencias (hora, lugar).",
      "Los «nodos de trabajo» ejecutan ese cálculo, y Energy Web X registra y asegura los resultados; luego se generan reportes."
    ],
    cifras: [["Kit 24/7", "Lanzado con Elia, SB Energy y Shell"], ["Código", "Abierto (GitHub)"]],
    negocio: "Energy Web publica código abierto y ofrece soluciones a empresas de energía sobre Energy Web X.",
    porque: "Separar el cálculo (fuera de la cadena, en nodos de trabajo) del registro (en la cadena) permite procesar muchos datos horarios sin pagar cada cálculo en la blockchain.",
    analisisPorque: "Para certificados por hora, el volumen de datos es enorme. Calcular fuera y anotar solo el resultado es más barato y escalable.",
    ventajas: ["Código abierto y socios grandes del sector eléctrico.", "Diseñado para el nivel de detalle horario."],
    desventajas: ["Red propia y nicho: menos ecosistema que redes generales.", "La coincidencia horaria aún no es obligatoria (GHG Protocol en discusión).", "Granular Energy y Xpansiv hacen lo mismo sin depender de blockchain."],
    cuando: "Empresas, como centros de datos, que deben demostrar energía limpia hora por hora ante clientes o reguladores.",
    noConfirmado: ["Clientes en producción del kit 24/7 (las fuentes son de 2022–2023)."],
    fuentes: [["Enlit: kit de cómputo distribuido de Energy Web", "https://www.enlit.world/library/energy-web-introduces-public-distributed-computing-toolkit"], ["GlobeNewswire: Energy Web X lightpaper", "https://www.globenewswire.com/news-release/2023/04/26/2654677/0/en/Energy-Web-Releases-Energy-Web-X-Lightpaper-and-Technology-Roadmap.html"], ["Energy Web: kit 24/7 (Medium)", "https://medium.com/energy-web-insights/energy-web-shares-open-source-tech-toolkit-for-simplifying-24-7-clean-energy-procurement-41ac2e8225eb"], ["Xpansiv y Granular Energy", "https://www.xpansiv.com/news/xpansiv-and-granular-energy-launch-integrated-clean-energy-matching-solution"]]
  },

  "CSD BR + BTG Pactual": {
    red: "XRP Ledger, en un entorno con permisos",
    estandar: "Multi-Purpose Token (MPT), tipo de token nativo de XRPL",
    modelo: "Registro espejo (fase 1); emisión nativa más adelante",
    actores: [["CSD BR", "Depositario central de valores de Brasil (más de BRL 22 billones registrados)"], ["BTG Pactual", "Emisor de las cuotas de fondos"], ["Ripple", "Infraestructura de custodia y tecnología XRPL"]],
    pasos: [
      "Las cuotas de fondos de BTG Pactual depositadas en CSD BR se tokenizan y se reflejan en XRPL como MPT.",
      "Solo clientes corporativos y bancarios de Brasil, verificados (KYC y prevención de lavado), acceden a ese entorno.",
      "Los participantes autorizados comprueban que la copia coincide con el registro de CSD BR.",
      "CSD BR controla la emisión, autoriza participantes y puede congelar activos o recuperarlos (clawback) por orden regulatoria o judicial.",
      "El registro oficial de inscripción, depósito y liquidación sigue en los sistemas de CSD BR."
    ],
    cifras: [["Fecha", "29-09-2026"], ["Fase 2", "Emisión nativa y negociación entre participantes autorizados"], ["Activos candidatos", "CRI (inmobiliarios) y CRA (agronegocio)"]],
    negocio: "Proyecto de infraestructura del depositario; no se vende al público. No cambia procesos para inversionistas, emisores ni participantes.",
    porque: "Evaluar transparencia, trazabilidad, automatización y eficiencia con transacciones reales. CSD BR llama al espejo «la forma más segura y responsable» de introducir la tecnología en infraestructura crítica.",
    analisisPorque: "Los MPT traen de fábrica lo que exige un regulador: lista de autorizados, bloqueo, recuperación y metadatos del activo, sin programar contratos inteligentes.",
    ventajas: ["No necesita nuevas aprobaciones regulatorias: el registro oficial no cambia.", "Controles regulatorios integrados en el token (autorización, bloqueo, recuperación).", "Camino gradual: primero espejo, después emisión."],
    desventajas: ["En fase 1 no hay transferencias entre inversionistas: no hay nueva liquidez.", "Los MPT aún no se pueden negociar en el exchange descentralizado de XRPL.", "Depende de que la copia se mantenga sincronizada."],
    cuando: "Infraestructura crítica regulada que quiere probar blockchain sin riesgo legal. Es el modelo recomendado para empezar.",
    noConfirmado: ["Valor de los fondos reflejados.", "Si se usa XRP para operar."],
    fuentes: [["Ripple: comunicado CSD BR (29-09-2026)", "https://ripple.com/ripple-press/csdbr-and-ripple-use-the-xrpl-blockchain-to-expand-brazils-financial-market-infrastructure/"], ["XRPL.org: Multi-Purpose Tokens", "https://xrpl.org/docs/concepts/tokens/fungible-tokens/multi-purpose-tokens"], ["CoinDesk: registros de CSD BR en XRPL", "https://www.coindesk.com/tech/2026/09/30/xrp-ledger-starts-carrying-fund-records-from-brazil-operator-overseeing-usd4-trillion"]]
  },

  "Zuvia": {
    red: "Infraestructura de B3 con tecnología blockchain; B3 no publica qué red usa",
    estandar: "No publicado",
    modelo: "Token de un contrato de inversión colectiva (CIC), con reventa en infraestructura de bolsa",
    actores: [["Zuvia", "Plataforma de financiamiento colectivo"], ["B3", "Bolsa de Brasil: provee la tecnología (solución de marca blanca hecha con B3 Digitas)"], ["CVM", "Regulador; autorizó a B3 a ofrecer esta tecnología (02-04-2024)"]],
    pasos: [
      "Una empresa capta dinero en Zuvia; cada aporte es un contrato de inversión colectiva (CIC), permitido por la Resolución CVM 88.",
      "Cada aporte se registra como token en la infraestructura de B3. Ejemplo: 551.000 tokens de Blue Ventures para un edificio residencial en Bauru (SP).",
      "El inversionista compra en la web de Zuvia, desde R$ 25.",
      "Para vender, opera en el entorno de negociación B3/Zuvia. El pago se liquida por Pix y B3 registra la titularidad y trazabilidad.",
      "B3 no es contraparte central: Zuvia gestiona la operación y la relación con empresas e inversionistas."
    ],
    cifras: [["Primera operación con B3", "Agosto de 2025"], ["Tokens ofrecidos", "551.000"], ["Precio por token", "R$ 25"]],
    negocio: "Zuvia cobra como plataforma de financiamiento colectivo; B3 provee la infraestructura a plataformas reguladas.",
    porque: "La Resolución CVM 88 (actualizada en 2022) permite el mercado secundario de estos contratos. El token da el control de titularidad que hace posible revender.",
    analisisPorque: "Usar la bolsa como infraestructura da confianza y pagos por Pix, algo que una blockchain abierta no ofrece por sí sola.",
    ventajas: ["Un inversionista pequeño puede salir antes de que termine el proyecto.", "Pagos por Pix y registro de titularidad de la bolsa.", "Marco regulatorio claro (CVM)."],
    desventajas: ["Zuvia advierte riesgo de pérdida total y baja liquidez.", "Puede no haber comprador cuando quieras vender.", "La red no es pública ni se publica cuál es."],
    cuando: "Financiamiento colectivo donde el problema es que el dinero queda atrapado. Necesita un regulador que permita el mercado secundario.",
    noConfirmado: ["Qué blockchain usa B3.", "Autorización específica de Zuvia ante la CVM (citada por prensa; no la leímos en fuente oficial)."],
    fuentes: [["B3: lanzamiento de la solución para crowdfunding (16-04-2024)", "https://b3.com.br/pt_br/noticias/b3-lanca-plataforma-de-ativos-tokenizados-para-facilitar-captacao-de-recursos-por-empresas-e-startups.htm"], ["B3: primera operación con Zuvia (25-08-2025)", "https://www.b3.com.br/pt_br/noticias/crowdfunding.htm"], ["Zuvia: material didáctico", "https://app.zuvia.com.br/material_didatico_v2.pdf"]]
  },

  "Maharashtra": {
    red: "No definida",
    estandar: "No definido",
    modelo: "Derecho tokenizado sobre ingresos de un activo público (propuesta)",
    actores: [["MITRA", "Institución de políticas del gobierno de Maharashtra; su director ejecutivo, Praveen Pardeshi, presentó la idea"], ["Maharashtra Transco", "Empresa de transmisión que recibe los ingresos de las líneas"]],
    pasos: [
      "El Estado elige líneas de transmisión que ya generan ingresos.",
      "Tokeniza una parte, no todo: «40 %, 50 %», según Pardeshi.",
      "Quien compra el token recibe una parte de esos ingresos.",
      "Lo recaudado financia nuevas líneas y almacenamiento de energía."
    ],
    cifras: [["Porción a tokenizar", "40–50 % de líneas seleccionadas"], ["Estado (sep. 2026)", "Política en elaboración"]],
    negocio: "Financiamiento público alternativo a deuda tradicional. Potencialmente abierto a ciudadanos.",
    porque: "Atraer capital de muchos inversionistas para infraestructura.",
    analisisPorque: "Los ingresos de transmisión son estables y regulados, lo que los hace atractivos para fraccionar.",
    ventajas: ["Financia infraestructura con ingresos ya existentes.", "Podría abrir la inversión a ciudadanos."],
    desventajas: ["Sin ley aprobada: la Ley DELTA (tokens de tierras) está en borrador y no cubre transmisión.", "Sin red, socio ni condiciones definidas.", "El Estado mantiene el control: el inversionista depende de la regulación tarifaria."],
    cuando: "Activos públicos con ingresos estables y un marco legal claro. Sin ese marco, es solo una idea.",
    noConfirmado: ["Red, socio tecnológico, quién podrá invertir y montos."],
    fuentes: [["CoinDesk: Maharashtra explora tokenizar activos (11-09-2026)", "https://www.coindesk.com/markets/2026/09/11/india-s-richest-state-is-exploring-tokenizing-its-own-assets-to-fund-new-infrastructure"]]
  },

  "Agrotoken": {
    red: "Algorand (principal desde 2021), además de Ethereum y Polygon",
    estandar: "Tokens SOYA, CORA y WHEA: 1 token = 1 tonelada de soja, maíz o trigo",
    modelo: "Distribuido, respaldado por grano verificado (Proof of Grain Reserve)",
    actores: [["Agrotoken", "Plataforma de tokenización de granos (Argentina); hoy su dominio lleva a Justoken, mismo CEO"], ["Acopios y exportadores", "Validan que el grano existe y lo bloquean"], ["Santander Argentina", "Préstamos con tokens como garantía (2022)"], ["Visa", "Tarjeta para pagar con grano (piloto)"]],
    pasos: [
      "El productor entrega su grano a un acopio o exportador participante, que valida que existe y bloquea esa cantidad.",
      "Se emiten tokens: 1 por tonelada. El respaldo se certifica con Proof of Grain Reserve.",
      "El productor usa los tokens para pagar insumos y servicios, o con una tarjeta Visa (en un piloto se pagó un café con 0,021 t de maíz).",
      "También puede pedir un préstamo en Santander: los tokens quedan en garantía hasta pagarlo.",
      "Cuando el grano sale del silo, se queman los tokens equivalentes."
    ],
    cifras: [["Tiempo de confirmación en Algorand", "3–4 segundos (vs. ~15 min en Ethereum)"], ["Préstamos Santander", "Lanzados en marzo de 2022"]],
    negocio: "No publicado en las fuentes oficiales leídas.",
    porque: "Empezó en Ethereum, pero las comisiones («gas») eran insostenibles; probó Polygon y migró a Algorand en 2021 por velocidad y apoyo técnico. Mantiene varias redes porque algunos socios grandes solo conocen Ethereum.",
    analisisPorque: "Un token que se usa para pagos pequeños necesita comisiones bajas y confirmación rápida. Por eso dejaron Ethereum.",
    ventajas: ["El productor obtiene liquidez sin vender la cosecha a mal precio.", "Garantía verificable para bancos.", "Comisiones bajas y confirmación en segundos."],
    desventajas: ["Todo depende de que el acopio valide bien el grano.", "Mantener varias redes es más complejo.", "El canje físico de granos es difícil.", "Fuentes oficiales con detalles recientes son escasas."],
    cuando: "Productores con grano almacenado y sin crédito, con acopios confiables. La elección de red debe priorizar comisiones bajas.",
    noConfirmado: ["Estado actual de los préstamos y de la tarjeta.", "Quién valida exactamente: acopios o exportadores (las fuentes difieren)."],
    fuentes: [["Algorand Foundation: historia de Agrotoken", "https://info.algorand.foundation/developerstories/agrotoken"], ["Santander: préstamos con criptoactivos (mar. 2022)", "https://www.santander.com/en/press-room/press-releases/2022/03/santander-and-agrotoken-join-forces-to-offer-loans-secured-by-cryptoassets"], ["Ledger Insights: Santander y Agrotoken", "https://ledgerinsights.com/?p=22191"], ["Justoken (dominio actual de Agrotoken)", "https://www.justoken.com/"]]
  },

  "Oro en bóveda": {
    red: "Ethereum (estándar ERC-20); Paxos menciona transferencias entre redes",
    estandar: "PAX Gold (PAXG), ejemplo principal del sector",
    modelo: "Distribuido, libremente transferible, con rescate",
    actores: [["Paxos Trust Company", "Emisor y custodio, bajo supervisión federal de EE. UU. (OCC)"], ["KPMG", "Atestaciones mensuales desde febrero de 2025"]],
    pasos: [
      "Paxos guarda barras de oro London Good Delivery en bóvedas, asignadas a los titulares.",
      "Emite 1 PAXG por cada onza troy fina, divisible hasta 18 decimales.",
      "El token se transfiere y negocia como cualquier token de Ethereum.",
      "Con la dirección de tu billetera puedes ver el número de serie, peso y bóveda de tu oro.",
      "Puedes canjearlo por dinero, o por oro físico desde 430 PAXG más comisiones, entregado en bóvedas del Reino Unido."
    ],
    cifras: [["En circulación", "≈ USD 2.000 M"], ["Respaldo", "1 PAXG = 1 onza troy"], ["Almacenamiento", "Sin comisión"], ["Canje físico", "Mínimo 430 PAXG + comisiones"]],
    negocio: "Paxos cobra comisiones de creación y rescate; no cobra por almacenamiento.",
    porque: "ERC-20 en Ethereum da compatibilidad con billeteras, exchanges y aplicaciones existentes: el token llega a donde ya están los inversionistas.",
    analisisPorque: "Aquí sí tiene sentido una red abierta: el objetivo es que el oro circule y se negocie libremente.",
    ventajas: ["Fracciones pequeñas de oro real.", "Transferible a cualquier hora.", "Atestaciones mensuales y consulta del número de serie."],
    desventajas: ["Dependes del custodio (Paxos).", "El canje físico exige montos grandes.", "Riesgo de lavado de dinero en oro: exige controles fuertes."],
    cuando: "Activos con custodia y auditoría ya maduras, que se quieren hacer circular abiertamente.",
    noConfirmado: ["Lista actual de redes además de Ethereum (las fuentes no oficiales difieren)."],
    fuentes: [["Paxos: PAX Gold", "https://paxos.com/paxg"], ["Paxos: transparencia PAXG", "https://paxos.com/transparency/paxg"], ["Paxos: whitepaper PAXG", "https://www.paxos.com/paxg-whitepaper.pdf"], ["Paxos: ayuda sobre canje", "https://help.paxos.com/hc/en-us/sections/360008612071-pax-gold-paxg"]]
  },

  "Recibos de almacén": {
    red: "«Shipping & Trade Blockchain» de Shanghái (infraestructura pública local) para la plataforma de comercio",
    estandar: "Recibo de almacén digital",
    modelo: "Registro independiente de recibos + financiamiento con prenda",
    actores: [["Shanghai Commodity Warehouse Receipt Registration Co. (NCWR)", "Registro independiente de recibos, creado en 2022"], ["CMST, SIPG Logistics y otros", "Almacenes asociados"], ["China Zheshang Bank, Bank of Communications", "Bancos que financian con los recibos"], ["DIAST", "Alianza que desarrolló la plataforma blockchain de comercio"]],
    pasos: [
      "El metal entra a un almacén asociado y se emite un recibo digital.",
      "El recibo se inscribe en un registro independiente (NCWR), que confirma quién es dueño de la mercadería.",
      "La empresa ofrece ese recibo como garantía a un banco.",
      "El banco registra la prenda, lo que dificulta usar el mismo lote en dos préstamos.",
      "La plataforma blockchain de comercio conecta almacenes, puertos, el registro nacional y el mercado de metales."
    ],
    cifras: [["Peso registrado", "> 277.000 t"], ["Prendas en piloto", "993 t, > 100 M de yuanes"], ["Metales", "Cobre, aluminio, plomo, zinc, estaño, níquel, plata"]],
    negocio: "Servicio de registro para comerciantes y bancos. Planean registrar también transferencias con la Shanghai Clearing House.",
    porque: "El gran problema del comercio de materias primas es probar que la mercadería existe y que no está prendada dos veces.",
    analisisPorque: "El valor está en el registro independiente y en la conexión con almacenes. La blockchain ayuda a compartir datos entre muchos actores, pero no reemplaza las auditorías físicas.",
    ventajas: ["Confirma la titularidad de la mercadería.", "Reduce el riesgo de doble prenda.", "Abre crédito garantizado con inventario."],
    desventajas: ["La página oficial del registro no menciona blockchain: la tecnología exacta no está clara.", "Se pueden cargar documentos falsos: hacen falta auditorías sorpresa.", "Sistema local, ligado a instituciones estatales."],
    cuando: "Minería y comercio de metales donde los bancos desconfían de las garantías. Muy relevante para Bolivia (estaño, zinc, plata).",
    noConfirmado: ["Qué cadena usa exactamente el registro NCWR para las prendas."],
    fuentes: [["Gobierno de Shanghái: recibos de almacén (08-05-2026)", "https://english.shanghai.gov.cn/en-FinancialReformandInnovation/20260508/50afe7d30da64ae59f17b66276f1fafa.html"], ["Yicai: plataforma blockchain de comercio de Shanghái", "https://www.yicaiglobal.com/news/shanghai-launches-bulk-commodity-trading-service-platform-to-support-yangtze-river-delta-area"], ["Ledger Insights: QME y Ant, recibos en blockchain (2020)", "https://www.ledgerinsights.com/blockchain-commodities-metals-qme-ant-financial-warehouse-receipt/"]]
  }
};

// Comparación de redes que aparecen en los casos. Solo datos con fuente; la columna "cuándo" es análisis nuestro.
window.NETWORKS = [
  { name: "XRP Ledger", casos: ["Enertoken", "RZK Energia FIP", "CSD BR + BTG Pactual", "Enerdex"],
    ofrece: "Tokens nativos (MPT) con autorización, bloqueo, recuperación y metadatos sin contratos inteligentes; liquidación en 3–5 s por fracciones de centavo.",
    vigilar: "Menos flexible para lógica a medida; los MPT aún no se negocian en su exchange descentralizado.",
    cuando: "Registros regulados, espejos y tokens de energía con muchas operaciones pequeñas.",
    src: "https://xrpl.org/docs/concepts/tokens/fungible-tokens/multi-purpose-tokens" },
  { name: "Ethereum", casos: ["Oro en bóveda", "Agrotoken"],
    ofrece: "El mayor ecosistema de billeteras, exchanges y aplicaciones; estándar ERC-20.",
    vigilar: "Comisiones variables y a veces altas; Agrotoken las llamó «insostenibles» para su uso.",
    cuando: "Activos que deben circular y negociarse abiertamente, como el oro tokenizado.",
    src: "https://info.algorand.foundation/developerstories/agrotoken" },
  { name: "Algorand", casos: ["Agrotoken"],
    ofrece: "Confirmación en 3–4 segundos según Agrotoken, frente a ~15 minutos de espera en Ethereum.",
    vigilar: "Ecosistema más pequeño: Agrotoken mantiene Ethereum porque algunos socios solo lo conocen.",
    cuando: "Pagos frecuentes y pequeños con tokens respaldados.",
    src: "https://info.algorand.foundation/developerstories/agrotoken" },
  { name: "Polygon", casos: ["Agrotoken"],
    ofrece: "Red compatible con Ethereum, más barata; Agrotoken la probó como paso intermedio.",
    vigilar: "Depende de la seguridad y adopción de su propio ecosistema.",
    cuando: "Quien necesita compatibilidad con Ethereum a menor costo.",
    src: "https://info.algorand.foundation/developerstories/agrotoken" },
  { name: "Energy Web X (Polkadot)", casos: ["Energy Web"],
    ofrece: "Cadena especializada en energía; el cálculo se hace en nodos de trabajo fuera de la cadena.",
    vigilar: "Ecosistema de nicho.",
    cuando: "Certificados de energía por hora con mucho volumen de datos.",
    src: "https://www.globenewswire.com/news-release/2023/04/26/2654677/0/en/Energy-Web-Releases-Energy-Web-X-Lightpaper-and-Technology-Roadmap.html" },
  { name: "Infraestructura de bolsa o estatal", casos: ["Zuvia", "Recibos de almacén"],
    ofrece: "Integración con pagos locales (Pix), regulador y registros oficiales.",
    vigilar: "Red no publicada; menos verificable desde fuera.",
    cuando: "Mercados regulados que necesitan confianza institucional más que apertura.",
    src: "https://b3.com.br/pt_br/noticias/b3-lanca-plataforma-de-ativos-tokenizados-para-facilitar-captacao-de-recursos-por-empresas-e-startups.htm" }
];

// Estrategias que usan los casos. "cuando" es análisis nuestro.
window.STRATEGIES = [
  { name: "Registro espejo", casos: ["CSD BR + BTG Pactual", "RZK Energia FIP"], que: "Copia en blockchain de un registro oficial que sigue existiendo aparte.", pro: "Sin riesgo legal ni nuevas aprobaciones.", contra: "No crea liquidez ni cambia procesos.", cuando: "Para empezar en sectores regulados." },
  { name: "Token con lista blanca", casos: ["Enertoken", "Falcon Finance"], que: "Token real, pero solo cuentas autorizadas lo reciben o emiten.", pro: "Control y cumplimiento regulatorio.", contra: "Mercado cerrado.", cuando: "Contratos entre empresas conocidas." },
  { name: "Token abierto con respaldo", casos: ["Oro en bóveda", "Agrotoken"], que: "Token transferible respaldado por un activo custodiado.", pro: "Circula y se negocia.", contra: "Depende del custodio y de auditorías.", cuando: "Activos con custodia madura." },
  { name: "Plataforma regulada de terceros", casos: ["GetSolar", "Zuvia"], que: "Emitir a través de una plataforma o bolsa con licencia.", pro: "Cumplimiento resuelto.", contra: "Dependencia y costos de la plataforma.", cuando: "Emisores pequeños sin licencia propia." },
  { name: "Blockchain como bitácora compartida", casos: ["Enerdex", "Recibos de almacén", "Energy Web"], que: "La cadena registra acuerdos o certificados; no necesariamente hay un activo negociable.", pro: "Evita conciliaciones entre muchas partes.", contra: "No verifica el dato físico.", cuando: "Muchas partes que hoy cuadran registros a mano." },
  { name: "Sin blockchain", casos: ["CoreWeave"], que: "Financiamiento tradicional garantizado por activos.", pro: "Probado y con grado de inversión.", contra: "Solo para grandes instituciones.", cuando: "Cuando no hay muchas partes que coordinar." }
];
