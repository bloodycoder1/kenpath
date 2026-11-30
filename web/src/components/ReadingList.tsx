import type { Reading } from '../api/types'
import { SLOTS, formatDate } from './utils'

interface Props {
  readings: Reading[]
  onEdit: (reading: Reading) => void
  onDelete: (reading: Reading) => void
}

const cell = 'border-b border-slate-200 p-2 text-left dark:border-slate-800'

export default function ReadingList({ readings, onEdit, onDelete }: Props) {
  return (
    <section className="card">
      <h2 className="mb-3 text-xl font-semibold">All readings</h2>
      {readings.length === 0 ? (
        <p className="muted">No readings yet. Add your first one above.</p>
      ) : (
        <div className="max-h-105 overflow-auto">
          <table className="w-full text-sm">
            <thead>
              <tr>
                <th className={cell}>Date</th>
                <th className={cell}>Slot</th>
                <th className={cell}>mg/dl</th>
                <th className={cell}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {readings.map((reading) => (
                <tr key={reading.id}>
                  <td className={cell}>{formatDate(reading.date)}</td>
                  <td className={cell}>{SLOTS[reading.slot]}</td>
                  <td className={cell}>{reading.value}</td>
                  <td className={`${cell} whitespace-nowrap`}>
                    <button
                      className="btn btn-secondary mr-2"
                      onClick={() => {
                        onEdit(reading)
                        window.scrollTo({ top: 0, behavior: 'smooth' })
                      }}
                    >
                      Edit
                    </button>
                    <button className="btn btn-danger" onClick={() => onDelete(reading)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
