const SearchBar = ({ username, setUsername, onSearch }) => {
  return (
    <div style={{ margin: "20px 0", display: "flex", gap: "10px" }}>
      <input
        type="text"
        placeholder="Search GitHub username..."
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        style={{ flex: 1, padding: "10px" }}
      />
      <button onClick={onSearch} style={{ padding: "10px 20px" }}>
        Search
      </button>
    </div>
  );
};
export default SearchBar;
