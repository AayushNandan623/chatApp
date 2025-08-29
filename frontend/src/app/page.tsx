"use client";

import { useEffect, useState } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:4000");
export default function Home() {
  const [message, setMessage] = useState<string>("");
  const [chat, setChat] = useState<string[]>([]);
  useEffect(() => {
    socket.on("receive_message", (data) => {
      setChat((prev) => [...prev, data]);
    });
    return () => {
      socket.off("receive_message");
    };
  }, []);

  const sendMessage = () => {
    if (message.trim() === "") return;
    socket.emit("send_message", message);
    setMessage("");
  };
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <div className="w-1/2 bg-white shadow-lg rounded-xl p-4">
        <h1 className="text-xl font-bold mb-4"> ChatApp</h1>
        <div className="h-64 overflow-y-auto border p-2 mb-4 rounded">
          {chat.map((msg, i) => {
            return (
              <p key={i} className="p-1 border-b">
                {msg}
              </p>
            );
          })}
        </div>
        <div className="flex">
          <input
            type="text"
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
            }}
            placeholder="Enter a message ..."
            className="flex-1 border rounded-1 px-3 py-2 "
          ></input>
          <button
            onClick={sendMessage}
            className="bg-blue-500 text-white px-4 py-2 rounded-r"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
