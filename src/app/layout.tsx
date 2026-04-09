import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.scss";
import LayoutSite from "@/components/layout/LayoutSite";
import AosProvider from "@/app/provider/AOSprovider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "cyrillic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  // metadataBase: new URL("https://tokmokbarber.com"),
  title: {
    default: "Tokmok Barber — барбершоп в Токмоке, мужские стрижки и обучение стрижке",
    template: "%s | Tokmok Barber",
  },
  description:
    "Tokmok Barber — современный барбершоп в Токмоке. Мужские стрижки, борода, стиль, запись через WhatsApp и обучение стрижке в Токмоке.",
  keywords: [
    "барбершоп токмок",
    "barbershop tokmok",
    "tokmok barber",
    "барбер токмок",
    "мужские стрижки токмок",
    "стрижка токмок",
    "борода токмок",
    "обучение стрижке токмок",
    "курсы барбера токмок",
    "sem barber",
    "сем барбер",
    "запись барбершоп токмок",
  ],
  authors: [{ name: "Tokmok Barber" }],
  creator: "Tokmok Barber",
  publisher: "Tokmok Barber",
  category: "barbershop",
  applicationName: "Tokmok Barber",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Tokmok Barber — барбершоп в Токмоке",
    description:
      "Мужские стрижки, оформление бороды, стиль и обучение стрижке в Токмоке. Быстрая запись через WhatsApp.",
    // url: "https://tokmokbarber.com",
    siteName: "Tokmok Barber",
    locale: "ru_RU",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tokmok Barber — барбершоп в Токмоке",
    description:
      "Мужские стрижки, борода, стиль и обучение стрижке в Токмоке.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <LayoutSite>
          <AosProvider />
          {children}
        </LayoutSite>
      </body>
    </html>
  );
}