import type { Metadata } from "next";
import { Familjen_Grotesk } from "next/font/google";
import "./globals.css";

const familjen = Familjen_Grotesk({
  variable: "--font-familjen",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Artem Kosherenkov, Middle QA Engineer",
  description:
    "Web, mobile and API testing, manual and automated. I build AI agents that speed up testing.",
  // Safari on iPhone would turn the email address into a link, and here it is plain text.
  formatDetection: { email: false },
};

// Runs before the first paint, so a visitor who chose the light theme never sees a dark flash.
const applySavedTheme = `try{const t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      data-scroll-behavior="smooth"
      className={familjen.variable}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: applySavedTheme }} />
      </head>
      <body className="body">{children}</body>
    </html>
  );
}
