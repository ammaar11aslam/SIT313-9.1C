export default function Filters({ value, onChange }) {
  const v = value || {}
  return (
    <div className="card row">
      <div className="row cols-2">
        <div>
          <label>Title contains</label>
          <input
            className="input"
            value={v.titleQuery || ''}
            onChange={e=>onChange({...v, titleQuery:e.target.value})}
            placeholder="e.g., hooks"
          />
        </div>
        <div>
          <label>Tag contains</label>
          <input
            className="input"
            value={v.tagQuery || ''}
            onChange={e=>onChange({...v, tagQuery:e.target.value})}
            placeholder="e.g., react"
          />
        </div>
      </div>
      <div className="row cols-2">
        <div>
          <label>From date</label>
          <input
            className="input"
            type="date"
            value={v.fromDate || ''}
            onChange={e=>onChange({...v, fromDate:e.target.value})}
          />
        </div>
        <div>
          <label>To date</label>
          <input
            className="input"
            type="date"
            value={v.toDate || ''}
            onChange={e=>onChange({...v, toDate:e.target.value})}
          />
        </div>
      </div>
      <div className="flex space-between">
        <label className="flex" style={{gap:8}}>
          <input
            type="checkbox"
            checked={!!v.onlyQuestions}
            onChange={e=>onChange({...v, onlyQuestions:e.target.checked})}
          />
          Only questions
        </label>
        <button className="ghost" onClick={() => onChange({})} type="button">Clear filters</button>
      </div>
    </div>
  )
}
