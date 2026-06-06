import { NextResponse } from 'next/server'
import { z } from 'zod'
import { addFilm, getFilms } from '@/lib/films'

const filmSchema = z.object({
  title: z
    .string({ error: 'Tytul jest wymagany.' })
    .trim()
    .min(2, 'Tytul musi miec co najmniej 2 znaki.'),
  year: z.coerce
    .number({ error: 'Rok jest wymagany.' })
    .int('Rok musi byc liczba calkowita.')
    .min(1888, 'Rok musi byc nie mniejszy niz 1888.')
    .max(2030, 'Rok musi byc nie wiekszy niz 2030.'),
  genre: z
    .string({ error: 'Gatunek jest wymagany.' })
    .trim()
    .min(1, 'Gatunek jest wymagany.'),
})

export async function GET() {
  return NextResponse.json(getFilms())
}

export async function POST(request) {
  const body = await request.json().catch(() => null)
  const result = filmSchema.safeParse(body)

  if (!result.success) {
    return NextResponse.json(
      { fieldErrors: result.error.flatten().fieldErrors },
      { status: 400 }
    )
  }

  const film = addFilm(result.data)

  return NextResponse.json(film, { status: 201 })
}
