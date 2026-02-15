import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alkaline Water - Hidup Sehat Dimulai dari Air yang Anda Minum",
  description: "Air alkali kaya antioksidan yang membantu menjaga kesehatan, mencegah penyakit, dan meningkatkan energi setiap hari. Dapatkan mesin Alkaline Water sekarang.",
  keywords: ["alkaline water", "air alkali", "kesehatan", "antioksidan", "detoksifikasi", "hidrasi"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
