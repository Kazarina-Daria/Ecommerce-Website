import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils";
import { Bodoni_Moda, Plus_Jakarta_Sans} from "next/font/google";
import type {Metadata} from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});


export const metadata : Metadata = {
  title :{ 
    template : "%s - Shopcart online store",
    default : "Shopcart online store",
  },
   description : "Shopcart online store, Your one stop shop gor  all your needs",
}
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", bodoni.variable, jakarta.variable)}
    >
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}
