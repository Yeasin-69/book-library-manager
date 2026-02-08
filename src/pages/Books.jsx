import { useEffect, useState } from 'react'
import BookCard from '../components/BookCard'
import SubjectList from '../components/SubjectList'

const sections = [
  { title: 'Trending Books', query: 'bestseller' },
  { title: 'Classic Books', query: 'classic' },
  { title: 'Thrillers', query: 'thriller' },
  { title: 'Textbooks', query: 'textbook' }
]

export default function Books() {
  const [data, setData] = useState({})

  useEffect(() => {
    sections.forEach(async sec => {
      const res = await fetch(`https://openlibrary.org/search.json?q=${sec.query}&limit=8`)
      const json = await res.json()
      setData(prev => ({ ...prev, [sec.title]: json.docs }))
    })
  }, [])

  return (
    <div className="container">

      {/* Welcome Cards */}
      <div className="welcome">
        <div className="welcome-card">📖 Read Free Library Books Online</div>
        <div className="welcome-card">✅ Set a Yearly Reading Goal</div>
        <div className="welcome-card">📚 Track Your Favorite Books</div>
      </div>

      {/* Book Sections */}
      {sections.map(sec => (
        <div key={sec.title} className="row-section">
          <h2>{sec.title}</h2>
          <div className="row-grid">
            {data[sec.title]?.map(book => (
              <BookCard key={book.key} book={book} />
            ))}
          </div>
        </div>
      ))}

      {/* Browse by Subject */}
      <h2>Browse by Subject</h2>
      <SubjectList />
    </div>
  )
}