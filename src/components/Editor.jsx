import { useState, useEffect, useRef } from 'react'
import { FiTrash2 } from 'react-icons/fi'
import './Editor.css'

function Editor({ note, onNoteUpdate, onNoteDelete }) {
  const [content, setContent] = useState(note.content)
  const [title, setTitle] = useState(note.title)
  const timeoutRef = useRef(null)

  // Yozuv o'zgarganda state'ni yangilash
  useEffect(() => {
    setContent(note.content)
    setTitle(note.title)
  }, [note.id])

  // Matn o'zgarganda yangilash (debounce bilan)
  useEffect(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
    
    timeoutRef.current = setTimeout(() => {
      const firstLine = content.split('\n')[0].trim()
      const newTitle = firstLine || 'Yangi yozuv'
      onNoteUpdate(note.id, { content, title: newTitle })
    }, 300)
    
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [content, note.id, onNoteUpdate])

  // Matn o'zgarganda
  const handleContentChange = (e) => {
    const newContent = e.target.value
    setContent(newContent)
    
    // Sarlavhani birinchi qatordan olish
    const firstLine = newContent.split('\n')[0].trim()
    const newTitle = firstLine || 'Yangi yozuv'
    
    if (newTitle !== title) {
      setTitle(newTitle)
    }
  }

  // O'chirish tugmasi
  const handleDelete = () => {
    if (window.confirm('Bu yozuvni o\'chirishni xohlaysizmi?')) {
      onNoteDelete(note.id)
    }
  }

  return (
    <div className="editor-container">
      <div className="editor-header">
        <h2 className="editor-title">{title}</h2>
        <button className="btn-delete" onClick={handleDelete}>
          <FiTrash2 /> O'chirish
        </button>
      </div>
      <textarea
        className="editor-textarea"
        value={content}
        onChange={handleContentChange}
        placeholder="Markdown formatida yozing..."
      />
    </div>
  )
}

export default Editor

