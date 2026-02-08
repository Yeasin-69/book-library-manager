import { useParams, Link } from 'react-router-dom'
import { useEffect, useState } from 'react'

export default function BookDetails() {
  const { id } = useParams()
  const [book, setBook] = useState(null)

  useEffect(() => {
    fetch(`https://openlibrary.org/works/${id}.json`)
      .then(res => res.json())
      .then(data => setBook(data))
  }, [id])

  if (!book) return <p style={{ textAlign: 'center' }}>Loading book...</p>

  return (
    <div className="details">
      <Link to="/books">⬅ Back to results</Link>

      <h1>{book.title}</h1>

      {book.description && (
        <p>
          {typeof book.description === 'string'
            ? book.description
            : book.description.value}
        </p>
      )}

      <p><b>Subjects:</b> {book.subjects?.join(', ')}</p>
    </div>
  )
}
