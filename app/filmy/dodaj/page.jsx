'use client'

import { useFormik } from 'formik'
import { useRouter } from 'next/navigation'
import * as Yup from 'yup'

const validationSchema = Yup.object({
  title: Yup.string()
    .trim()
    .min(2, 'Tytul musi miec co najmniej 2 znaki.')
    .required('Tytul jest wymagany.'),
  year: Yup.number()
    .typeError('Rok musi byc liczba.')
    .integer('Rok musi byc liczba calkowita.')
    .min(1888, 'Rok musi byc nie mniejszy niz 1888.')
    .max(2030, 'Rok musi byc nie wiekszy niz 2030.')
    .required('Rok jest wymagany.'),
  genre: Yup.string().trim().required('Gatunek jest wymagany.'),
})

export default function AddFilmPage() {
  const router = useRouter()

  const formik = useFormik({
    initialValues: {
      title: '',
      year: '',
      genre: '',
    },
    validationSchema,
    onSubmit: async (values, actions) => {
      actions.setStatus(null)

      const response = await fetch('/api/filmy', {
        body: JSON.stringify({
          title: values.title.trim(),
          year: Number(values.year),
          genre: values.genre.trim(),
        }),
        headers: {
          'Content-Type': 'application/json',
        },
        method: 'POST',
      })

      if (!response.ok) {
        actions.setStatus('Nie udalo sie dodac filmu.')
        actions.setSubmitting(false)
        return
      }

      router.push('/filmy')
    },
  })

  return (
    <main>
      <h1 className="app-title">Dodaj film</h1>
      <form className="film-card form-card" onSubmit={formik.handleSubmit}>
        <label className="form-field">
          Tytul
          <input
            className="form-input"
            type="text"
            {...formik.getFieldProps('title')}
          />
          {formik.touched.title && formik.errors.title && (
            <p className="form-error">{formik.errors.title}</p>
          )}
        </label>

        <label className="form-field">
          Rok
          <input
            className="form-input"
            type="number"
            {...formik.getFieldProps('year')}
          />
          {formik.touched.year && formik.errors.year && (
            <p className="form-error">{formik.errors.year}</p>
          )}
        </label>

        <label className="form-field">
          Gatunek
          <input
            className="form-input"
            type="text"
            {...formik.getFieldProps('genre')}
          />
          {formik.touched.genre && formik.errors.genre && (
            <p className="form-error">{formik.errors.genre}</p>
          )}
        </label>

        {formik.status && <p className="form-error">{formik.status}</p>}

        <div className="form-actions">
          <button
            className="button"
            disabled={formik.isSubmitting}
            type="submit"
          >
            {formik.isSubmitting ? 'Zapisywanie...' : 'Zapisz film'}
          </button>
          <button
            className="button-secondary"
            onClick={() => router.push('/filmy')}
            type="button"
          >
            Anuluj
          </button>
        </div>
      </form>
    </main>
  )
}
