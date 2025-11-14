'use client'
import { useEffect, useState } from "react";

interface Message {
  id: number;
  text: string;
  time: string;
}

export default function App() {

  const [messages, setMessages] = useState<Message[]>([]);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const eventSource = new EventSource(`http://localhost:8080/events?name=Haile`);

    eventSource.onopen = () => {
      setConnected(true);
      console.log("SSE Connected");
    };

    eventSource.onmessage = (event) => {
      console.log(event)
      setMessages((prev) => [...prev, {
        id: prev.length + 1,
        text: event.data,
        time: new Date().toLocaleTimeString()
      }]);
    };

    eventSource.onerror = () => {
      console.error("SSE Error - disconnecting");
      eventSource.close();
      setConnected(false);
    };

    // Auto cleanup when component unmounts
    return () => {
      eventSource.close();
      setConnected(false);
    };
  }, []); // Runs once on mount

  return (
    <div className="min-h-screen flex flex-col items-center py-10">
      <h1 className="text-3xl font-bold mb-4">📡 SSE Live step 1</h1>

      <div
        className={`px-4 py-2 rounded-full text-sm font-semibold mb-6 ${
          connected ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
        }`}
      >
        {connected ? "Connected" : "Disconnected"}
      </div>

      <div className="w-full max-w-lg bg-white shadow rounded-lg p-4">
        <h2 className="text-xl font-semibold mb-2">Event Stream:</h2>
        <div className="space-y-2 overflow-y-auto max-h-[400px]">
          {messages.length === 0 ? (
            <p className="text-gray-500 italic">No messages yet...</p>
          ) : (
            messages.map((m) => (
              <div
                key={m.id}
                className="border-l-4 border-blue-500 pl-3 py-1 bg-blue-50 rounded"
              >
                <div className="text-sm text-gray-600">{m.time}</div>
                <div className="font-medium">{m.text}</div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}