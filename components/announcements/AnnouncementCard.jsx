export default function AnnouncementCard({ title, body, date }) {
  return (
    <article className="rounded border border-secondary/20 p-4 bg-background text-foreground">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-semibold">{title}</h2>
        {date && <span className="text-sm text-foreground/70">{date}</span>}
      </div>
      <p className="text-foreground/90">{body}</p>
    </article>
  );
}
