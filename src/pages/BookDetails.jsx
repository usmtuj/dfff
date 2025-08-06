import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

function BookDetails() {
  const location = useLocation()
  const navigate = useNavigate()
  const id = location.pathname.replace('/book', '')
  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`https://openlibrary.org${id}.json`)
      .then((res) => res.json())
      .then((data) => {
        setBook(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [id])

  if (loading) return <p className="loader">Загрузка...</p>

  return (
    <div className="page">
      <button className="back-button" onClick={() => navigate(-1)}>
        ← Назад
      </button>
      <h1>{book.title}</h1>

      {book.covers?.[0] && (
        <img
          src={`https://covers.openlibrary.org/b/id/${book.covers[0]}-L.jpg`}
          alt={book.title}
          className="book-image"
          style={{ maxWidth: '300px' }}
        />
      )}

      {book.description && (
        <p className="highlight">
          {book.description?.value || book.description}
        </p>
      )}
    </div>
  )
}

export default BookDetails
