import './App.css'
import { getRedditPosts } from './api/reddit'

function App() {
  return (
    <>
    <button onClick={() => getRedditPosts('space')}>Get Reddit Posts</button>
    </>
  )
}

export default App
