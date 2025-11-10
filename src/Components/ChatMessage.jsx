import RobotProfileImage from '../assets/robot.png'
import UserProfileImage from '../assets/user.jpg'
//layout of each piece of message
export function ChatMessage({ message, sender }) {
    return (
        <div className = {"chat-message-" + sender}>
        {sender === "robot" && <img src={RobotProfileImage} width="50"/>}
        <div className="chat-message-text">{message}</div>
        {sender === "user" && <img src={UserProfileImage} width="50"/>}
        </div>
    );
}