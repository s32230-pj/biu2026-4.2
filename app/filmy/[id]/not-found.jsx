import Link from 'next/link'

export default function FilmNotFound() {
  return (
    <main>
      <h1 className="app-title">Nie znaleziono filmu</h1>
      <section className="film-card">
        <h2 className="film-title">Ten film nie istnieje</h2>
        <p className="film-genre">
          Wroc do listy i wybierz jeden z dostepnych tytulow.
        </p>
        <Link className="button" href="/filmy">
          Wroc do listy filmow
        </Link>
      </section>
    </main>
  )
}
