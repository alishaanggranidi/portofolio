import type { ReactNode } from "react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="backdrop" aria-hidden="true" />
      <Header />
      <main className="flex-1 px-5 md:px-12 lg:px-20">{children}</main>
      <Footer />
    </div>
  );
}
