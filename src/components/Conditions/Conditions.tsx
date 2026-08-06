import { useState, useMemo, type ChangeEvent } from 'react'
import { Search } from 'lucide-react'
import { conditions } from '../../data/doctor.ts'
import './Conditions.css'

function Conditions() {
  const [query, setQuery] = useState('')

  const filtered = useMemo(
    () => conditions.filter((c) => c.toLowerCase().includes(query.toLowerCase())),
    [query]
  )

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value)
  }

  return (
    <section className="cond-section">
      <div className="section-header">
        <span className="section-eyebrow">Conditions</span>
        <h2 className="section-heading">Conditions treated</h2>
      </div>
      <div className="cond-card glass-card">
        <div className="cond-search">
          <Search size={16} className="cond-search-icon" />
          <input
            type="text"
            placeholder="Search conditions…"
            value={query}
            onChange={handleChange}
          />
        </div>
        <div className="cond-tags">
          {filtered.map((c) => (
            <span key={c} className="cond-tag">
              {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Conditions
