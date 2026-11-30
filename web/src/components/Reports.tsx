import { useState } from 'react'
import { getErrorMessage } from '../api/getErrorMessage'
import { useGetReportsQuery } from '../api/readingsApi'
import ReportSummary from './ReportSummary'
import { today } from './utils'

export default function Reports() {
  const [date, setDate] = useState(today())

  // currentData not gonna shows the reports of a previously selected date.

  const { currentData: reports, error } = useGetReportsQuery(date, { skip: !date })
  const message = !date ? 'Please choose a valid date.' : error ? getErrorMessage(error) : ''

  return (
    <section className="card">
      <h2 className="mb-3 text-xl font-semibold">Reports</h2>
      <label className="field">
        Selected date
        <input className="input" type="date" value={date} max={today()} onChange={(e) => setDate(e.target.value)} />
      </label>
      {message && (
        <p className="alert-error" role="alert">
          {message}
        </p>
      )}
      {date && reports && (
        <div className="grid gap-3 sm:grid-cols-3">
          <ReportSummary title="Daily" report={reports.daily} />
          <ReportSummary title="Month-to-date" report={reports.monthToDate} />
          <ReportSummary title="Previous month" report={reports.monthly} />
        </div>
      )}
    </section>
  )
}
