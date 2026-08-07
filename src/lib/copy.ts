export type Language = "es" | "en";

type FeatureCopy = {
  eyebrow: string;
  title: string;
  description: string;
  status?: string;
};

type PrincipleCopy = {
  title: string;
  description: string;
};

export type LocaleCopy = {
  navFeatures: string;
  navSecurity: string;
  navSource: string;
  navTagline: string;
  badgeText: string;
  heroEyebrow: string;
  heroTitle: string;
  heroDescription: string;
  ctaOpenWallet: string;
  ctaSource: string;
  securityKicker: string;
  security: string;
  sectionEyebrow: string;
  sectionTitle: string;
  sectionIntro: string;
  features: FeatureCopy[];
  principlesEyebrow: string;
  principlesTitle: string;
  principles: PrincipleCopy[];
  connectEyebrow: string;
  connectTitle: string;
  connectDescription: string;
  connectItems: string[];
  experimentalLabel: string;
  experimentalTitle: string;
  experimentalDescription: string;
  finalEyebrow: string;
  finalTitle: string;
  finalDescription: string;
  footerNetwork: string;
  footerProduct: string;
  footerCommunity: string;
  footerSource: string;
  footerWallet: string;
  footerDocs: string;
};

export const copy: Record<Language, LocaleCopy> = {
  es: {
    navFeatures: "Funciones",
    navSecurity: "Seguridad",
    navSource: "Código",
    navTagline: "Tus llaves. Tu dinero. Tu Tonalli.",
    badgeText: "Wallet soberana · open source · no custodial",
    heroEyebrow: "Soberanía ancestral convertida en infraestructura digital",
    heroTitle: "Verifica. Autocustodia. Libérate.",
    heroDescription:
      "Controla eCash, eToken Xolos RMZ, identidad y patrimonio digital sin entregar tus llaves a un custodio. Tonalli Wallet une autocustodia, verificación on-chain y herramientas abiertas para coordinarte con el ecosistema eCash.",
    ctaOpenWallet: "Abrir Tonalli Wallet",
    ctaSource: "Ver código fuente",
    securityKicker: "Autocustodia por diseño",
    security:
      "Tus llaves permanecen en tu dispositivo. Tonalli no custodia tus fondos y cada operación sensible requiere tu autorización.",
    sectionEyebrow: "Capacidades actuales",
    sectionTitle: "Una wallet para dinero, identidad y coordinación on-chain.",
    sectionIntro:
      "Las funciones destacadas corresponden a capacidades reales del producto. Cuando una función es experimental o depende de infraestructura externa, lo indicamos expresamente.",
    features: [
      {
        eyebrow: "DINERO",
        title: "eCash (XEC)",
        description:
          "Consulta saldo, recibe y envía XEC, revisa comisiones y registra memos on-chain mediante OP_RETURN.",
      },
      {
        eyebrow: "ACTIVOS",
        title: "eToken Xolos RMZ",
        description:
          "Consulta y envía Xolos RMZ desde la misma experiencia de autocustodia. RMZ ya forma parte de Tonalli Wallet.",
      },
      {
        eyebrow: "PATRIMONIO",
        title: "NFTs de linaje",
        description:
          "Visualiza NFTs de linaje y coleccionables cuando la configuración NFT del entorno está disponible, con procedencia e identificadores verificables.",
      },
      {
        eyebrow: "IDENTIDAD",
        title: "Aliases .xec",
        description:
          "Registra y utiliza aliases .xec mediante los flujos soportados por la aplicación para una identidad eCash más legible.",
      },
      {
        eyebrow: "CONEXIÓN",
        title: "WalletConnect v2",
        description:
          "Conecta Tonalli con dApps eCash compatibles y revisa las solicitudes antes de aprobar firmas o transacciones.",
      },
      {
        eyebrow: "AUTORIZACIÓN",
        title: "Tonalli Connect",
        description:
          "Permite que aplicaciones externas soliciten firmas de mensajes sin exponer tus llaves privadas.",
      },
      {
        eyebrow: "INTERCAMBIO",
        title: "DEX / Agora",
        description:
          "Accede a los flujos de intercambio disponibles. Su operación puede depender de infraestructura externa, liquidez y Offer IDs válidos.",
      },
      {
        eyebrow: "COORDINACIÓN",
        title: "x402",
        description:
          "Soporte para los flujos x402 habilitados por configuración dentro del ecosistema Tonalli.",
      },
    ],
    principlesEyebrow: "Modelo de producto",
    principlesTitle: "Guardar sin custodiar. Acompañar sin controlar. Verificar sin confianza ciega.",
    principles: [
      {
        title: "No custodial",
        description:
          "La wallet no toma posesión de tus fondos. La responsabilidad sobre las llaves permanece contigo.",
      },
      {
        title: "Abierta y auditable",
        description:
          "El código fuente es público y las operaciones relevantes pueden verificarse on-chain.",
      },
      {
        title: "Autorización explícita",
        description:
          "Las solicitudes externas de firma pasan por una revisión del usuario antes de ejecutarse.",
      },
    ],
    connectEyebrow: "Conexión soberana",
    connectTitle: "Tonalli también puede ser tu llave para otras aplicaciones.",
    connectDescription:
      "WalletConnect v2 y Tonalli Connect permiten interactuar con servicios compatibles manteniendo las llaves privadas fuera de esas aplicaciones.",
    connectItems: [
      "Firmas de mensajes para autenticación verificable.",
      "Solicitudes de transacción revisadas antes de aprobar.",
      "Compatibilidad con dApps eCash que implementan los métodos soportados.",
    ],
    experimentalLabel: "EXPERIMENTAL",
    experimentalTitle: "Multifirma eCash P2SH",
    experimentalDescription:
      "Tonalli incluye capacidades experimentales de multifirma P2SH. Se presentan como experimentales: no sustituyen una política operacional, respaldo de llaves ni revisión independiente para fondos de alto valor.",
    finalEyebrow: "Tonalli Wallet · xolosArmy Network",
    finalTitle: "El Xolo guarda el umbral. Tú conservas el control.",
    finalDescription:
      "Una puerta de autocustodia para eCash, activos, identidad y coordinación digital construida con tecnología abierta y verificable.",
    footerNetwork: "Ancient Guardians. Sovereign Infrastructure.",
    footerProduct: "Producto",
    footerCommunity: "Comunidad",
    footerSource: "Código fuente",
    footerWallet: "Abrir wallet",
    footerDocs: "Documentación",
  },
  en: {
    navFeatures: "Features",
    navSecurity: "Security",
    navSource: "Source",
    navTagline: "Your keys. Your money. Your Tonalli.",
    badgeText: "Sovereign wallet · open source · non-custodial",
    heroEyebrow: "Ancestral sovereignty turned into digital infrastructure",
    heroTitle: "Verify. Self-custody. Be free.",
    heroDescription:
      "Control eCash, eToken Xolos RMZ, identity and digital property without handing your keys to a custodian. Tonalli Wallet combines self-custody, on-chain verification and open coordination tools for the eCash ecosystem.",
    ctaOpenWallet: "Open Tonalli Wallet",
    ctaSource: "View source code",
    securityKicker: "Self-custody by design",
    security:
      "Your keys remain on your device. Tonalli does not custody your funds, and every sensitive operation requires your authorization.",
    sectionEyebrow: "Current capabilities",
    sectionTitle: "One wallet for money, identity and on-chain coordination.",
    sectionIntro:
      "Every highlighted feature maps to an actual product capability. Experimental features and features that depend on external infrastructure are labeled accordingly.",
    features: [
      {
        eyebrow: "MONEY",
        title: "eCash (XEC)",
        description:
          "Check balances, receive and send XEC, review fees and record on-chain memos through OP_RETURN.",
      },
      {
        eyebrow: "ASSETS",
        title: "eToken Xolos RMZ",
        description:
          "View and send Xolos RMZ from the same self-custodial experience. RMZ is already integrated into Tonalli Wallet.",
      },
      {
        eyebrow: "PROPERTY",
        title: "Lineage NFTs",
        description:
          "View lineage NFTs and collectibles when NFT environment configuration is available, with verifiable provenance and identifiers.",
      },
      {
        eyebrow: "IDENTITY",
        title: ".xec aliases",
        description:
          "Register and use .xec aliases through supported app flows for a more readable eCash identity.",
      },
      {
        eyebrow: "CONNECTION",
        title: "WalletConnect v2",
        description:
          "Connect Tonalli to compatible eCash dApps and review requests before approving signatures or transactions.",
      },
      {
        eyebrow: "AUTHORIZATION",
        title: "Tonalli Connect",
        description:
          "Allow external applications to request message signatures without exposing your private keys.",
      },
      {
        eyebrow: "EXCHANGE",
        title: "DEX / Agora",
        description:
          "Use the available exchange flows. Operation may depend on external infrastructure, liquidity and valid Offer IDs.",
      },
      {
        eyebrow: "COORDINATION",
        title: "x402",
        description:
          "Support for x402 flows enabled by configuration within the Tonalli ecosystem.",
      },
    ],
    principlesEyebrow: "Product model",
    principlesTitle: "Guard without custody. Accompany without control. Verify without blind trust.",
    principles: [
      {
        title: "Non-custodial",
        description:
          "The wallet never takes possession of your funds. Responsibility for your keys stays with you.",
      },
      {
        title: "Open and auditable",
        description:
          "The source code is public and relevant operations can be verified on-chain.",
      },
      {
        title: "Explicit authorization",
        description:
          "External signing requests go through user review before execution.",
      },
    ],
    connectEyebrow: "Sovereign connection",
    connectTitle: "Tonalli can also be your key to other applications.",
    connectDescription:
      "WalletConnect v2 and Tonalli Connect let you interact with compatible services while keeping private keys outside those applications.",
    connectItems: [
      "Message signatures for verifiable authentication.",
      "Transaction requests reviewed before approval.",
      "Compatibility with eCash dApps implementing supported methods.",
    ],
    experimentalLabel: "EXPERIMENTAL",
    experimentalTitle: "eCash P2SH multisig",
    experimentalDescription:
      "Tonalli includes experimental P2SH multisig capabilities. They are presented as experimental and do not replace operational policy, key backups or independent review for high-value funds.",
    finalEyebrow: "Tonalli Wallet · xolosArmy Network",
    finalTitle: "The Xolo guards the threshold. You keep control.",
    finalDescription:
      "A self-custody gateway for eCash, assets, identity and digital coordination built with open, verifiable technology.",
    footerNetwork: "Ancient Guardians. Sovereign Infrastructure.",
    footerProduct: "Product",
    footerCommunity: "Community",
    footerSource: "Source code",
    footerWallet: "Open wallet",
    footerDocs: "Documentation",
  },
};
