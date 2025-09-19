import { useState } from 'react'

export default function ImageUploader({ onFileSelected }) {
  const [preview, setPreview] = useState(null)
  const [, setFile] = useState(null)


  function handleChange(e) {
    const f = e.target.files?.[0]
    setFile(f || null)
    if (f) {
      const url = URL.createObjectURL(f)
      setPreview(url)
      onFileSelected?.(f)
    } else {
      setPreview(null)
      onFileSelected?.(null)
    }
  }

  return (
    <div className="row">
      <div>
        <label>Article Image (optional)</label>
        <input className="input" type="file" accept="image/*" onChange={handleChange} />
        {preview && (
          <div className="card" style={{marginTop:12}}>
            <img src={preview} alt="preview" style={{maxWidth:'100%', borderRadius:10}} />
          </div>
        )}
      </div>
    </div>
  )
}
