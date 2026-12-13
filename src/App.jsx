import React, { useState } from 'react'

const suggestions = [
  { icon: '✦', title: 'Help me brainstorm', prompt: 'Help me brainstorm ideas for a creative project.' },
  { icon: '⌘', title: 'Explain something', prompt: 'Explain how the internet works in simple terms.' },
  { icon: '↗', title: 'Write something', prompt: 'Help me write a friendly introduction email.' },
]

function AssistantMark({ small = false }) {
  return (
    <div className={`assistant-mark${small ? ' assistant-mark-small' : ''}`} aria-hidden="true">
      <span>✦</span>
    </div>
  )
}

function getReply(message) {
  const topic = message.trim().replace(/[.!?]+$/, '')
  return `That sounds like a great place to start. I’m a local demo, so I can’t generate a live answer about “${topic}” yet. Connect an AI API to make this chat respond with real answers.`
}

export default function App() {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')

  function sendMessage(value = input) {
    const text = value.trim()
    if (!text) return

    setMessages((current) => [...current, { role: 'user', text }])
    setInput('')
    window.setTimeout(() => {
      setMessages((current) => [...current, { role: 'assistant', text: getReply(text) }])
    }, 350)
  }

  function startNewChat() {
    setMessages([])
    setInput('')
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="/" aria-label="Orbit home">
          <span className="brand-icon"><AssistantMark small /></span>
          <span>orbit<span className="brand-period">.</span></span>
        </a>

        <button className="new-chat-button" onClick={startNewChat}>
          <span aria-hidden="true">＋</span>
          New chat
          <span className="shortcut">⌘ K</span>
        </button>

        <div className="sidebar-section">
          <p className="section-label">YOUR SPACE</p>
          <button className="history-item" onClick={startNewChat}>
            <span className="history-dot" />
            <span>{messages.length ? 'A fresh perspective' : 'Getting started'}</span>
          </button>
        </div>

        <div className="sidebar-bottom">
          <div className="plan-card">
            <div className="plan-icon">✧</div>
            <div>
              <strong>Your ideas, in orbit</strong>
              <p>A little space to think bigger.</p>
            </div>
          </div>
          <button className="profile-button">
            <span className="profile-avatar">Y</span>
            <span className="profile-name">Your workspace</span>
            <span className="more-icon" aria-hidden="true">···</span>
          </button>
        </div>
      </aside>

      <main className="chat-panel">
        <header className="topbar">
          <div className="mobile-brand"><AssistantMark small /> <span>orbit<span className="brand-period">.</span></span></div>
          <div className="model-picker"><span className="status-dot" /> Orbit Assistant <span className="chevron">⌄</span></div>
          <button className="share-button" onClick={() => navigator.clipboard?.writeText(window.location.href)}>
            <span aria-hidden="true">↗</span> Share
          </button>
        </header>

        <section className={`conversation${messages.length ? ' has-messages' : ''}`}>
          {messages.length === 0 ? (
            <div className="welcome">
              <div className="welcome-mark"><AssistantMark /></div>
              <p className="eyebrow">A LITTLE SPACE TO THINK</p>
              <h1>What’s on your mind<span>?</span></h1>
              <p className="welcome-copy">Ask a question, explore an idea, or just see where the conversation takes you.</p>

              <div className="suggestion-grid">
                {suggestions.map((suggestion) => (
                  <button
                    className="suggestion-card"
                    key={suggestion.title}
                    onClick={() => sendMessage(suggestion.prompt)}
                  >
                    <span className="suggestion-icon">{suggestion.icon}</span>
                    <span>{suggestion.title}</span>
                    <span className="card-arrow" aria-hidden="true">↗</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="message-list" aria-live="polite">
              {messages.map((message, index) => (
                <article className={`message message-${message.role}`} key={`${message.role}-${index}`}>
                  {message.role === 'assistant' && <AssistantMark small />}
                  <p>{message.text}</p>
                </article>
              ))}
            </div>
          )}
        </section>

        <div className="composer-wrap">
          <form
            className="composer"
            onSubmit={(event) => {
              event.preventDefault()
              sendMessage()
            }}
          >
            <textarea
              aria-label="Message Orbit"
              placeholder="Message Orbit..."
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' && !event.shiftKey) {
                  event.preventDefault()
                  sendMessage()
                }
              }}
              rows={1}
            />
            <div className="composer-tools">
              <span className="composer-hint">Shift + Enter for a new line</span>
              <button className="send-button" type="submit" disabled={!input.trim()} aria-label="Send message">
                <span aria-hidden="true">↑</span>
              </button>
            </div>
          </form>
          <p className="disclaimer">Orbit is a simple demo. Connect an AI provider for real responses.</p>
        </div>
      </main>
    </div>
  )
}
