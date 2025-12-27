import React, { useRef } from "react";
import { FaArrowUp } from "react-icons/fa";

function ChatForm({ setChatHistory, generateBotResponse, chatHistory }) {
  const inputRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    const userMsg = inputRef.current.value.trim();
    if (!userMsg) return;

    inputRef.current.value = "";

    // Push user msg
    setChatHistory((prev) => [...prev, { role: "user", text: userMsg }]);

    setTimeout(() => {
  setChatHistory((prev) => [...prev, { role: "model", text: "Thinking..." }]);

  generateBotResponse([
    ...chatHistory,
    {
      role: "user",
      text: `Using the details above, answer: ${userMsg}`
    }
  ]);
}, 500);

  };

  return (
   <form onSubmit={handleSubmit} className="chatbot-form-wrapper">
  <div className="chatbot-form">
    <input
      type="text"
      ref={inputRef}
      placeholder="Type your message..."
      required
      autoFocus
    />
    <button type="submit" className="send-btn">
      <FaArrowUp />
    </button>
  </div>
</form>

  );
}

export default ChatForm;
