import { createContext, useContext, useEffect, useState } from "react";

const NotesContext = createContext();

export const NotesProvider = ({ children }) => {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notes");
    return saved ? JSON.parse(saved) : [];
  });

  // Persist data
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  // Add
  const addNote = (note) => {
    const newNote = {
      id: Date.now(),
      ...note,
      date: new Date().toISOString(),
      isPinned: false,
      isArchived: false,
      isTrashed: false,
    };
    setNotes((prev) => [newNote, ...prev]);
  };

  // Update
  const updateNote = (id, updatedNote) => {
    setNotes((prev) => prev.map((n) => (n.id === id ? { ...n, ...updatedNote } : n)));
  };

  // Delete → move to trash
  const deleteNote = (id) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isTrashed: true } : n))
    );
  };

  // Restore from trash
  const restoreNote = (id) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isTrashed: false } : n))
    );
  };

  // Permanently remove
  const permanentDelete = (id) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  // Pin / Unpin
  const togglePin = (id) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isPinned: !n.isPinned } : n))
    );
  };

  // Archive / Unarchive
  const toggleArchive = (id) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isArchived: !n.isArchived } : n))
    );
  };

  const filteredNotes = notes.filter(
    (n) => !n.isArchived && !n.isTrashed
  );

  return (
    <NotesContext.Provider
      value={{
        notes,
        filteredNotes,
        addNote,
        updateNote,
        deleteNote,
        restoreNote,
        permanentDelete,
        togglePin,
        toggleArchive,
      }}
    >
      {children}
    </NotesContext.Provider>
  );
};

export const useNotes = () => useContext(NotesContext);
