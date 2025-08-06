import React, { useEffect, useState } from 'react'
import BookList from '../components/BookList'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'
import SearchBar from '../components/SearchBar'

function Catalog() {
  const [books, setBooks] = useState([])
  const [filtered, setFiltered] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    fetch('https://openlibrary.org/search.json?q=javascript')
      .then((res) => res.json())
      .then((data) => {
        const first20 = data.docs.slice(0, 20)
        setBooks(first20)
        setFiltered(first20)
        setLoading(false)
      })
      .catch(() => {
        setError(true)
        setLoading(false)
      })
  }, [])

  const handleSearch = (query) => {
    const result = books.filter((book) =>
      book.title.toLowerCase().includes(query.toLowerCase())
    )
    setFiltered(result)
  }

  if (loading) return <Loader />
  if (error) return <ErrorMessage />

  return (
    <div className="page">
      <SearchBar onSearch={handleSearch} />
      <BookList books={filtered} />
    </div>
  )
}

export default Catalog
