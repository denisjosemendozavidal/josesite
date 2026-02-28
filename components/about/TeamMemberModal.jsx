"use client";

export default function TeamMemberModal({ name, role, bio, image, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={onClose}>
      <div
        className="rounded-lg border border-secondary/20 bg-background text-foreground p-6 max-w-md w-full mx-4 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {image && <img src={image} alt={name} className="w-full aspect-square object-cover rounded mb-4" />}
        <h2 className="text-xl font-semibold">{name}</h2>
        <p className="text-foreground/70 mb-2">{role}</p>
        <p className="text-foreground/90">{bio || "No hay biografía."}</p>
        <button
          type="button"
          onClick={onClose}
          className="mt-4 rounded bg-primary text-white px-4 py-2 hover:bg-primary/90 transition-colors"
        >
          Cerrar
        </button>
      </div>
    </div>
  );
}
