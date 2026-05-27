import { useState, useEffect } from 'react'
import Header from './components/Header/Header'
import PostGrid from './components/PostGrid/PostGrid'
import PostModal from './components/PostModal/PostModal'
import './App.css'

function App() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedPost, setSelectedPost] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    fetch('https://cloud.codesupply.co/endpoint/react/data.json')
      .then((res) => res.json())
      .then((data) => {
        setPosts(data)
        setLoading(false)
      })
      .catch((err) => {
        console.error('Failed to fetch posts:', err)
        setLoading(false)
      })
  }, [])

  const filteredPosts = posts.filter((post) => {
    if (!searchQuery) return true
    const q = searchQuery.toLowerCase()
    return (
      post.title?.toLowerCase().includes(q) ||
      post.text?.toLowerCase().includes(q)
    )
  })

  return (
    <div className="app">
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      <main className="main">
        <PostGrid
          posts={filteredPosts}
          loading={loading}
          onPostClick={setSelectedPost}
        />
      </main>
{selectedPost && (
        <PostModal post={selectedPost} onClose={() => setSelectedPost(null)} />
      )}
    </div>
  )
}

export default App
