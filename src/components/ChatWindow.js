// src/components/ChatWindow.js
import React, { useState, useEffect } from "react";
import { FiPaperclip, FiSend } from "react-icons/fi";
import MessageBubble from "./MessageBubble";

/**
 * ChatWindow — NO TIMESTAMPS, NO AUTO-SCROLL
 */
function ChatWindow({ chat }) {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState(chat ? chat.messages : []);

  // Update messages when switching chats
  useEffect(() => {
    setMessages(chat ? chat.messages : []);
  }, [chat]);

  if (!chat) {
    return (
      <div className="chat-window empty">
        <div className="empty-state">
          <h2>WhatsApp Clone</h2>
          <p>Select a chat from the left to see messages.</p>
        </div>
      </div>
    );
  }

  const handleSend = () => {
    if (!input.trim()) return;

    const newMsg = {
      id: messages.length + 1,
      fromMe: true,
      text: input.trim()
      // NO TIME
    };

    setMessages((prev) => [...prev, newMsg]);
    setInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSend();
  };

  return (
    <div className="chat-window">
      {/* mini chat header */}
      <div className="mini-chat-header">
        <div
          className="chat-avatar"
          style={{ backgroundColor: chat.avatarColor }}
        >
          {chat.name[0]}
        </div>
        <div>
          <div className="chat-name">{chat.name}</div>
          <div className="chat-status">online</div>
        </div>
      </div>

      {/* messages */}
      <div className="chat-messages">
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}
      </div>

      {/* input */}
      <div className="chat-input-area">
        <button className="icon-button" type="button">
          <FiPaperclip />
        </button>

        <input
          type="text"
          placeholder="Type a message"
          className="chat-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />

        <button
          className="icon-button send-button"
          type="button"
          onClick={handleSend}
        >
          <FiSend />
        </button>
      </div>
    </div>
  );
}

export default ChatWindow;
