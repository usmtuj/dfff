import React from 'react'

function SearchBar({ onSearch }) {
  return (
    <input
      type="text"
      placeholder="Поиск по названию..."
      onChange={(e) => onSearch(e.target.value)}
      className="search"
    />
  )
}

export default SearchBar
