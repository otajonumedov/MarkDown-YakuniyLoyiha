import { useState, useEffect } from 'react'
import Sidebar from './components/Sidebar'
import Editor from './components/Editor'
import Preview from './components/Preview'
import './App.css'

function App() {
  const [notes, setNotes] = useState([])
  const [activeNoteId, setActiveNoteId] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')

  // localStorage'dan yozuvlarni yuklash
  useEffect(() => {
    const savedNotes = localStorage.getItem('markdownNotes')
    if (savedNotes) {
      const parsedNotes = JSON.parse(savedNotes)
      setNotes(parsedNotes)
      if (parsedNotes.length > 0) {
        setActiveNoteId(parsedNotes[0].id)
      }
    }
  }, [])

  // Yozuvlar o'zgarganda localStorage'ga saqlash
  useEffect(() => {
    if (notes.length > 0 || localStorage.getItem('markdownNotes')) {
      localStorage.setItem('markdownNotes', JSON.stringify(notes))
    }
  }, [notes])

  // Yangi yozuv yaratish
  const createNote = () => {
    const newNote = {
      id: Date.now().toString(),
      title: 'Yangi yozuv',
      content: '',
      createdAt: new Date().toISOString()
    }
    setNotes([newNote, ...notes])
    setActiveNoteId(newNote.id)
  }

  // Yozuvni yangilash
  const updateNote = (id, updates) => {
    setNotes(notes.map(note => 
      note.id === id ? { ...note, ...updates } : note
    ))
  }

  // Yozuvni o'chirish
  const deleteNote = (id) => {
    const filteredNotes = notes.filter(note => note.id !== id)
    setNotes(filteredNotes)
    if (filteredNotes.length > 0) {
      setActiveNoteId(filteredNotes[0].id)
    } else {
      setActiveNoteId(null)
    }
  }

  // Faol yozuvni olish
  const activeNote = notes.find(note => note.id === activeNoteId)

  // Qidiruv bo'yicha yozuvlarni filtrlash
  const filteredNotes = notes.filter(note => {
    if (!searchQuery) return true
    const query = searchQuery.toLowerCase()
    return (
      note.title.toLowerCase().includes(query) ||
      note.content.toLowerCase().includes(query)
    )
  })

  return (
    <div className="app">
      <Sidebar
        notes={filteredNotes}
        activeNoteId={activeNoteId}
        searchQuery={searchQuery}
        onNoteSelect={setActiveNoteId}
        onNoteCreate={createNote}
        onSearchChange={setSearchQuery}
      />
      <div className="main-content">
        {activeNote ? (
          <>
            <Editor
              note={activeNote}
              onNoteUpdate={updateNote}
              onNoteDelete={deleteNote}
            />
            <Preview content={activeNote.content} />
          </>
        ) : (
          <div className="empty-state">
            <h2>Yozuv tanlang yoki yangi yozuv yarating</h2>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
