"use client";

import { useState } from "react";
import TeamMemberModal from "./TeamMemberModal";

export default function TeamCard({ name, role, bio, image }) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setModalOpen(true)}
        className="rounded border border-secondary/20 p-4 text-left bg-background text-foreground hover:border-primary hover:shadow-md transition"
      >
        {image && <img src={image} alt={name} className="w-full aspect-square object-cover rounded mb-2" />}
        <h3 className="font-semibold">{name}</h3>
        <p className="text-sm text-foreground/70">{role}</p>
      </button>
      {modalOpen && (
        <TeamMemberModal
          name={name}
          role={role}
          bio={bio}
          image={image}
          onClose={() => setModalOpen(false)}
        />
      )}
    </>
  );
}
