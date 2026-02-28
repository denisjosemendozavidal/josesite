import PresidentSection from "../../components/about/PresidentSection";
import TeamCard from "../../components/about/TeamCard";

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <section className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-semibold mb-8 text-primary">Nosotros</h1>
        <PresidentSection />
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {/* TeamCard instances */}
        </div>
      </section>
    </main>
  );
}
