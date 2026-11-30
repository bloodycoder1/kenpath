import type { Summary } from '../api/types'
import { SLOTS, formatDate } from './utils'

export default function ReportSummary({ title, report }: { title: string; report: Summary }) {
  const range =
    report.from === report.to
      ? formatDate(report.from)
      : `${formatDate(report.from)} || ${formatDate(report.to)}`

  return (
    <div className="rounded-md border border-slate-200 p-3 dark:border-slate-800">
      <h3 className="font-semibold">{title}</h3>
      <p className="muted mb-2">{range}</p>
      {report.count === 0 ? (
        <p>No readings for this period yet.</p>
      ) : (
        <ul>
          <li>Highest: <b>{report.highest}</b></li>
          <li>Lowest: <b>{report.lowest}</b></li>
          <li>Average: <b>{report.average?.toFixed(1)}</b></li>
          <li>Readings: <b>{report.count}</b></li>
        </ul>
      )}
      {report.readings && report.readings.length > 0 && (
        <ul className="mt-2 border-t border-slate-200 pt-2 text-sm dark:border-slate-800">
          {report.readings.map((r) => (
            <li key={r.id}>
              {SLOTS[r.slot]}: <b>{r.value}</b>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
