import { useState} from 'react'
import LoadingGif from '../assets/loading-spinner.gif'
import { Chatbot } from 'supersimpledev'
export function ChatInput({ chatMessages, sendChatMessage }) {
    //State for the textBox
    const [textBoxStatus, changeTextBoxStatus] = useState(false);
    //State for the Button
    const [buttonStatus, changeButtonStatus] = useState(true);
    const [Text, inputText] = useState("");
    function trackCurrentText (event) {
        inputText(event.target.value);
        if(event.target.value === "") {
            changeButtonStatus(true)
        }
        else {
            changeButtonStatus(false)
        }
    }
    async function sendText() {
        changeButtonStatus(true);
        changeTextBoxStatus(true);
        const newChatMessage = [
            ...chatMessages,
            {message:Text, sender:"user", key:crypto.randomUUID()},
        ];
        inputText('')
        sendChatMessage(newChatMessage)
        //Loading
        const newChatLoading = [
        ...newChatMessage,
        {message:<img src={LoadingGif} className="chat-message-loading"/>, 
        sender:"robot", 
        key:crypto.randomUUID()},
        ]
        sendChatMessage(newChatLoading);
        const chatResponse = await Chatbot.getResponseAsync(Text);
        sendChatMessage([
            ...newChatMessage,
            {message:chatResponse, sender:"robot", key:crypto.randomUUID()}
        ])
        changeTextBoxStatus(false);
    }

    function keyEvents(event) {
        if (event.key === "Enter" && buttonStatus === false) {
            sendText();
        }
        else if (event.key === "Escape") {
            inputText('');
        }
        else {
            return;
        }
    }
    return (
        <div className="chat-input-container">
        <input placeholder="Send a message to Chatbot" 
            size="30" 
            onChange={trackCurrentText} 
            value={Text} 
            onKeyDown = {keyEvents} 
            className="chat-input"
            disabled={textBoxStatus}/>
        <button onClick={sendText} 
            className="send-button"
            disabled={buttonStatus}>Send</button>
        </div>
    );
}