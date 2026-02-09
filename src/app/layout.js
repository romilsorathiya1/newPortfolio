import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap'
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: '--font-outfit',
  display: 'swap'
});

export const metadata = {
  title: "Romil Sorathiya | Full Stack Developer | MERN Stack Developer | Next.js Developer Portfolio",
  description: "Romil Sorathiya - Full Stack Developer and iMSc IT Student at Shreyarth University, Ahmedabad. Expert in MERN Stack, Next.js, React.js, Node.js, MongoDB. Frontend & Backend Developer specializing in modern web applications. Software Developer with hands-on experience building scalable solutions.",
  keywords: "romil sorathiya, sorathiya romil, romil, sorathiya, shreyarth university, imsc it student, bsc it student, software developer, web developer, full stack developer, mern stack developer, next.js developer, frontend developer, backend developer, react developer, node.js developer, mongodb developer, javascript developer, portfolio, ahmedabad developer, india developer",
  authors: [{ name: "Romil Sorathiya" }],
  creator: "Romil Sorathiya",
  publisher: "Romil Sorathiya",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    title: "Romil Sorathiya | Full Stack Developer | Next.js & MERN Stack Expert",
    description: "Full Stack Developer specializing in MERN Stack and Next.js. iMSc IT Student at Shreyarth University, Ahmedabad. Building modern, scalable web applications.",
    type: "website",
    locale: "en_US",
    siteName: "Romil Sorathiya Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Romil Sorathiya | Full Stack Developer",
    description: "Full Stack Developer specializing in MERN Stack and Next.js. Building modern web applications.",
  },
  verification: {
    google: "", // Add Google Search Console verification code here later
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
