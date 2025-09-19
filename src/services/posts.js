// src/services/posts.js
import {
  addDoc, collection, serverTimestamp, onSnapshot,
  query, orderBy, deleteDoc, doc
} from 'firebase/firestore'
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage'
import { v4 as uuid } from 'uuid'
import { db, storage } from './firebase'

const POSTS = 'posts'

export function listenPosts(callback) {
  const q = query(collection(db, POSTS), orderBy('createdAt', 'desc'))
  return onSnapshot(q, (snap) => {
    const data = snap.docs.map(d => ({ id: d.id, ...d.data() }))
    callback(data)
  })
}

export async function createPost({ type, title, description, tags, imageFile }) {
  let imageUrl = null
  let imageDataUrl = null

  try {
    if (imageFile) {
      try {
        const fileId = uuid()
        const safeName = imageFile.name.replace(/[^\w.-]/g, '_')
        const storageRef = ref(storage, `post-images/${fileId}-${safeName}`)
        const metadata = { contentType: imageFile.type || 'application/octet-stream' }
        await uploadBytes(storageRef, imageFile, metadata)
        imageUrl = await getDownloadURL(storageRef)
      } catch (storageErr) {
        imageDataUrl = await fileToDataUrl(imageFile)
        console.warn('Storage upload failed; using data URL fallback:', storageErr)
      }
    }

    const payload = {
      type,
      title,
      description,
      tags: sanitizeTags(tags),
      imageUrl,       
      imageDataUrl,   
      published: true,
      createdAt: serverTimestamp(),
    }

    const docRef = await addDoc(collection(db, POSTS), payload)
    return { id: docRef.id, ...payload }
  } catch (fatal) {
    console.error('createPost failed:', fatal)
    throw fatal
  }
}

export async function deletePost(id) {
  await deleteDoc(doc(db, POSTS, id))
}

export function sanitizeTags(input) {
  if (!input) return []
  if (Array.isArray(input)) return input.map(s => s.trim()).filter(Boolean)
  return String(input).split(',').map(s => s.trim()).filter(Boolean)
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}
