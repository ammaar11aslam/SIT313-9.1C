export default function PostTypeToggle({ value, onChange }) {
  return (
    <div className="flex" role="group" aria-label="Post type">
      <label className="flex" style={{gap:8}}>
        <input
          type="radio"
          checked={value === 'question'}
          onChange={() => onChange('question')}
        />
        Question
      </label>
      <label className="flex" style={{gap:8}}>
        <input
          type="radio"
          checked={value === 'article'}
          onChange={() => onChange('article')}
        />
        Article
      </label>
    </div>
  )
}
