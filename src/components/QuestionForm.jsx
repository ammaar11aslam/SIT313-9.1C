import { useState } from 'react'
import { createPost } from '../services/posts'

export default function QuestionForm() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [tags, setTags] = useState('')
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState(null)

  async function handleSubmit(e) {
    e.preventDefault()
    setBusy(true); setMsg(null)
    try {
      await createPost({ type:'question', title, description, tags })
      setTitle(''); setDescription(''); setTags('')
      setMsg('Question posted!')
    } catch (err) {
      console.error(err)
      setMsg('Failed to post question.')
    } finally { setBusy(false) }
  }

  return (
    <form onSubmit={handleSubmit} className="row card">
      <div className="row">
        <div>
          <label>Title</label>
          <input className="input" value={title} onChange={e=>setTitle(e.target.value)} required />
        </div>
        <div>
          <label>Tags (comma separated)</label>
          <input className="input" value={tags} onChange={e=>setTags(e.target.value)} placeholder="react, hooks, firebase" />
        </div>
      </div>
      <div>
        <label>Description</label>
        <textarea rows="6" value={description} onChange={e=>setDescription(e.target.value)} />
      </div>
      <div className="flex space-between" style={{marginTop:8}}>
        <span className="small">Your question will show under “Find Question”.</span>
        <button disabled={busy}>{busy ? 'Posting…' : 'Post Question'}</button>
      </div>
      {msg && <div className="small">{msg}</div>}
    </form>
  )
}
