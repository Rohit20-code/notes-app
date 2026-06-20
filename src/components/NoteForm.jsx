// src/components/NoteForm.jsx
import React, { useState, useEffect } from "react";

export default function NoteForm({ initialNote, onSubmit, onCancel, loading }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (initialNote) {
      setTitle(initialNote.title || "");
      setContent(initialNote.content || "");
    }
  }, [initialNote]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return setError("Title is required.");
    if (!content.trim()) return setError("Content is required.");
    setError("");
    await onSubmit(title.trim(), content.trim());
  }

  const isEditing = Boolean(initialNote);

  return (
    <div className="modal-backdrop" onClick={onCancel}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{isEditing ? "Edit note" : "New note"}</h2>
          <button className="modal-close" onClick={onCancel} aria-label="Close">×</button>
        </div>

        <form onSubmit={handleSubmit} className="note-form">
          {error && <p className="form-error">{error}</p>}

          <div className="form-group">
            <label htmlFor="note-title">Title</label>
            <input
              id="note-title"
              className="form-input"
              type="text"
              placeholder="Note title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              autoFocus
            />
          </div>

          <div className="form-group">
            <label htmlFor="note-content">Content</label>
            <textarea
              id="note-content"
              className="form-textarea"
              placeholder="Write your note here…"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={6}
            />
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-ghost" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? "Saving…" : isEditing ? "Save changes" : "Create note"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
