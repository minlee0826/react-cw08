import React, { useState } from "react";

export default function FilteredList({ items }) {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");

  const filteredItems = items.filter((item) => {
    const searchMatch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());
    const typeMatch = type === "All" || item.type === type;
    return searchMatch && typeMatch;
  });

  return (
    <div className="filtered-list">
      <h2>Produce Filter</h2>

      <input
        type="text"
        placeholder="Search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div>
        <button onClick={() => setType("All")}>All</button>
        <button onClick={() => setType("Fruit")}>Fruit</button>
        <button onClick={() => setType("Vegetable")}>Vegetable</button>
      </div>

      <ul>
        {filteredItems.map((item) => (
          <li key={item.name}>{item.name}</li>
        ))}
      </ul>
    </div>
  );
}
