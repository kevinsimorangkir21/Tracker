import "./globals.css";
import { Plus_Jakarta_Sans } from "next/font/google";
import ClientLayoutWrapper from "@/components/ClientLayoutWrapper";
import PageTransition from "@/components/PageTransition";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata = {
  title: {
    default: "CASN Tracker 2026",
    template: "%s | CASN Tracker 2026",
  },

  description:
    "Platform pencarian dan pemantauan formasi CASN 2026 berdasarkan instansi, jabatan, kualifikasi pendidikan, lokasi penempatan, dan jumlah kebutuhan.",

  applicationName: "CASN Tracker 2026",

  keywords: [
    "CASN 2026",
    "CPNS 2026",
    "PPPK 2026",
    "SSCASN",
    "Formasi CASN",
    "CASN Tracker",
    "Seleksi ASN",
  ],

  icons: {
    icon: "/icon/favicon.ico",
    shortcut: "/icon/favicon.ico",
    apple: "/icon/favicon.ico",
  },

  openGraph: {
    title: "CASN Tracker 2026",
    description:
      "Temukan dan pantau formasi CASN 2026 dengan mudah.",
    siteName: "CASN Tracker 2026",
    locale: "id_ID",
    type: "website",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#D4AF37",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={jakarta.variable}
      suppressHydrationWarning
    >
      <body
        className="
          font-sans
          antialiased
          bg-[var(--color-background)]
          text-[var(--color-foreground)]
          overflow-x-hidden
        "
      >
        <ClientLayoutWrapper>
          <main className="relative flex min-h-screen flex-col">
            <PageTransition>
              {children}
            </PageTransition>
          </main>
        </ClientLayoutWrapper>
      </body>
    </html>
  );
}