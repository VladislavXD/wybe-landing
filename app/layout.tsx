import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/geist-mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wybe — музыка, электронное меню и отзывы по одному QR или NFC",
  description:
    "Гость сканирует QR или прикладывает телефон к стойке и заказывает трек у DJ, выбирает блюда в электронном меню или оставляет отзыв с чаевыми. Меню заполняется из кабинета заведения.",
  keywords: [
    "Wybe",
    "QR заказ музыки",
    "электронное меню QR",
    "NFC меню ресторан",
    "отзывы и чаевые",
    "диджей клуб",
    "заказ музыки в ресторане",
    "монетизация диджея",
    "чаевые диджею",
    "Ташкент",
  ],
  openGraph: {
    title: "Wybe — музыка, еда и отзывы с одного стола",
    description:
      "Один QR или NFC на столе: заказ треков у DJ, меню с кухней и отзывы гостей.",
    type: "website",
    locale: "ru_RU",
  },
};

export const viewport: Viewport = {
  themeColor: "#0d0c10",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ru"
      className="dark h-full antialiased"
    >
      <body className="min-h-full flex flex-col bg-wy-bg text-wy-cream font-sans">
        {children}
      </body>
    </html>
  );
}
