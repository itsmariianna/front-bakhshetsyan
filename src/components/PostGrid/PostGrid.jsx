import PostCard from '../PostCard/PostCard'
import './PostGrid.css'

export default function PostGrid({ posts, loading, onPostClick }) {
  return (
    <section className="post-grid-section">
      <div className="container">
        {loading ? (
          <div className="post-grid__loading">
            <div className="spinner" />
          </div>
        ) : posts.length === 0 ? (
          <div className="post-grid__empty">
            <p>No posts match your search.</p>
          </div>
        ) : (
          <div className="post-grid">
            {posts.map((post, index) => (
              <PostCard
                key={`${post.title}-${index}`}
                post={post}
                onClick={onPostClick}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
