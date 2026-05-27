import { useEffect } from 'react'
import './PostModal.css'

export default function PostModal({ post, onClose }) {
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [onClose])

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <div className="modal__inner">
          {post.img && (
            <div className="modal__image-wrap">
              <img
                className="modal__image"
                src={post.img}
                srcSet={`${post.img} 1x, ${post.img_2x} 2x`}
                alt={post.title}
              />
            </div>
          )}

        <div className="modal__body">
          {post.tags && (
            <span className="modal__category">{post.tags}</span>
          )}
          <div className="modal__meta">
            {post.autor && (
              <span className="modal__meta-item">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
                </svg>
                {post.autor}
              </span>
            )}
            {post.date && (
              <span className="modal__meta-item">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 3h-1V1h-2v2H8V1H6v2H5C3.9 3 3 3.9 3 5v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11z" />
                </svg>
                {post.date}
              </span>
            )}
            {post.views && (
              <span className="modal__meta-item">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 4.5C7 4.5 2.7 7.6 1 12c1.7 4.4 6 7.5 11 7.5s9.3-3.1 11-7.5C21.3 7.6 17 4.5 12 4.5zm0 12.5c-2.8 0-5-2.2-5-5s2.2-5 5-5 5 2.2 5 5-2.2 5-5 5zm0-8c-1.7 0-3 1.3-3 3s1.3 3 3 3 3-1.3 3-3-1.3-3-3-3z" />
                </svg>
                {post.views} views
              </span>
            )}
          </div>

          <h2 className="modal__title" id="modal-title">{post.title}</h2>
          <p className="modal__text">{post.text}</p>

          <button className="modal__close-btn" onClick={onClose}>
            Close
          </button>
        </div>
        </div>
      </div>
    </div>
  )
}
