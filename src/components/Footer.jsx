export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h3>📚 Book Explorer</h3>
        <p>Search • Read • Explore knowledge</p>
        <span>© {new Date().getFullYear()} Book Explorer. All rights reserved.</span>
      </div>
    </footer>
  )
}