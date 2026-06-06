'use client'

import { useState } from 'react'

export default function FavoriteButton() {
  const [isFavorite, setIsFavorite] = useState(false)

  return (
    <button
      className="button"
      onClick={() => setIsFavorite((prev) => !prev)}
      type="button"
    >
      {isFavorite ? 'Usun z ulubionych' : 'Dodaj do ulubionych'}
    </button>
  )
}
