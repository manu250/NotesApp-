import { useState } from "react";
import { NotesProvider, useNotes } from "./context/NotesContext";
import Sidebar from "./components/Sidebar";
import SearchBar from "./components/SearchBar";
import NotesList from "./components/NotesList";
import NoteModal from "./components/NoteModal";
import "./App.css";

function AppContent() {
  const {
    notes,
    addNote,
    updateNote,
    deleteNote,
    restoreNote,
    permanentDelete,
    togglePin,
    toggleArchive,
  } = useNotes();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedView, setSelectedView] = useState("all"); // 👈 NEW

  const handleCreateNote = () => {
    setEditingNote(null);
    setIsModalOpen(true);
  };

  const handleViewNote = (note) => {
    if (note.isTrashed) return; // don't open trashed notes
    setEditingNote(note);
    setIsModalOpen(true);
  };

  const handleSaveNote = (data) => {
    if (editingNote) updateNote(editingNote.id, data);
    else addNote(data);
    setIsModalOpen(false);
  };

  // 🧠 Filtering notes based on sidebar tab
  let notesToShow = [];

  if (selectedView === "all") {
    notesToShow = notes.filter((n) => !n.isArchived && !n.isTrashed);
  } else if (selectedView === "archive") {
    notesToShow = notes.filter((n) => n.isArchived && !n.isTrashed);
  } else if (selectedView === "trash") {
    notesToShow = notes.filter((n) => n.isTrashed);
  }

  // 🔍 Apply search
  notesToShow = notesToShow.filter(
    (n) =>
      n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="app">
      <Sidebar
        onAddNote={handleCreateNote}
        selectedView={selectedView}
        setSelectedView={setSelectedView}
      />

      <div className="main">
        <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

        <NotesList
          notes={notesToShow}
          onView={handleViewNote}
          onPin={togglePin}
          onArchive={toggleArchive}
          onDelete={deleteNote}
          onRestore={restoreNote}
          onPermanentDelete={permanentDelete}
          currentView={selectedView}
        />
      </div>

      {isModalOpen && (
        <NoteModal
          note={editingNote}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSaveNote}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <NotesProvider>
      <AppContent />
    </NotesProvider>
  );
}
