import { Poppins, Lekton } from "next/font/google";
import "./globals.css";
import { withBasePath } from "./data/basePath";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  variable: "--font-poppins",
  display: "swap",
});

const lekton = Lekton({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-lekton",
  display: "swap",
});

export const metadata = {
  title: "Asifuzzaman Rahat / Portfolio",
  description:
    "Portfolio of Asifuzzaman Rahat.",
  icons: {
    icon: withBasePath("/assets/favicon.png"),
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${poppins.variable} ${lekton.variable}`}>
      <body>{children}</body>
    </html>
  );
}
