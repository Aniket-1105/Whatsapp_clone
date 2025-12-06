// src/components/MessageBubble.js
import React from "react";


function MessageBubble({ message }) {
  return (
    <div className={`message-row ${message.fromMe ? "from-me" : "from-them"}`}>
      <div className="message-bubble">
        <span className="message-text">{message.text}</span>
      </div>
    </div>
  );
}

export default MessageBubble;
