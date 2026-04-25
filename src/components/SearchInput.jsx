export default function SearchInput({ value, onChange }) {
  return (
    <input
      className="search"
      type="text"
      value={value}
      onChange={event => onChange(event.target.value)}
      placeholder="Search by name"
    />
  )
}
