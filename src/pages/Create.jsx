import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Create.css'

function Create() {
  const [note, setNote] = useState({
    title: '',
    content: '',
    category: 'personal'
  })
  const navigate = useNavigate()

  const handleChange = (e) => {
    setNote({
      ...note,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (note.title.trim() && note.content.trim()) {
      const savedNotes = JSON.parse(localStorage.getItem('smart-notes') || '[]')
      const newNote = {
        ...note,
        id: Date.now(),
        createdAt: new Date().toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        })
      }
      savedNotes.unshift(newNote)
      localStorage.setItem('smart-notes', JSON.stringify(savedNotes))
      
      alert('Note created successfully!')
      setNote({
        title: '',
        content: '',
        category: 'personal'
      })
      navigate('/notes')
    } else {
      alert('Please fill in both title and content!')
    }
  }

  return (
    <div className="create">
      <div className="container">
        <div className="create-header">
          <h1>Create New Note</h1>
          <p>Capture your thoughts, ideas, and important information</p>
        </div>

        <form className="create-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Note Title</label>
            <input
              type="text"
              id="title"
              name="title"
              value={note.title}
              onChange={handleChange}
              placeholder="Enter a descriptive title..."
              maxLength="100"
            />
            <div className="char-count">{note.title.length}/100</div>
          </div>

          <div className="form-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              name="category"
              value={note.category}
              onChange={handleChange}
            >
              <option value="personal">Personal</option>
              <option value="work">Work</option>
              <option value="ideas">Ideas</option>
              <option value="study">Study</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="content">Note Content</label>
            <textarea
              id="content"
              name="content"
              value={note.content}
              onChange={handleChange}
              placeholder="Write your note here... You can include details, lists, or any important information."
              rows="12"
            ></textarea>
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={() => navigate('/notes')}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Create Note
            </button>
          </div>
        </form>

        <div className="create-tips">
          <h3>💡 Tips for Great Notes</h3>
          <ul>
            <li>Use clear and descriptive titles</li>
            <li>Organize content with bullet points or numbering</li>
            <li>Include relevant dates and deadlines</li>
            <li>Use categories to keep similar notes together</li>
            <li>Keep notes concise but informative</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Create