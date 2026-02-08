import "./Sidebar.css";

function Sidebar({ onAddNote, selectedView, setSelectedView }) {
  return (
    <div className="sidebar">
      <h2>Notes</h2>
      <button onClick={onAddNote} className="add-note-btn">
        + New Note
      </button>

      <hr />

      <div className="sidebar-menu">
        <button
          className={selectedView === "all" ? "active" : ""}
          onClick={() => setSelectedView("all")}
        >
          📋 All Notes
        </button>
        <button
          className={selectedView === "archive" ? "active" : ""}
          onClick={() => setSelectedView("archive")}
        >
          🗂 Archived
        </button>
        <button
          className={selectedView === "trash" ? "active" : ""}
          onClick={() => setSelectedView("trash")}
        >
          🗑 Trash
        </button>
      </div>
    </div>
  );
}

export default Sidebar;
