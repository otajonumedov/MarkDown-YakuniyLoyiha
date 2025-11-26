import { FiPlus, FiSearch } from 'react-icons/fi'
import './Sidebar.css'

function Sidebar({ notes, activeNoteId, searchQuery, onNoteSelect, onNoteCreate, onSearchChange }) {
  // Yozuv sarlavhasini olish (birinchi qator yoki "Yangi yozuv")
  const getNoteTitle = (note) => {
    if (note.title && note.title !== 'Yangi yozuv') {
      return note.title
    }
    const firstLine = note.content.split('\n')[0].trim()
    return firstLine || 'Yangi yozuv'
  }

  // Sana formatlash
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('uz-UZ', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h1 className="sidebar-title">Markdown Yozuvlar</h1>
        <button className="btn-create" onClick={onNoteCreate}>
          <FiPlus /> Yangi yozuv
        </button>
      </div>
      
      <div className="search-container">
        <FiSearch className="search-icon" />
        <input
          type="text"
          className="search-input"
          placeholder="Qidirish..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="notes-list">
        {notes.length === 0 ? (
          <div className="empty-notes">
            <p>Yozuvlar topilmadi</p>
          </div>
        ) : (
          notes.map(note => (
            <div
              key={note.id}
              className={`note-item ${note.id === activeNoteId ? 'active' : ''}`}
              onClick={() => onNoteSelect(note.id)}
            >
              <h3 className="note-title">{getNoteTitle(note)}</h3>
              <p className="note-date">{formatDate(note.createdAt)}</p>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Sidebar

