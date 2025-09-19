import { useState } from 'react'
import dayjs from 'dayjs'
import { deletePost } from '../services/posts'

export default function QuestionCard({ post }) {
  const [open, setOpen] = useState(false)
  const created = post.createdAt?.toDate?.() || new Date()
  return (
    
    <div className="card">
      <div className="flex space-between">
        <div className="flex" style={{gap:8, alignItems:'center'}}>
          <strong>{post.title}</strong>
          <span className="badge">{post.type}</span>
        </div>
        <div className="small">{dayjs(created).format('YYYY-MM-DD HH:mm')}</div>
      </div>
      <div style={{marginTop:6}} className="small">
        {(post.tags || []).map(t => <span key={t} className="badge" style={{marginRight:6}}>{t}</span>)}
      </div>
      {(post.imageUrl || post.imageDataUrl) && (
  <div style={{marginTop:10}}>
    <img
      src={post.imageUrl || post.imageDataUrl}
      alt="article"
      style={{maxWidth:'100%', borderRadius:10}}
    />
  </div>
)}

      <p style={{marginTop:10}}>
        {open ? post.description : (post.description || '').slice(0, 160) + ((post.description || '').length > 160 ? '…' : '')}
      </p>
      <div className="flex" style={{gap:8}}>
        <button className="ghost" onClick={() => setOpen(o => !o)}>{open ? 'Collapse' : 'Expand'}</button>
        <button className="ghost" onClick={() => deletePost(post.id)}>Delete</button>
      </div>
    </div>
  )
}
