// src/services/noteService.js
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  orderBy,
  onSnapshot,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../firebase";

const COLLECTION = "notes";

/**
 * Subscribe to real-time updates of all notes belonging to a user.
 * Returns an unsubscribe function to clean up the listener.
 */
export function subscribeToNotes(userId, callback, onError) {
  const q = query(
    collection(db, COLLECTION),
    where("userId", "==", userId),
    orderBy("createdAt", "desc")
  );

  return onSnapshot(q, (snapshot) => {
    const notes = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
    callback(notes);
  }, onError);
}

export async function createNote(userId, title, content) {
  return addDoc(collection(db, COLLECTION), {
    title,
    content,
    userId,
    createdAt: serverTimestamp(),
  });
}

export async function updateNote(noteId, title, content) {
  const ref = doc(db, COLLECTION, noteId);
  return updateDoc(ref, { title, content });
}

export async function deleteNote(noteId) {
  const ref = doc(db, COLLECTION, noteId);
  return deleteDoc(ref);
}
