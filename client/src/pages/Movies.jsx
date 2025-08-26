import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPopular, searchMovie } from '../store/slices/tmdbSlice'
import { listSaved, saveMovie, removeSaved, updateNote } from '../store/slices/savedMovieSlice'
import { getRecommendations } from '../store/slices/aiSlice'

const IMG = import.meta.env.VITE_TMDB_IMG_BASE

export default function MoviesPage() {
  const dispatch = useDispatch()
  const tmdb = useSelector(s => s.tmdb)
  const saved = useSelector(s => s.savedMovie)
  const ai = useSelector(s => s.ai)

  const [q, setQ] = useState('')
  const [genre, setGenre] = useState('Action')
  const [yearFrom, setYearFrom] = useState(2000)
  const [yearTo, setYearTo] = useState(2020)

  useEffect(() => {
    dispatch(fetchPopular())
    dispatch(listSaved())
  }, [])

  return (
    <div className="container my-4">
      <div className="row">
        {/* Left side: TMDb Search & Movies */}
        <div className="col-lg-8 mb-4">
          <div className="card shadow-sm mb-3 p-3">
            <div className="d-flex gap-2 mb-3">
              <input 
                className="form-control" 
                placeholder="🔍 Search TMDb..." 
                value={q} 
                onChange={e => setQ(e.target.value)} 
              />
              <button className="btn btn-secondary" onClick={() => dispatch(searchMovie(q))}>Search</button>
              <button className="btn btn-outline-primary" onClick={() => dispatch(fetchPopular())}>Popular</button>
            </div>
            <div className="row g-3">
              {tmdb.results.map(m => (
                <div className="col-md-6" key={m.id}>
                  <div className="card h-100 shadow-sm">
                    {m.poster_path && <img src={IMG + m.poster_path} className="card-img-top" alt={m.title} style={{height:"320px", objectFit:"cover"}} />}
                    <div className="card-body d-flex flex-column">
                      <h6 className="card-title text-truncate">{m.title}</h6>
                      <p className="text-muted mb-2">{(m.release_date||'').slice(0,4)}</p>
                      <button 
                        className="btn btn-sm btn-primary mt-auto"
                        onClick={() => dispatch(saveMovie({
                          tmdbId: m.id,
                          title: m.title,
                          year: (m.release_date||'').slice(0,4),
                          genre: (m.genre_ids||[]).join(','),
                          posterUrl: m.poster_path ? (IMG + m.poster_path) : ''
                        }))}
                      >
                        💾 Save
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right side: Sidebar */}
        <div className="col-lg-4">
          {/* Saved Movies */}
          <div className="card shadow-sm mb-4">
            <div className="card-header bg-dark text-white">🎬 Saved Movies</div>
            <div className="card-body" style={{maxHeight:"35vh", overflowY:"auto"}}>
              {saved.items.length === 0 && <p className="text-center text-muted">No saved movies</p>}
              {saved.items.map(item => (
                <div key={item.id} className="border rounded p-2 mb-2 bg-light">
                  <div className="d-flex justify-content-between align-items-center">
                    <strong>{item.title} ({item.year})</strong>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => dispatch(removeSaved(item.id))}>🗑</button>
                  </div>
                  <small className="text-muted">{item.genre}</small>
                  <div className="input-group mt-2">
                    <input 
                      className="form-control" 
                      defaultValue={item.note||''} 
                      placeholder="Add a note..." 
                      onBlur={(e)=>dispatch(updateNote({id:item.id, note:e.target.value}))}
                    />
                    <span className="input-group-text">📝</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Recommendations */}
          <div className="card shadow-sm">
            <div className="card-header bg-primary text-white">🤖 AI Recommendations</div>
            <div className="card-body" style={{maxHeight:"45vh", overflowY:"auto"}}>
              <div className="row g-2 mb-3">
                <div className="col-12">
                  <select className="form-select mb-2" value={genre} onChange={e => setGenre(e.target.value)}>
                    <option>Action</option>
                    <option>Drama</option>
                    <option>Comedy</option>
                    <option>Thriller</option>
                  </select>
                  <div className="d-flex gap-2 mb-2">
                    <input type="number" className="form-control" value={yearFrom} onChange={e => setYearFrom(+e.target.value)} placeholder="Year From" />
                    <input type="number" className="form-control" value={yearTo} onChange={e => setYearTo(+e.target.value)} placeholder="Year To" />
                  </div>
                  <button className="btn btn-primary w-100" onClick={()=>dispatch(getRecommendations({ genre, yearFrom, yearTo }))}>Get</button>
                </div>
              </div>
              {ai.list.length === 0 && <p className="text-center text-muted">No recommendations yet</p>}
              <ul className="list-group">
                {ai.list.map((r,i) => (
                  <li key={i} className="list-group-item d-flex justify-content-between align-items-center flex-column flex-md-row">
                    <div>
                      <strong>{r.title}</strong> — <span className="text-muted">{r.reason}</span>
                    </div>
                    {r.tmdbId && <a className="btn btn-sm btn-outline-secondary mt-2 mt-md-0" target="_blank" rel="noopener noreferrer" href={`https://www.themoviedb.org/movie/${r.tmdbId}`}>View on TMDb</a>}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
