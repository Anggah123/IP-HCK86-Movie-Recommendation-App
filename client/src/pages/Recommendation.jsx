import { useDispatch, useSelector } from 'react-redux'
import { useState } from 'react'
import { getRecommendations } from '../store/slices/aiSlice'

export default function Recommendation() {
  const dispatch = useDispatch()
  const ai = useSelector(s => s.ai)
  const [genre, setGenre] = useState('Action')
  const [yearFrom, setYearFrom] = useState(2000)
  const [yearTo, setYearTo] = useState(2020)

  return (
    <div className="container my-4">
      <h4 className="mb-3 text-center">🤖 AI Movie Recommendations</h4>

      {/* Filter Form */}
      <div className="row g-2 mb-4">
        <div className="col-md-3">
          <select 
            className="form-select" 
            value={genre} 
            onChange={e => setGenre(e.target.value)}
          >
            <option>Action</option>
            <option>Drama</option>
            <option>Comedy</option>
            <option>Thriller</option>
          </select>
        </div>
        <div className="col-md-3">
          <input 
            type="number" 
            className="form-control" 
            value={yearFrom} 
            onChange={e => setYearFrom(+e.target.value)} 
            placeholder="Year From"
          />
        </div>
        <div className="col-md-3">
          <input 
            type="number" 
            className="form-control" 
            value={yearTo} 
            onChange={e => setYearTo(+e.target.value)} 
            placeholder="Year To"
          />
        </div>
        <div className="col-md-3">
          <button 
            className="btn btn-primary w-100" 
            onClick={() => dispatch(getRecommendations({ genre, yearFrom, yearTo }))}
          >
            Get Recommendations
          </button>
        </div>
      </div>

      {/* Recommendations List */}
      <div className="list-group shadow-sm">
        {ai.list.length === 0 && (
          <div className="text-muted text-center p-3">No recommendations yet.</div>
        )}
        {ai.list.map((r, i) => (
          <div 
            key={i} 
            className="list-group-item list-group-item-action d-flex justify-content-between align-items-center flex-column flex-md-row"
          >
            <div>
              <strong>{r.title}</strong> — <span className="text-muted">{r.reason}</span>
            </div>
            {r.tmdbId && (
              <a 
                className="btn btn-sm btn-outline-secondary mt-2 mt-md-0" 
                target="_blank" 
                href={`https://www.themoviedb.org/movie/${r.tmdbId}`}
                rel="noopener noreferrer"
              >
                View on TMDb
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
