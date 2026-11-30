import { useState } from 'react'
import { getErrorMessage } from '../api/getErrorMessage'
import { useDeleteReadingMutation, useGetReadingsQuery } from '../api/readingsApi'
import type { Reading } from '../api/types'
import ReadingForm from '../components/ReadingForm'
import ReadingList from '../components/ReadingList'
import Reports from '../components/Reports'

export default function DashboardPage() {
  const { data: readings, error: loadError } = useGetReadingsQuery()
  const [deleteReading, { error: deleteError }] = useDeleteReadingMutation()
  const [editing, setEditing] = useState<Reading | null>(null)
  const error = loadError ?? deleteError

  async function remove(reading: Reading) {
    if (!window.confirm('Delete this reading?')) return
    const result = await deleteReading(reading.id)
    if (!result.error) setEditing(null)
  }

  return (
    <>
      {error && (
        <p className="alert-error" role="alert">
          {getErrorMessage(error)}
        </p>
      )}
      {/* The key resets the form when switching between "add" and "edit". */}
      <ReadingForm
        key={editing?.id ?? 'new'}
        editing={editing}
        onSaved={() => setEditing(null)}
        onCancel={() => setEditing(null)}
      />
      <Reports />
      {readings ? (
        <ReadingList readings={readings} onEdit={setEditing} onDelete={remove} />
      ) : (
        !loadError && <p className="muted">Loading readings…</p>
      )}
    </>
  )
}
