export default function SearchBar({ onSearch, onClear }) {
  return (
    <div className="search-box">
      <input placeholder="Search by title" id="title" />
      <input placeholder="Search by author" id="author" />
      <input placeholder="Search by subject" id="subject" />
      <button onClick={() => onSearch()}>Search</button>
      <button className="clear" onClick={onClear}>Clear</button>
    </div>
  )
}