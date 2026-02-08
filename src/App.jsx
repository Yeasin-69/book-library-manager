import { Routes, Route, Navigate } from 'react-router-dom'
import Books from './pages/Books'
import BookDetails from './pages/BookDetails'
import SubjectBooks from './pages/SubjectBooks'
import Navbar from './components/Navbar'

import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Books />} />
        <Route path="/books" element={<Books />} />
        <Route path="/book/:id" element={<BookDetails />} />
        <Route path="/subject/:name" element={<SubjectBooks />} />
      </Routes>
      <Footer />
    </>
  )
}