import ReactMarkdown from 'react-markdown'
import './Preview.css'

function Preview({ content }) {
  return (
    <div className="preview-container">
      <div className="preview-header">
        <h2>Ko'rinish</h2>
      </div>
      <div className="preview-content">
        {content ? (
          <ReactMarkdown>{content}</ReactMarkdown>
        ) : (
          <div className="preview-empty">
            <p>Yozuvni ko'rish uchun matn kiriting</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Preview

