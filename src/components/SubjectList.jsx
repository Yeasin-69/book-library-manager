import { Link } from 'react-router-dom'

const subjects = ['fiction','science','history','biography','fantasy','mystery']

export default function SubjectList() {
  return (
    <div className="subjects">
      {subjects.map(s => (
        <Link key={s} to={`/subject/${s}`}>{s}</Link>
      ))}
    </div>
  )
}