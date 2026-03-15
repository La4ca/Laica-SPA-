import { useState } from 'react'
import './Contact.css'

function Contact() {
  const [copied, setCopied] = useState(false)

  const email = 'laicabatana@email.com'

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const contacts = [
    {
      id: 'email',
      icon: '📧',
      label: 'Email',
      value: email,
      link: `mailto:${email}`,
      color: '#f472b6',
      btnText: 'Send Email',
    },
    {
      id: 'github',
      icon: '🧑‍💻',
      label: 'GitHub',
      value: 'github.com/laica',
      link: 'https://github.com',
      color: '#a855f7',
      btnText: 'Visit GitHub',
    },
    {
      id: 'facebook',
      icon: '🌐',
      label: 'Facebook',
      value: 'facebook.com/laica',
      link: 'https://facebook.com',
      color: '#3b82f6',
      btnText: 'Visit Facebook',
    },
  ]

  return (
    <div className="contact-page">
      <div className="contact-header">
        <h1 className="page-title">Contact Me</h1>
        <p className="page-subtitle">Let's connect! Feel free to reach out anytime 💖</p>
      </div>

      <div className="contact-container">
        <div className="contact-cards">
          {contacts.map((contact) => (
            <div key={contact.id} className="contact-card" style={{ '--accent': contact.color }}>
              <div className="contact-icon-wrap" style={{ background: contact.color + '20', border: `2px solid ${contact.color}40` }}>
                <span className="contact-icon">{contact.icon}</span>
              </div>
              <div className="contact-info">
                <span className="contact-label">{contact.label}</span>
                <span className="contact-value">{contact.value}</span>
              </div>
              <a
                href={contact.link}
                target="_blank"
                rel="noreferrer"
                className="contact-btn"
                style={{ background: contact.color }}
              >
                {contact.btnText} →
              </a>
            </div>
          ))}
        </div>

        <div className="message-box">
          <div className="message-header">
            <h3>Say Hello! </h3>
            <p>Copy my email and send me a message anytime!</p>
          </div>

          <div className="email-copy-box">
            <span className="email-display">📧 {email}</span>
            <button
              className={`copy-btn ${copied ? 'copied' : ''}`}
              onClick={handleCopyEmail}
            >
              {copied ? 'Copied!' : '📋 Copy'}
            </button>
          </div>

          <div className="availability-badge">
            <span className="dot"></span>
            <span>Available for collaboration & projects!</span>
          </div>

          <div className="social-quick">
            <p>Quick Links:</p>
            <div className="social-icons">
              <a href="mailto:laica@email.com" className="social-icon" title="Email">📧</a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="social-icon" title="GitHub">🧑‍💻</a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="social-icon" title="Facebook">🌐</a>
            </div>
          </div>

          <div className="quote-box">
            <p>Code is like humor. When you have to explain it, it's bad. 🤪</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
