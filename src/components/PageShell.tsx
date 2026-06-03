import { Header } from "./Header";
import { Footer } from "./Footer";
import type { ReactNode } from "react";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export function PageHero({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <section className="bg-gradient-brand">
      <div className="mx-auto max-w-7xl px-6 py-20 text-center sm:py-24">
        <h1 className="animate-fade-up text-4xl font-bold text-primary-foreground sm:text-5xl">{title}</h1>
        <p className="mx-auto mt-4 max-w-2xl text-base text-primary-foreground/85 sm:text-lg">{subtitle}</p>
      </div>
    </section>
  );
}
