import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {title:"Young Engineers Prishtina | STEM, Robotikë & Coding",description:"Zbuloni programet e inxhinierisë, robotikës dhe kodimit për fëmijë në Prishtinë. Dërgoni kërkesën për regjistrim."};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="sq"><body>{children}</body></html>;}
