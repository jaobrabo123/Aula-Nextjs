import Header from "@/components/header";
import "./globals.css";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Home - Aula Nextjs',
  description: 'Aprendendo Nextjs',
  openGraph: {
    title: 'Aprendendo NEXTJS!!',
    description: 'Aprendendo Nextjs',
    images: [
      'https://sujeitoprogramador.com/steve.png'
    ]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true
    }
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ept-brn">
      <body
        className={`antialiased`}
      >
        <Header/>
        {children}
      </body>
    </html>
  );
}
