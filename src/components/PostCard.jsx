import { useState } from 'react';
import { deleteDoc, doc } from 'firebase/firestore';
import { db } from '../services/firebase';
import '../styles/global.css';

export default function PostCard({ post }) {
  const [expanded, setExpanded] = useState(false);


  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this article?')) {
      try {
        await deleteDoc(doc(db, 'posts', post.id));
        alert('Article deleted successfully!');
      } catch (error) {
        console.error('Error deleting article: ', error);
        alert('Failed to delete article. Please try again.');
      }
    }
  };

  return (
    <div className="post-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3>{post.title}</h3>
        <button className="delete-btn" onClick={handleDelete}>Delete</button>
      </div>

      <p><strong>Tags:</strong> {post.tags?.join(', ') || 'None'}</p>

      
      {expanded && (
        <div className="post-details">
          {post.description && <p>{post.description}</p>}
          {post.imageUrl && <img src={post.imageUrl} alt="Post visual" />}
        </div>
      )}

      <button
        className="expand-btn"
        onClick={() => setExpanded(!expanded)}
      >
        {expanded ? 'Collapse ▲' : 'Expand ▼'}
      </button>
    </div>
  );
}
