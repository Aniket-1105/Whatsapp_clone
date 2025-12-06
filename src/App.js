import React, { useState } from "react";
import "./index.css";
import { chats as chatsData } from "./data";
import Header from "./Header";      // class component
import About from "./About";        // class component
import Contact from "./Contact";    // class component
import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";

function App() {
  // Student info passed as props to About (requirement)
  const student = {
    name: "Aniket K S",
    role: "Student",
    aboutText:
      "I am currently pursuing a B.Tech Computer Science and Engineering degree at SRMIST Ramapuram."
  };

  const [chats] = useState(chatsData);
  const [activeChatId, setActiveChatId] = useState(chatsData[0]?.id || null);
  const activeChat = chats.find((c) => c.id === activeChatId);

  return (
    <div className="app-root">
      {}
      <Header
        title="WhatsApp"
        
      />

      {/* Main WhatsApp-style layout */}
      <main className="main-layout">
        <Sidebar
          chats={chats}
          activeChatId={activeChatId}
          onSelectChat={setActiveChatId}
        />

        {/* Right side: chat + about + contact on the same page */}
        <div className="right-column">
          <div className="card chat-card">
            <ChatWindow chat={activeChat} />
          </div>

          {/* ABOUT SECTION */}
          <About
            name={student.name}
            role={student.role}
            aboutText={student.aboutText}
          />

          {/* CONTACT SECTION */}
          <Contact />
        </div>
      </main>
    </div>
  );
}

export default App;
