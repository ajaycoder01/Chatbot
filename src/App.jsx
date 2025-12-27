import { useEffect, useRef, useState } from "react";
import "./App.css";
import { TbMessageChatbotFilled } from "react-icons/tb";
import { IoCloseSharp } from "react-icons/io5";
import ChatbotIcon from "./components/ChatbotIcon";
import ChatForm from "./components/ChatForm";
import ChatMsg from "./components/ChatMsg";
// import { companyDetails } from "./CompanyDetails";
import { myDetails } from "./CompanyDetails";


function App() {
  const [chatHistory, setChatHistory] = useState([
    { hideInChat: true, role: "model", text: myDetails }
  ]);

  const [showChatBot, setShowChatBot] = useState(false);

  // ------------------ THEME STATE ------------------
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  const chatBodyRef = useRef();

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // ------------------------------- API RESPONSE HANDLER -------------------------------
  const generateBotResponse = async (history) => {
    const pushBotMessage = (text, isError = false) => {
      setChatHistory((prev) => [
        ...prev.filter((msg) => msg.text !== "Thinking..."),
        { role: "model", text, isError }
      ]);
    };

    try {
      const formattedHistory = history.map(({ role, text }) => ({
        role,
        parts: [{ text }]
      }));

      const response = await fetch(import.meta.env.VITE_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: formattedHistory })
      });

      const data = await response.json();

      const apiText =
        data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
        "I couldn't generate a response.";

      pushBotMessage(apiText);
    } catch (error) {
      pushBotMessage(error.message, true);
    }
  };

  // Auto scroll
  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTo({
        top: chatBodyRef.current.scrollHeight,
        behavior: "smooth"
      });
    }
  }, [chatHistory]);

  return (
    <>
      <div className={`container ${showChatBot ? "show-chatbot" : ""}`}>

        {/* THEME BUTTON */}
        <button onClick={toggleTheme} id="theme-toggler">
          {theme === "light" ? "🌙" : "☀️"}
        </button>

        {/* CHATBOT TOGGLER */}
        <button
          onClick={() => setShowChatBot((prev) => !prev)}
          id="chatbot-toggler"
          aria-label="Toggle Chatbot"
        >
          {showChatBot ? <IoCloseSharp size={24} /> : <TbMessageChatbotFilled size={24} />}
        </button>

        <div className="chatbot-popup">
          <div className="chatbot-header">
            <div className="header-info">
              <ChatbotIcon />
              <h1 className="logo-text">Chatbot</h1>
            </div>
            <button
              onClick={() => setShowChatBot(prev => !prev)}
              className="chatbot-close-btn"
              aria-label="Close Chatbot"
            >
              <IoCloseSharp size={24} />
            </button>
          </div>

          <div ref={chatBodyRef} className="chatbot-body">
            <div className="message bot-message">
              <ChatbotIcon />
              <p className="message-text">
                Hello 👋! <br />
                I'm Ajay Yadav's portfolio chatbot.<br />
                Ask me anything about Ajay's skills, projects, or experience.
              </p>
            </div>

            {chatHistory.map((chat, index) => (
              <ChatMsg key={index} chat={chat} />
            ))}
          </div>

          <div className="chatbot-footer">
            <ChatForm
              chatHistory={chatHistory}
              setChatHistory={setChatHistory}
              generateBotResponse={generateBotResponse}
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
