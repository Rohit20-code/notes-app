// src/pages/Dashboard.jsx
import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { subscribeToNotes, createNote, updateNote, deleteNote } from "../services/noteService";
import NoteCard from "../components/NoteCard";
import NoteForm from "../components/NoteForm";
import SearchBar from "../components/SearchBar";

export default function Dashboard() {
  const { currentUser } = useAuth();
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");
  const [loadingNotes, setLoadingNotes] = useState(true);
  const [formLoading, setFormLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [error, setError] = useState("");

  // Real-time Firestore listener
  useEffect(() => {
    const unsub = subscribeToNotes(
      currentUser.uid,
      (data) => {
        setNotes(data);
        setLoadingNotes(false);
      },
      (err) => {
        console.error(err);
        setError("Failed to load notes. Please refresh.");
        setLoadingNotes(false);
      }
    );
    return unsub;
  }, [currentUser.uid]);

  const filteredNotes = notes.filter((n) =>
    n.title.toLowerCase().includes(search.toLowerCase())
  );

  async function handleCreate(title, content) {
    setFormLoading(true);
    try {
      await createNote(currentUser.uid, title, content);
      setShowForm(false);
    } catch {
      setError("Could not create note. Try again.");
    } finally {
      setFormLoading(false);
    }
  }

  async function handleUpdate(title, content) {
    setFormLoading(true);
    try {
      await updateNote(editingNote.id, title, content);
      setEditingNote(null);
    } catch {
      setError("Could not update note. Try again.");
    } finally {
      setFormLoading(false);
    }
  }

  async function handleDelete(noteId) {
    if (!window.confirm("Delete this note? This cannot be undone.")) return;
    try {
      await deleteNote(noteId);
    } catch {
      setError("Could not delete note. Try again.");
    }
  }

  function openEdit(note) {
    setEditingNote(note);
    setShowForm(false);
  }

  function closeForm() {
    setShowForm(false);
    setEditingNote(null);
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1 className="dashboard-title">My Notes</h1>
          <p className="dashboard-subtitle">
            {notes.length === 0 ? "No notes yet" : `${notes.length} note${notes.length !== 1 ? "s" : ""}`}
          </p>
        </div>
        <button className="btn btn-primary" onClick={() => { setShowForm(true); setEditingNote(null); }}>
          + New note
        </button>
      </div>

      {error && (
        <div className="alert alert-error" style={{ marginBottom: "1rem" }}>
          {error}
          <button className="alert-dismiss" onClick={() => setError("")}>×</button>
        </div>
      )}

      <SearchBar value={search} onChange={setSearch} />

      {loadingNotes ? (
        <div className="loading-state">
          <div className="spinner" />
          <p>Loading notes…</p>
        </div>
      ) : filteredNotes.length === 0 ? (
        <div className="empty-state">
          {search ? (
            <>
              <span className="empty-icon">⌕</span>
              <p>No notes match "<strong>{search}</strong>"</p>
              <button className="btn btn-ghost" onClick={() => setSearch("")}>Clear search</button>
            </>
          ) : (
            <>
              <span className="empty-icon">✦</span>
              <p>No notes yet. Create your first one!</p>
              <button className="btn btn-primary" onClick={() => setShowForm(true)}>
                + New note
              </button>
            </>
          )}
        </div>
      ) : (
        <div className="notes-grid">
          {filteredNotes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              onEdit={openEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {(showForm || editingNote) && (
        <NoteForm
          initialNote={editingNote}
          onSubmit={editingNote ? handleUpdate : handleCreate}
          onCancel={closeForm}
          loading={formLoading}
        />
      )}
    </div>
  );
}
