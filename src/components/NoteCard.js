import "./NoteCard.css";

const NoteCard = ({
  note,
  onView,
  onPin,
  onArchive,
  onDelete,
  onRestore,
  onPermanentDelete,
  currentView,
}) => {
  const formatDate = (d) =>
    new Date(d).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

  return (
    <div
      className={`note-card ${note.isPinned ? "pinned" : ""}`}
      onClick={() => onView(note)}
    >
      <div className="note-card-header">
        <h3>{note.title || "Untitled Note"}</h3>
        <div className="actions" onClick={(e) => e.stopPropagation()}>
          {/* ✅ All Notes View */}
          {currentView === "all" && (
            <>
              <button onClick={() => onPin(note.id)}>
                {note.isPinned ? "📍" : "📌"}
              </button>
              <button onClick={() => onArchive(note.id)}>🗂</button>
              <button onClick={() => onDelete(note.id)}>🗑️</button>
            </>
          )}

          {/* ✅ Archive View */}
          {currentView === "archive" && (
            <>
              <button onClick={() => onArchive(note.id)}>📤 Unarchive</button>
              <button onClick={() => onDelete(note.id)}>🗑️ Move to Trash</button>
            </>
          )}

          {/* ✅ Trash View */}
          {currentView === "trash" && (
            <>
              <button onClick={() => onRestore(note.id)}>♻️ Restore</button>
              <button onClick={() => onPermanentDelete(note.id)}>❌ Delete</button>
            </>
          )}
        </div>
      </div>

      <p>{note.content}</p>
      <small>{formatDate(note.date)}</small>
    </div>
  );
};

export default NoteCard;
