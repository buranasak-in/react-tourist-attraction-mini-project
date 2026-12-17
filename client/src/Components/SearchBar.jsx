import "../styles/SearchBar.css";

function SearchBar({ value, onChange }) {
  return (
    <div className="search-container">
      <label htmlFor="search-input" className="search-label">
        ค้นหาที่เที่ยว
      </label>
      <input
        id="search-input"
        type="text"
        className="search-input"
        placeholder="หาที่เที่ยวแล้วไปกัน ..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;