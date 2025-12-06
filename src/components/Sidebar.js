// src/components/Sidebar.js
import React from "react";
import { FiMoreVertical, FiSearch } from "react-icons/fi";
import ChatItem from "./ChatItem";

function Sidebar({ chats, activeChatId, onSelectChat }) {
  return (
    <aside className="sidebar">
      {/* Top user avatar bar (WhatsApp style) */}
      <div className="sidebar-header">
        <div className="user-avatar">A</div>
        <div className="sidebar-actions">
          <FiMoreVertical />
        </div>
      </div>

      {/* Search bar */}
      <div className="sidebar-search">
        <div className="search-input-wrapper">
          <FiSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search or start a new chat"
            className="search-input"
          />
        </div>
      </div>

      {/* Chat list */}
      <div className="sidebar-chats">
        {chats.map((chat) => (
          <ChatItem
            key={chat.id}
            chat={chat}
            active={chat.id === activeChatId}
            onClick={() => onSelectChat(chat.id)}
          />
        ))}
      </div>
    </aside>
  );
}

export default Sidebar;
