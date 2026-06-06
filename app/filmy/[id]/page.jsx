import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getFilmById } from '@/lib/films'
import FavoriteButton from './FavoriteButton'

export default async function FilmDetailsPage({ params }) {
  const { id } = await params
  const filmId = Number(id)

  if (!Number.isInteger(filmId)) {
    notFound()
  }

  const film = getFilmById(filmId)

  if (!film) {
    notFound()
  }

  return (
    <main>
      <h1 className="app-title">Szczegoly filmu</h1>
      <article className="film-card">
        <h2 className="film-title">{film.title}</h2>
        <p className="film-genre">{film.genre}</p>
        <span className="film-rating">{film.year}</span>
        <p className="film-watched">W bibliotece</p>
        <div className="form-actions">
          <FavoriteButton />
          <Link className="button-secondary" href="/filmy">
            Wroc do listy
          </Link>
        </div>
      </article>
    </main>
  )
}
