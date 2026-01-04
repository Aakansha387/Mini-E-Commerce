export default function Filters({
  search,
  setSearch,
  category,
  setCategory,
  setSort
}) {
  return (
    <div className="filters">
      <input
        placeholder="Search product"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <select value={category} onChange={e => setCategory(e.target.value)}>
  <option>All</option>
  <option>Electronics</option>
  <option>Fashion</option>
  <option>Home</option>
  <option>Stationery</option>
  <option>Furniture</option>
</select>


      <select onChange={e => setSort(e.target.value)}>
        <option value="">Sort by price</option>
        <option value="low">Low → High</option>
        <option value="high">High → Low</option>
      </select>
    </div>
  );
}
