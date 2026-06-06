const initialFilms = [
  { id: 1, title: 'Oppenheimer', year: 2023, genre: 'Dramat' },
  { id: 2, title: 'Dune: Czesc druga', year: 2024, genre: 'Sci-Fi' },
  { id: 3, title: 'Past Lives', year: 2023, genre: 'Romans' },
  { id: 4, title: 'Poor Things', year: 2023, genre: 'Komedia' },
]

const store = globalThis.__filmLibraryStore ?? {
  films: [...initialFilms],
}

globalThis.__filmLibraryStore = store

export function getFilms() {
  return store.films
}

export function getFilmById(id) {
  return store.films.find((film) => film.id === id)
}

export function addFilm(input) {
  const nextId =
    store.films.length > 0
      ? Math.max(...store.films.map((film) => film.id)) + 1
      : 1

  const film = {
    id: nextId,
    ...input,
  }

  store.films.push(film)

  return film
}
