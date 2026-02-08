import "./SearchBar.css";

const SearchBar = ({ searchQuery, setSearchQuery }) => (
  <input
    className="search"
    placeholder="Search notes..."
    value={searchQuery}
    onChange={(e) => setSearchQuery(e.target.value)}
  />
);

export default SearchBar;
