import { useState, useEffect, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getMessages, sendMessage } from '../features/messages/messageSlice'

function MessageThread({ matchId, currentUserId }) {
  const [text, setText] = useState('')
  const [initialLoad, setInitialLoad] = useState(true)
  const dispatch = useDispatch()
  const { messagesByMatch } = useSelector((state) => state.messages)
  const messages = messagesByMatch[matchId] || []
  const listRef = useRef(null)
  const prevLengthRef = useRef(0)

  // Initial fetch + poll every 3 seconds
  useEffect(() => {
    dispatch(getMessages(matchId)).then(() => setInitialLoad(false))

    const interval = setInterval(() => {
      dispatch(getMessages(matchId))
    }, 3000)

    return () => clearInterval(interval)
  }, [matchId, dispatch])

  // Only scroll the message list when new messages arrive
  useEffect(() => {
    if (messages.length > prevLengthRef.current) {
      if (listRef.current) {
        listRef.current.scrollTop = listRef.current.scrollHeight
      }
      prevLengthRef.current = messages.length
    }
  }, [messages])

  const onSend = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    dispatch(sendMessage({ matchId, content: text.trim() }))
    setText('')
  }

  return (
    <div className="message-thread">
      <div className="message-list" ref={listRef}>
        {initialLoad ? (
          <p className="empty-state">Loading...</p>
        ) : messages.length === 0 ? (
          <p className="empty-state">No messages yet. Say hello!</p>
        ) : (
          messages.map((msg) => {
            const mine = msg.sender._id === currentUserId
            return (
              <div key={msg._id} className={`message-bubble ${mine ? 'mine' : 'theirs'}`}>
                {!mine && <span className="msg-sender">{msg.sender.name}</span>}
                <p className="msg-content">{msg.content}</p>
                <span className="msg-time">
                  {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            )
          })
        )}
      </div>
      <form className="message-input-row" onSubmit={onSend}>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a message..."
          autoFocus
        />
        <button type="submit" className="btn btn-primary" disabled={!text.trim()}>
          Send
        </button>
      </form>
    </div>
  )
}

export default MessageThread
