import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [title, setTitle] = useState('My React Page')

  useEffect(() => {
    document.title = title

    return () => {
      document.title = 'WebPro'
    }
  }, [title])

  return (
    <main className="container">
      <div className="card">
        <span className="tag">React useEffect</span>
        <h1>Page Title Sync</h1>
        <p>Change the text below to update your browser tab title.</p>

        <label htmlFor="title">Enter page title</label>
        <input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Type a title..."
        />

        <div className="preview">
          <span>Browser tab title</span>
          <h2>{title || 'Empty title'}</h2>
        </div>

        <p className="note">
          The useEffect hook updates document.title whenever the title changes.
          Cleanup resets it to "WebPro".
        </p>
      </div>
    </main>
  )
}

export default App
