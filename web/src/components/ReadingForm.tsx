import { useState, type SubmitEvent } from 'react'
import { getErrorMessage } from '../api/getErrorMessage'
import { useAddReadingMutation, useUpdateReadingMutation } from '../api/readingsApi'
import type { Reading, Slot } from '../api/types'
import { SLOTS, today } from './utils'

interface Props {
  editing: Reading | null
  onSaved: () => void
  onCancel: () => void
}

export default function ReadingForm({ editing, onSaved, onCancel }: Props) {
  const [addReading, addState] = useAddReadingMutation()
  const [updateReading, updateState] = useUpdateReadingMutation()
  const [date, setDate] = useState(editing?.date ?? today())
  const [slot, setSlot] = useState<Slot>(editing?.slot ?? 'fasting')
  const [value, setValue] = useState(editing ? String(editing.value) : '')
  const [message, setMessage] = useState('')

  const busy = addState.isLoading || updateState.isLoading
  const error = addState.error ?? updateState.error

  async function submit(e: SubmitEvent) {
    e.preventDefault()
    setMessage('')
    const body = { date, slot, value }
    try {
      // The server validates everything and returns the message.
      if (editing) await updateReading({ id: editing.id, ...body }).unwrap()
      else await addReading(body).unwrap()
      setValue('')
      setMessage('Reading saved.')
      onSaved()
    } catch {
      // The error is already available from the mutation state.
    }
  }

  return (
    <form className="card" onSubmit={submit} noValidate>
      <h2 className="mb-3 text-xl font-semibold">{editing ? 'Edit reading' : 'Add reading'}</h2>
      {message && <p className="alert-success">{message}</p>}
      {error && (
        <p className="alert-error" role="alert">
          {getErrorMessage(error)}
        </p>
      )}
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="field">
          Date
          <input className="input" type="date" value={date} max={today()} onChange={(e) => setDate(e.target.value)} />
        </label>
        <label className="field">
          Time slot
          <select className="input" value={slot} onChange={(e) => setSlot(e.target.value as Slot)}>
            {Object.entries(SLOTS).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          Value (mg/dl)
          {/* A text input keeps what was typed, so "abc" is reported as invalid, not as empty. */}
          <input className="input" inputMode="numeric" value={value} onChange={(e) => setValue(e.target.value)} />
        </label>
      </div>
      <div className="flex gap-2">
        <button className="btn btn-primary" disabled={busy}>
          {editing ? 'Update' : 'Save'}
        </button>
        {editing && (
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}
