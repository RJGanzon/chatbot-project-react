import { useState } from 'react'
import { ChatInput } from './Components/ChatInput'
import { ChatMessages } from './Components/ChatMessages'

import './App.css'

function App() {
  const [chatMessages, sendChatMessage] = 
  useState([
  ]);
  return (
    <div className="app-container">
        <ChatInput 
          chatMessages = {chatMessages} 
          sendChatMessage = {sendChatMessage}/>
        <ChatMessages   
          chatMessages = {chatMessages}/>
    </div>
  );
}

export default App
