import "../globals.css";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import type { Metadata } from "next";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});
const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tonalli.cash"),
  title: {
    default: "Tonalli Wallet · Verifica. Autocustodia. Libérate.",
    template: "%s · Tonalli Wallet",
  },
  description:
    "Tonalli Wallet es una wallet soberana, open source y no custodial para eCash (XEC), eToken Xolos RMZ, NFTs, aliases .xec y coordinación on-chain.",
  applicationName: "Tonalli Wallet",
  keywords: [
    "Tonalli Wallet",
    "eCash",
    "XEC",
    "Xolos RMZ",
    "self-custody",
    "autocustodia",
    "WalletConnect",
    "multisig",
  ],
  openGraph: {
    title: "Tonalli Wallet · Verifica. Autocustodia. Libérate.",
    description:
      "Autocustodia para eCash, eToken Xolos RMZ, identidad y patrimonio digital.",
    url: "https://tonalli.cash",
    siteName: "Tonalli Wallet",
    locale: "es_MX",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Tonalli Wallet · Verifica. Autocustodia. Libérate.",
    description:
      "Autocustodia para eCash, eToken Xolos RMZ, identidad y patrimonio digital.",
  },
  alternates: {
    canonical: "https://tonalli.cash",
    languages: {
      es: "https://tonalli.cash/es",
      en: "https://tonalli.cash/en",
    },
  },
};

export async function generateStaticParams() {
  return [{ lang: "es" }, { lang: "en" }];
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  return (
    <html
      lang={lang}
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetBrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
