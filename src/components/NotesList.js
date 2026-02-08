import NoteCard from "./NoteCard";
import "./NotesList.css";

const NotesList = ({ notes, ...handlers }) => {
  if (!notes.length) return <p>No notes found.</p>;

  return (
    <div className="notes-list">
      {notes.map((note) => (
        <NoteCard key={note.id} note={note} {...handlers} />
      ))}
    </div>
  );
};

export default NotesList;
