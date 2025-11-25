// ChatBot.jsx
import React, { useState, useRef, useEffect } from "react";
import { IoSend } from "react-icons/io5";
import { Bot } from "lucide-react";
import "./ChatBot.css";

const LYZR_API_KEY = "sk-default-phYvRzQpPLvim4wIqsurX37KzYBOwKhY";
const AGENT_ID = "69130349fef1b728eed34c0f";
const SESSION_ID = "69130349fef1b728eed34c0f-ffjts022r6";
const LYZR_API_URL = "https://agent-prod.studio.lyzr.ai/v3/inference/chat/";

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const messagesRef = useRef(null);

  // Initial greeting
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setTimeout(() => addMessage("👋 Hi there! How can I help you today?", "bot"), 500);
    }
  }, [isOpen]);

  const addMessage = (text, sender) => {
    setMessages((prev) => [...prev, { text, sender }]);
    scrollToBottom();
  };

  const scrollToBottom = () => {
    setTimeout(() => {
      if (messagesRef.current) {
        messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
      }
    }, 50);
  };

  const formatBotText = (rawText) => {
    if (!rawText) return "";
    let text = rawText.replace(/\b(\w+)(\s+\1)+\b/gi, "$1");
    text = text
      .replace(/\*(.*?)\*/g, "<strong>$1</strong>")
      .replace(/_(.*?)_/g, "<em>$1</em>");
    return text.split(/\n+/).join("<br><br>").trim();
  };

  const removeTyping = () => {
    setMessages((prev) => prev.filter((m) => m.sender !== "typing"));
  };

  // ===========================
  // 🚀 WORD-BY-WORD TYPING EFFECT
  // ===========================
  const typeBotMessage = (fullHTML) => {
    const tempDiv = document.createElement("div");
    tempDiv.innerHTML = fullHTML;
    const fullText = tempDiv.innerText; // remove HTML for typing

    const words = fullText.split(" ");
    let currentText = "";
    let index = 0;

    const interval = setInterval(() => {
      if (index < words.length) {
        currentText += words[index] + " ";
        index++;

        setMessages((prev) => {
          const filtered = prev.filter((m) => m.sender !== "temp-bot");
          return [...filtered, { text: currentText.trim(), sender: "temp-bot" }];
        });

        scrollToBottom();
      } else {
        clearInterval(interval);

        // replace temp message with final formatted HTML
        setMessages((prev) => {
          const filtered = prev.filter((m) => m.sender !== "temp-bot");
          return [...filtered, { text: fullHTML, sender: "bot" }];
        });

        scrollToBottom();
      }
    }, 60); // typing speed
  };

  // ===========================
  // SEND MESSAGE
  // ===========================
  const sendMessage = async () => {
    const message = input.trim();
    if (!message) return;

    addMessage(message, "user");
    setInput("");

    const thinkingPhrases = ["💭 Thinking...", "🔎 Researching...", "💬 Typing..."];
    addMessage(thinkingPhrases[Math.floor(Math.random() * thinkingPhrases.length)], "typing");

    const payload = {
      user_id: "user@upicon.in",
      agent_id: AGENT_ID,
      session_id: SESSION_ID,
      message,
    };

    try {
      await new Promise((r) => setTimeout(r, 1000 + Math.random() * 1200));

      const res = await fetch(LYZR_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": LYZR_API_KEY,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      const response = data.response || "🤖 Sorry, I didn’t catch that.";

      removeTyping();

      // ⬇️ APPLY TYPING EFFECT
      typeBotMessage(formatBotText(response));

    } catch (err) {
      console.error("❌ API Error:", err);
      removeTyping();
      addMessage("⚠️ Connection error. Please try again.", "bot");
    }
  };

  return (
    <>
      <button className="upicon-chat-toggle-btn" onClick={() => setIsOpen(!isOpen)}>
        <Bot size={22} />
      </button>

      <div className={`upicon-chat-container ${isOpen ? "active" : ""}`}>
        <div className="upicon-chat-header">
          <h3>UPICON Assistant</h3>
          <button className="upicon-chat-close-btn" onClick={() => setIsOpen(false)}>
            ✖
          </button>
        </div>

        <div className="upicon-chat-messages-container" ref={messagesRef}>
          {messages.map((msg, idx) => {
            if (msg.sender === "typing") {
              return (
                <div key={idx} className="upicon-chat-typing-indicator">
                  <div className="dot"></div>
                  <div className="dot"></div>
                  <div className="dot"></div>
                </div>
              );
            }
            return (
              <div
                key={idx}
                className={`upicon-chat-message upicon-chat-${msg.sender}-message`}
                dangerouslySetInnerHTML={{ __html: msg.text }}
              />
            );
          })}
        </div>

        <div className="upicon-chat-input-container">
          <input
            type="text"
            className="upicon-chat-message-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Type a message..."
          />
          <button className="upicon-chat-send-btn" onClick={sendMessage}>
            <IoSend />
          </button>
        </div>
      </div>
    </>
  );
};

export default ChatBot;
