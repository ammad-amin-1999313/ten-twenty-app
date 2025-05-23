import { Work_Sans } from "next/font/google";

export const displayFont = Work_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});
