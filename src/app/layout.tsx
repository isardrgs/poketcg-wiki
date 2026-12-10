import type { Metadata } from "next";
import { IBM_Plex_Mono, Press_Start_2P } from "next/font/google";
import "./globals.css";

const pressStart = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-pixel",
});

const ibmPlexMono = IBM_Plex_Mono({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-retro-body",
});

export const metadata: Metadata = {
  title: "PokéTCG Wiki — PokéOS 1996",
  description:
    "Explore cartas de Pokémon TCG, edições clássicas e recentes e teste seus conhecimentos no PokéQuiz em um PC retrô.",
  icons: {
    icon: "images/pokebola.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${pressStart.variable} ${ibmPlexMono.variable} h-dvh overflow-hidden`}
    >
      <body className="retro-desk-bg antialiased h-dvh w-screen overflow-hidden">
        {children}
      </body>
    </html>
  );
}
