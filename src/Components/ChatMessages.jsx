import { useAutoScroll } from '../hooks/useAutoScroll.jsx'
import { ChatMessage } from './ChatMessage.jsx'
// Maps the Chat messages
export function ChatMessages({chatMessages}) {
    const chatMessagesRef = useAutoScroll(chatMessages);
    return (
        <div className="chat-message-container" ref={chatMessagesRef}>
        {chatMessages.length === 0 && <p className="chat-message-filler">Welcome to the chatbot project! Send a message using the textbox above.</p>}
        {chatMessages.map((chatMessage) => {
            return(
            <ChatMessage message={chatMessage.message} sender={chatMessage.sender} key={chatMessage.key}/>
            )
        })}
        </div>
    );
}