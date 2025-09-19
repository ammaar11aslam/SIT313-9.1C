import { useState } from 'react'
import PostTypeToggle from '../components/PostTypeToggle'
import QuestionForm from '../components/QuestionForm'
import ArticleForm from '../components/ArticleForm'

export default function NewPostPage() {
  const [type, setType] = useState('question')

  return (
    <div className="row" style={{gap:16}}>
      <div className="card">
        <h2 style={{marginTop:0}}>New Post</h2>
        <p className="small">Choose a post type. Components render conditionally based on this selection.</p>
        <PostTypeToggle value={type} onChange={setType} />
      </div>

      {type === 'question' ? <QuestionForm /> : <ArticleForm />}
    </div>
  )
}
