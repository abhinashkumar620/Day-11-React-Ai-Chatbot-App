import axios from "axios";
import React, { cache, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import ReactMarkdown from "react-markdown";

const App = () => {
  const API_KEY = "AIzaSyCocSZjLcyfSZSRRgshfTNvLR3t37qOIEU";
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [typing, setTyping] = useState(false);

  const crearChat = async (e) => {
    const trimmedMessage = message.trim();
    if (!trimmedMessage) return;
    setMessage(" ");

    try {
      e.preventDefault();
      setChat((prev) => [
        ...prev,
        {
          sender: "me",
          message: message,
          createDat: new Date(),
        },
      ]);
      setTyping(true);
      const payload = {
        contents: {
          parts: {
            text:`Answer this in short${message}`,
          },
        },
      };
      const options = {
        headers: {
          "X-goog-api-key": API_KEY,
        },
      };

      const { data } = await axios.post(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent",
        payload,
        options
      );
      const result = data.candidates[0].content.parts[0].text;
      setChat((prev) => [
        ...prev,
        {
          sender: "ai",
          message: result,
          createDat: new Date(),
        },
      ]);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setTyping(false);
    }
  };

  return (
    <div className="bg-[rgb(52,53,55)] text-white min-h-screen flex flex-col">
      {/* header Area */}
      <header className="fixed top-0 left-0 w-full bg-[rgb(52,53,55)] z-10 p-6 border-b border-gray-700">
        <h1 className="text-2xl font-bold">
          🤖 <u>Ai-Chatbot</u>
        </h1>
      </header>
      {/* main and Chat Area */}

      <main className="pt-24 pb-32 px-4 flex-1 overflow-y-auto w-full md:w-9/12 mx-auto space-y-4">
        {chat.map((item, index) => (
          <React.Fragment key={index}>
            {/* User message */}
            {item.sender === "me" && (
              <div>
                <div className="bg-[#343541] p-4 rounded-lg max-w-[75%] ml-auto w-fit">
                  {item.message}
                </div>
              </div>
            )}

            {/* AI message */}
            {item.sender === "ai" && (
              <div>
                <div className="bg-[#444654] p-4 rounded-lg max-w-[75%] w-fit">
                  <ReactMarkdown>{item.message}</ReactMarkdown>
                </div>
              </div>
            )}

            {index === chat.length - 1 && item.sender === "me" && typing && (
              <div>
                <p className="text-gray-500 text-sm text-left mb-2">
                  Typing...
                </p>
                <div className="bg-[#444654] p-4 rounded-lg max-w-[75%] w-fit italic text-gray-400">
                  Bot is typing...
                </div>
              </div>
            )}
          </React.Fragment>
        ))}
      </main>

      {/* Footer Area */}

      <div className="fixed bottom-0 left-0 w-full bg-[rgb(52,53,55)] z-10 p-12  ">
        <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 w-[95%] md:w-9/12 z-10">
          <form
            onSubmit={crearChat}
            className="flex gap-2 bg-[#40414F] rounded-xl p-2"
          >
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              className="bg-transparent flex-1 p-2 outline-none text-white placeholder-gray-400"
              placeholder="Ask anything"
            />
            <button
              type="submit"
              className=" border hover:scale-105 transition-transform text-white px-4 py-2 rounded-lg"
            >
              Send
            </button>
          </form>
          <div className="mt-2 text-center text-sm text-gray-400 opacity-90">
            © 2025 Abhinash Kumar. All rights reserved.
          </div>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default App;
