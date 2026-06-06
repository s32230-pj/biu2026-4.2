import Link from 'next/link'

export default function HomePage() {
  return (
    <main>
      <h1 className="app-title">Biblioteka Filmow</h1>
      <section className="film-card">
        <h2 className="film-title">Twoja lista filmow</h2>
        <p className="film-genre">
          Przegladaj katalog, wyszukuj tytuly i dodawaj nowe filmy do
          biblioteki.
        </p>
        <Link className="button" href="/filmy">
          Przejdz do filmow
        </Link>
      </section>
    </main>
  )
}
