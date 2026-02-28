import AnnouncementCard from "../../components/announcements/AnnouncementCard";

export default function AnnouncementsPage() {
  return (
    <main className="min-h-screen">
      <section className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-semibold mb-8 text-primary">Avisos</h1>
        <div className="space-y-4">
          {/* AnnouncementCard instances from API */}
        </div>
      </section>
    </main>
  );
}
