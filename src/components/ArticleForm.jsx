import { useState } from 'react'
import { createPost } from '../services/posts'
import ImageUploader from './ImageUploader'

export default function ArticleForm() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [tags, setTags] = useState('')
  const [imageFile, setImageFile] = useState(null)
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState(null)

  async function handleSubmit(e) {
    e.preventDefault()
    setBusy(true); setMsg(null)
    try {
      await createPost({ type:'article', title, description, tags, imageFile })
      setTitle(''); setDescription(''); setTags(''); setImageFile(null)
      setMsg('Article posted!')
    } catch (err) {
      console.error(err)
      setMsg('Failed to post article.')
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
          <input className="input" value={tags} onChange={e=>setTags(e.target.value)} placeholder="security, frontend" />
        </div>
      </div>

      <ImageUploader onFileSelected={setImageFile} />

      <div>
        <label>Content</label>
        <textarea rows="8" value={description} onChange={e=>setDescription(e.target.value)} />
      </div>

      <div className="flex space-between" style={{marginTop:8}}>
        <span className="small">Your article will appear with image (if uploaded).</span>
        <button disabled={busy}>{busy ? 'Posting…' : 'Post Article'}</button>
      </div>
      {msg && <div className="small">{msg}</div>}
    </form>
  )
}
