import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import BookCard from '../components/BookCard'

export default function SubjectBooks() {
  const { name } = useParams()
  const [books, setBooks] = useState([])

  useEffect(() => {
    fetch(`https://openlibrary.org/subjects/${name}.json?limit=12`)
      .then(res => res.json())
      .then(data => setBooks(data.works))
  }, [name])

  return (
    <div className="container">
      <h2>Subject: {name}</h2>
      <div className="grid">
        {books.map(b => <BookCard key={b.key} book={b} />)}
      </div>
    </div>
  )
}