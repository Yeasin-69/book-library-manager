import { Link } from 'react-router-dom'

export default function BookCard({ book }) {
  const workId = book.key.replace('/works/', '')

  return (
    <Link to={`/book/${workId}`} className="card">
      <img
        src={
          book.cover_i
            ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
            : '/no-book.png'
        }
        alt={book.title}
      />
      <h3>{book.title}</h3>
      <p>{book.author_name?.[0]}</p>
      <span>First Published: {book.first_publish_year}</span>
    </Link>
  )
}
