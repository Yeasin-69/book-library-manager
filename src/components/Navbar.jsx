import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'

export default function Navbar() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (!query.trim()) return
    navigate(`/books?search=${query}`)
  }

  return (
    <nav className="navbar">
      <Link to="/books" className="logo">📚 Book Explorer</Link>
    </nav>
  )
}
