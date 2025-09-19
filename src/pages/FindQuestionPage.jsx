import { useState } from 'react';
import Filters from '../components/Filters';
import QuestionCard from '../components/QuestionCard';
import PostCard from '../components/PostCard';
import usePosts from '../hooks/usePosts';

export default function FindQuestionPage() {
  const [filters, setFilters] = useState({ q: "", type: "all", tag: "" });
  const { posts } = usePosts(filters);

  return (
    <div className="row" style={{ gap: 16 }}>
      <h2 style={{ margin: '0 0 8px 0' }}>Browse</h2>

      {/* Search input */}
      <input
        className="input"
        placeholder="Search by title or description…"
        value={filters.q}
        onChange={(e) => setFilters({ ...filters, q: e.target.value })}
      />

      {/* Any existing filters UI you already have */}
      <Filters value={filters} onChange={setFilters} />

      {/* Results */}
      <div className="row" style={{ gap: 12 }}>
        {posts.map((p) =>
          p.type === 'question'
            ? <QuestionCard key={p.id} post={p} />
            : <PostCard key={p.id} post={p} />
        )}
        {posts.length === 0 && <div className="card small">No published posts match your filters.</div>}
      </div>
    </div>
  );
}