export default function ReviewCard({ author, rating, body, date }) {
  return (
    <article className="rounded border border-secondary/20 p-4 bg-background text-foreground">
      <div className="flex items-center justify-between mb-2">
        <span className="font-medium">{author}</span>
        <span className="text-sm text-foreground/70">{date}</span>
      </div>
      {rating != null && <p className="text-sm mb-2">Valoración: <span className="text-accent font-medium">{rating}</span></p>}
      <p className="text-foreground/90">{body}</p>
    </article>
  );
}
