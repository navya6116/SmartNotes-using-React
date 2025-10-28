import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './Notes.css'

function Notes() {
  const [notes, setNotes] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [filterCategory, setFilterCategory] = useState('all')

  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem('smart-notes') || '[]')
    setNotes(savedNotes)
  }, [])

  const deleteNote = (id) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      const updatedNotes = notes.filter(note => note.id !== id)
      setNotes(updatedNotes)
      localStorage.setItem('smart-notes', JSON.stringify(updatedNotes))
    }
  }

  const filteredNotes = notes.filter(note => {
    const matchesSearch = note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         note.content.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = filterCategory === 'all' || note.category === filterCategory
    return matchesSearch && matchesCategory
  })

  const categories = ['all', 'personal', 'work', 'ideas', 'study', 'other']

  return (
    <div className="notes">
      <div className="container">
        <div className="notes-header">
          <h1>My Notes</h1>
          <p>Manage and organize all your notes in one place</p>
        </div>

        <div className="notes-controls">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search notes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <span className="search-icon">🔍</span>
          </div>
          
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="category-filter"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category === 'all' ? 'All Categories' : category.charAt(0).toUpperCase() + category.slice(1)}
              </option>
            ))}
          </select>

          <Link to="/create" className="btn btn-primary">
            + New Note
          </Link>
        </div>

        <div className="notes-stats">
          <div className="stat-card">
            <h3>Total Notes</h3>
            <p className="stat-number">{notes.length}</p>
          </div>
          <div className="stat-card">
            <h3>Filtered</h3>
            <p className="stat-number">{filteredNotes.length}</p>
          </div>
        </div>

        <div className="notes-grid">
          {filteredNotes.map(note => (
            <div key={note.id} className="note-card">
              <div className="note-header">
                <h3>{note.title}</h3>
                <span className={`note-category ${note.category}`}>
                  {note.category}
                </span>
              </div>
              <p className="note-content">
                {note.content.length > 150 ? note.content.substring(0, 150) + '...' : note.content}
              </p>
              <div className="note-footer">
                <span className="note-date">{note.createdAt}</span>
                <div className="note-actions">
                  <button 
                    onClick={() => deleteNote(note.id)}
                    className="btn-delete"
                    title="Delete note"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredNotes.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">📝</div>
            <h3>No notes found</h3>
            <p>
              {notes.length === 0 
                ? "You haven't created any notes yet. Start by creating your first note!"
                : "No notes match your search criteria. Try adjusting your filters."
              }
            </p>
            <Link to="/create" className="btn btn-primary">
              Create Your First Note
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

export default Notes