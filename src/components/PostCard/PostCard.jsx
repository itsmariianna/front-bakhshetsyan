import './PostCard.css'

export default function PostCard({ post, onClick }) {
  return (
    <article className="post-card" onClick={() => onClick(post)}>
      <div className="post-card__image-wrap">
        <img
          className="post-card__image"
          src={post.img}
          srcSet={`${post.img} 1x, ${post.img_2x} 2x`}
          alt={post.title}
          loading="lazy"
        />
      </div>
      <div className="post-card__body">
        {post.tags && (
          <span className="post-card__tag">{post.tags}</span>
        )}
        <h2 className="post-card__title">{post.title}</h2>
        <div className="post-card__meta">
          {post.autor && (
            <span className="post-card__author">{post.autor}</span>
          )}
          {post.autor && post.date && (
            <span className="post-card__sep">•</span>
          )}
          {post.date && (
            <span className="post-card__date">{post.date}</span>
          )}
          {post.views && (
            <>
              <span className="post-card__sep">•</span>
              <span className="post-card__views">{post.views} Views</span>
            </>
          )}
        </div>
        <p className="post-card__text">{post.text}</p>
      </div>
    </article>
  )
}
