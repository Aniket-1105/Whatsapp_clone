// src/components/ChatItem.js
import React from "react";

function ChatItem({ chat, active, onClick }) {
  return (
    <div
      className={`chat-item ${active ? "active" : ""}`}
      onClick={onClick}
    >
      <div
        className="chat-avatar"
        style={{ backgroundColor: chat.avatarColor }}
      >
        {chat.name[0]}
      </div>

      <div className="chat-info">
        <div className="chat-top-row">
          <span className="chat-name">{chat.name}</span>
          <span className="chat-time">{chat.time}</span>
        </div>
        <div className="chat-bottom-row">
          <span className="chat-last-message">{chat.lastMessage}</span>
        </div>
      </div>
    </div>
  );
}

export default ChatItem;
