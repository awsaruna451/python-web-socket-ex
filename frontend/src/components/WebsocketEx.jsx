import { useEffect, useRef, useState } from "react";

function App() {
  const socketRef = useRef(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [connected, setConnected] = useState(false);

  const connectWebSocket = () => {
    // Close existing connection if any
    if (socketRef.current) {
      socketRef.current.close();
    }

    // 🔌 Connect WebSocket
    socketRef.current = new WebSocket("ws://localhost:8000/chat");

    socketRef.current.onopen = () => {
      console.log("WebSocket connected");
      setConnected(true);
    };

    socketRef.current.onmessage = (event) => {
      setMessages((prev) => [...prev, event.data]);
    };

    socketRef.current.onclose = () => {
      console.log("WebSocket disconnected");
      setConnected(false);
    };

    socketRef.current.onerror = (error) => {
      console.error("WebSocket error:", error);
    };
  };

  useEffect(() => {
    connectWebSocket();
    return () => {
      if (socketRef.current) {
        socketRef.current.close();
      }
    };
  }, []);

  const sendMessage = () => {
    if (socketRef.current && input.trim()) {
      socketRef.current.send(input);
      setInput("");
    }
  };

  return (
    <div className="p-5 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-100">
        React WebSocket Client
      </h2>
      <ul className="space-y-2 bg-gray-50 dark:bg-gray-800 rounded-lg p-4 max-h-96 overflow-y-auto">
        {messages.length === 0 ? (
          <li className="text-gray-500 dark:text-gray-400 text-sm italic">
            No messages yet...
          </li>
        ) : (
          messages.map((msg, index) => (
            <li
              key={index}
              className="p-2 bg-white dark:bg-gray-700 rounded border border-gray-200 dark:border-gray-600 text-gray-800 dark:text-gray-100 break-words"
            >
              {msg}
            </li>
          ))
        )}
      </ul>
      <div className="flex items-center gap-3 mb-4">
        <p className="text-sm font-medium">
          Status:{" "}
          <span
            className={
              connected
                ? "text-green-600 dark:text-green-400"
                : "text-red-600 dark:text-red-400"
            }
          >
            {connected ? "🟢 Connected" : "🔴 Disconnected"}
          </span>
        </p>
        <button
          onClick={connectWebSocket}
          className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors duration-200 font-medium text-sm"
        >
          Reconnect
        </button>
      </div>

      <div className="flex gap-2 mb-4">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type message"
          className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-gray-100"
          onKeyPress={(e) => e.key === "Enter" && sendMessage()}
        />
        <button
          onClick={sendMessage}
          className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors duration-200 font-medium"
        >
          Send
        </button>
      </div>

 
    </div>
  );
}

export default App;
