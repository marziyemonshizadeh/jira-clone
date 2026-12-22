import type { ReactNode } from "react";

import { Navbar } from "@/components/layout/Navbar/Navbar";
import { Footer } from "@/components/layout/Footer/Footer";
import { Container } from "@/components/ui/container";

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div
      className="bg-background text-foreground flex min-h-screen flex-col"
      dir="rtl"
    >
      <Navbar />
      <main className="flex-1 my-4">
        <Container>{children}</Container>
      </main>
      <Footer />
    </div>
  );
}
