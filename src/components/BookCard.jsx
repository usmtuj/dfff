import React from 'react'
import { useNavigate } from 'react-router-dom'

function BookCard({ book }) {
  const navigate = useNavigate()
  const { title, author_name, cover_i, key } = book

  return (
    <div className="book-card" onClick={() => navigate(`/book${book.key}`)}>
      {cover_i && (
        <img
          src={`https://covers.openlibrary.org/b/id/${cover_i}-M.jpg`}
          alt=""
          className="book-image"
        />
      )}
      <h3>{title}</h3>
      {author_name && <p>{author_name.join(', ')}</p>}
    </div>
  )
}

export default BookCard
