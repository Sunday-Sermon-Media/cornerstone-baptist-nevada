import { Footer } from "@/components/footer";
import { Gatherings } from "@/components/gatherings";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Sermons } from "@/components/sermons";
import { Visit } from "@/components/visit";
import { Welcome } from "@/components/welcome";
import { SERMONS } from "@/lib/sermons";

export function HomePage() {
  return (
    <div className="min-h-svh bg-paper">
      <a
        href="#welcome"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-cream focus:px-4 focus:py-2 focus:text-navy"
      >
        Skip to content
      </a>
      <Header />
      <main>
        <Hero />
        <Welcome />
        <Gatherings />
        <Sermons sermons={SERMONS} />
        <Visit />
      </main>
      <Footer />
    </div>
  );
}
