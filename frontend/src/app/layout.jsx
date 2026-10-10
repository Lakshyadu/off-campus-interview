import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import MotionEffects from "./components/MotionEffects";

const inter = Inter({ subsets: ["latin"] });
const themeScript = `
  try {
    const savedTheme = localStorage.getItem('talento-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.classList.toggle('dark', savedTheme ? savedTheme === 'dark' : prefersDark);
  } catch (error) {
    document.documentElement.classList.toggle('dark', window.matchMedia('(prefers-color-scheme: dark)').matches);
  }
`;

export const metadata = {
  title: "Talento | Find your next opportunity",
  description: "Discover opportunities and connect with companies on Talento.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={inter.className}>
        <MotionEffects />
        <Toaster position="top-right" />
        {children}
      </body>
    </html>
  );
}
