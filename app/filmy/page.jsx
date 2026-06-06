'use client'

import Link from 'next/link'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useFetch } from '@/hooks/useFetch'

export default function FilmsPage() {
  const [refreshKey, setRefreshKey] = useState(0)
  const [search, setSearch] = useState('')
  const searchRef = useRef(null)
  const { data, loading, error } = useFetch('/api/filmy?v=' + refreshKey)

  useEffect(() => {
    searchRef.current?.focus()
  }, [])

  const films = Array.isArray(data) ? data : []

  const filteredFilms = useMemo(() => {
    const query = search.toLowerCase()
    return films.filter((film) => film.title.toLowerCase().includes(query))
  }, [films, search])

  return (
    <main>
      <h1 className="app-title">Biblioteka Filmow</h1>

      <div className="toolbar">
        <input
          aria-label="Szukaj filmu po tytule"
          className="search-input"
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Szukaj filmu"
          ref={searchRef}
          type="search"
          value={search}
        />
        <button
          className="button-secondary"
          onClick={() => setRefreshKey((prev) => prev + 1)}
          type="button"
        >
          Odswiez
        </button>
        <Link className="button" href="/filmy/dodaj">
          Dodaj film
        </Link>
      </div>

      {loading && <p className="status-text">Ladowanie filmow...</p>}
      {error && <p className="status-text">Blad: {error}</p>}

      {!loading && !error && (
        <div className="film-list">
          {filteredFilms.length > 0 ? (
            filteredFilms.map((film) => (
              <Link
                className="film-card film-card-link"
                href={`/filmy/${film.id}`}
                key={film.id}
              >
                <h2 className="film-title">{film.title}</h2>
                <p className="film-genre">{film.genre}</p>
                <span className="film-rating">{film.year}</span>
                <p className="film-watched">W bibliotece</p>
              </Link>
            ))
          ) : (
            <article className="film-card">
              <h2 className="film-title">Brak wynikow</h2>
              <p className="film-genre">Nie znaleziono filmu o takim tytule.</p>
            </article>
          )}
        </div>
      )}
    </main>
  )
}
