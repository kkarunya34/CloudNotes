
import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [notes, setNotes] = useState([])
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [category, setCategory] = useState('Personal')
  const [searchTerm, setSearchTerm] = useState('')
  const [filterCategory, setFilterCategory] = useState('All')
  const [loading, setLoading] = useState(true)
const [saving, setSaving] = useState(false)
const [message, setMessage] = useState('')
const [error, setError] = useState('')

  const API_URL = 'http://localhost:5000/api/notes'
  const formatDate = (date) => {
  return new Date(date).toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

  useEffect(() => {
  fetch(API_URL)
    .then((res) => {
      if (!res.ok) throw new Error('Failed to fetch notes')
      return res.json()
    })
    .then((data) => {
      setNotes(data)
    })
    .catch((err) => {
      console.error('Error:', err)
      setError('Unable to load notes. Please try again.')
    })
    .finally(() => {
      setLoading(false)
    })
}, [])

  
const addNote = async (e) => {
  e.preventDefault()

  if (!title.trim() || !content.trim()) {
    alert('Please enter title and content')
    return
  }

  setSaving(true)
  setMessage('')
  setError('')

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ title, content, category }),
    })

    if (!response.ok) throw new Error('Could not save note')

    const newNote = await response.json()

    setNotes((prev) => [...prev, newNote])

    setTitle('')
    setContent('')
    setCategory('Personal')

    setMessage('Note added successfully!')

  } catch (error) {
    console.error(error)
    setError('Failed to save note. Please try again.')

  } finally {
    setSaving(false)
  }
}


  
const editNote = async (note) => {
  const newTitle = prompt('Enter new title:', note.title)
  if (newTitle === null) return

  const newContent = prompt('Enter new content:', note.content)
  if (newContent === null) return

  if (!newTitle.trim() || !newContent.trim()) {
    alert('Please enter title and content')
    return
  }

  setMessage('')
  setError('')

  try {
    const response = await fetch(`${API_URL}/${note._id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        title: newTitle,
        content: newContent,
      }),
    })

    if (!response.ok) throw new Error('Update failed')

    const updatedNote = await response.json()

    setNotes((prev) =>
      prev.map((item) =>
        item._id === note._id ? updatedNote : item
      )
    )

    setMessage('Note updated successfully!')

  } catch (error) {
    console.error(error)
    setError('Failed to update note. Please try again.')
  }
}


  
const deleteNote = async (id) => {
  if (!window.confirm('Are you sure you want to delete this note?')) {
    return
  }

  setMessage('')
  setError('')

  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
    })

    if (!response.ok) throw new Error('Delete failed')

    setNotes((prev) => prev.filter((note) => note._id !== id))

    setMessage('Note deleted successfully!')

  } catch (error) {
    console.error(error)
    setError('Failed to delete note. Please try again.')
  }
}


  const filteredNotes = notes.filter((note) => {
    const matchesSearch =
      note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.content.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesCategory =
      filterCategory === 'All' || note.category === filterCategory

    return matchesSearch && matchesCategory
  })

  return (
    <div className="app-container">

      <header className="header">
        <h1>CloudNote</h1>
        <p>Your personal space for ideas and notes</p>
      </header>

      <section className="note-form-section">
        <h2>Create a New Note</h2>
         {message && <p className="success-message">{message}</p>}

{error && <p className="error-message">{error}</p>}
        <form onSubmit={addNote}>
          <input
            type="text"
            placeholder="Enter note title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <textarea
            placeholder="Write your note here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="Personal">Personal</option>
            <option value="Study">Study</option>
            <option value="Work">Work</option>
            <option value="Other">Other</option>
          </select>

          <button type="submit" disabled={saving}>
  {saving ? 'Saving...' : '+ Add Note'}
</button>
        </form>
      </section>

      <section className="notes-section">
        <h2>Your Notes ({filteredNotes.length})</h2>

        <div className="filter-section">
          <input
            type="text"
            placeholder="Search your notes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Personal">Personal</option>
            <option value="Study">Study</option>
            <option value="Work">Work</option>
            <option value="Other">Other</option>
          </select>
        </div>

        
{loading ? (
  <p className="loading-message">Loading notes...</p>
) : filteredNotes.length === 0 ? (
  <p className="empty-message">No matching notes found!</p>
) : (
  <div className="notes-grid">
    {filteredNotes.map((note) => (
      <div className="note-card" key={note._id}>
        <span className="note-category">
          {note.category}
        </span>

        <h3>{note.title}</h3>
        <p>{note.content}</p>

        <p className="note-date">
          Created: {formatDate(note.createdAt)}
        </p>

        {note.updatedAt !== note.createdAt && (
          <p className="note-date">
            Last Updated: {formatDate(note.updatedAt)}
          </p>
        )}

        <div className="note-actions">
          <button
            className="edit-btn"
            onClick={() => editNote(note)}
          >
            Edit
          </button>

          <button
            className="delete-btn"
            onClick={() => deleteNote(note._id)}
          >
            Delete
          </button>
        </div>
      </div>
    ))}
  </div>
)}

      </section>

    </div>
  )
}

export default App
