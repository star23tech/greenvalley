import type { Metadata } from "next";
import "./globals.css";
import { assetPath } from "./site-config";

export const metadata: Metadata = {
  title: { default: "Green Valley Tree Service | Salem, VA Tree Care", template: "%s | Green Valley Tree Service" },
  description: "Professional tree removal, pruning, stump grinding, and emergency tree service in Salem, Roanoke, and nearby Virginia communities.",
  icons: { icon: assetPath("/favicon.svg") },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
