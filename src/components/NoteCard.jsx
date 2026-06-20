// src/components/NoteCard.jsx
import React from "react";

const ACCENT_COLORS = [
  "#f0f4ff", "#fff8f0", "#f0fff4", "#fdf0ff", "#fff0f0", "#f0fbff",
];

function getColor(id) {
  // Deterministic colour per note based on its id
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash = id.charCodeAt(i) + ((hash << 5) - hash);
  return ACCENT_COLORS[Math.abs(hash) % ACCENT_COLORS.length];
}

function formatDate(timestamp) {
  if (!timestamp) return "";
  const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export default function NoteCard({ note, onEdit, onDelete }) {
  return (
    <div className="note-card" style={{ backgroundColor: getColor(note.id) }}>
      <div className="note-card-header">
        <h3 className="note-title">{note.title}</h3>
        <div className="note-actions">
          <button
            className="icon-btn edit-btn"
            onClick={() => onEdit(note)}
            aria-label="Edit note"
            title="Edit"
          >
            ✎
          </button>
          <button
            className="icon-btn delete-btn"
            onClick={() => onDelete(note.id)}
            aria-label="Delete note"
            title="Delete"
          >
            ✕
          </button>
        </div>
      </div>
      <p className="note-content">{note.content}</p>
      <span className="note-date">{formatDate(note.createdAt)}</span>
    </div>
  );
}
