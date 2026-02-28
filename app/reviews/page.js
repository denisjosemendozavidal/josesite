import ReviewCard from "../../components/reviews/ReviewCard";
import ReviewSubmitForm from "../../components/reviews/ReviewSubmitForm";

export default function ReviewsPage() {
  return (
    <main className="min-h-screen">
      <section className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-semibold mb-8 text-primary">Comentarios / Reseñas</h1>
        <ReviewSubmitForm />
        <div className="mt-12 space-y-4">
          {/* ReviewCard instances rendered from approved reviews */}
        </div>
      </section>
    </main>
  );
}
