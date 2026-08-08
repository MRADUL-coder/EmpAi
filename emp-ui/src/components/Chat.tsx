
import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import http from "../lib/http";
import type { ChatMessage } from "../types/chat";
import EmployeeForm from "./EmployeeForm";

type FormType = "create" | "update" | null;

const Chat = () => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);

  const [formType, setFormType] = useState<FormType>(null);

  const handleSend = async () => {
    if (!message.trim() || loading) return;

    const text = message.trim();

    const userMessage: ChatMessage = {
      role: "user",
      content: text,
    };

    setMessages((prev) => [...prev, userMessage]);
    setMessage("");

    /*
      For these two commands we don't call the AI.

      The user needs to fill the form first.
    */
    const lowerText = text.toLowerCase();

    if (
      lowerText === "create employee" ||
      lowerText === "create an employee"
    ) {
      setFormType("create");
      return;
    }

    if (
      lowerText === "update employee" ||
      lowerText === "update an employee"
    ) {
      setFormType("update");
      return;
    }

    setLoading(true);

    try {
      const { data } = await http.post("/ai", {
        message: text,
      });

      const assistantMessage: ChatMessage = {
        role: "assistant",
        content: data.data,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Something went wrong. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen bg-zinc-950 text-white flex flex-col">

      {/* HEADER */}
      <header className="shrink-0 border-b border-zinc-800 p-4">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-xl font-semibold">
            Employee AI Assistant
          </h1>

          <p className="text-sm text-zinc-400">
            Manage employees using natural language
          </p>
        </div>
      </header>

      {/* MESSAGES */}
      <main className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-6">
        <div className="max-w-5xl mx-auto space-y-4">

          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${
                msg.role === "user"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >
              <div
                className={`max-w-[85%] min-w-0 rounded-xl px-4 py-3 ${
                  msg.role === "user"
                    ? "bg-indigo-600"
                    : "bg-zinc-800"
                }`}
              >
                <div className="text-xs text-zinc-300 mb-2">
                  {msg.role === "user"
                    ? "You"
                    : "Employee AI"}
                </div>

                {msg.role === "assistant" ? (
                  <div className="text-sm leading-6">

                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      components={{
                        h1: ({ children }) => (
                          <h1 className="text-xl font-bold mb-3">
                            {children}
                          </h1>
                        ),

                        h2: ({ children }) => (
                          <h2 className="text-lg font-bold mb-3">
                            {children}
                          </h2>
                        ),

                        h3: ({ children }) => (
                          <h3 className="text-base font-bold mb-3">
                            {children}
                          </h3>
                        ),

                        p: ({ children }) => (
                          <p className="mb-3">
                            {children}
                          </p>
                        ),

                        ul: ({ children }) => (
                          <ul className="list-disc ml-5 mb-3 space-y-1">
                            {children}
                          </ul>
                        ),

                        ol: ({ children }) => (
                          <ol className="list-decimal ml-5 mb-3 space-y-1">
                            {children}
                          </ol>
                        ),

                        li: ({ children }) => (
                          <li>{children}</li>
                        ),

                        strong: ({ children }) => (
                          <strong className="font-bold">
                            {children}
                          </strong>
                        ),

                        /*
                          IMPORTANT:
                          The wrapper allows a wide table
                          to scroll horizontally instead
                          of breaking the entire chat.
                        */
                        table: ({ children }) => (
                          <div className="my-4 w-full overflow-x-auto rounded-lg border border-zinc-700">
                            <table className="min-w-max w-full border-collapse">
                              {children}
                            </table>
                          </div>
                        ),

                        thead: ({ children }) => (
                          <thead className="bg-zinc-900">
                            {children}
                          </thead>
                        ),

                        tbody: ({ children }) => (
                          <tbody>{children}</tbody>
                        ),

                        tr: ({ children }) => (
                          <tr className="border-b border-zinc-700 last:border-b-0">
                            {children}
                          </tr>
                        ),

                        th: ({ children }) => (
                          <th className="px-4 py-3 text-left font-semibold whitespace-nowrap border-r border-zinc-700 last:border-r-0">
                            {children}
                          </th>
                        ),

                        td: ({ children }) => (
                          <td className="px-4 py-3 whitespace-nowrap border-r border-zinc-700 last:border-r-0">
                            {children}
                          </td>
                        ),

                        code: ({ children }) => (
                          <code className="bg-zinc-900 rounded px-1.5 py-0.5 text-sm">
                            {children}
                          </code>
                        ),
                      }}
                    >
                      {msg.content}
                    </ReactMarkdown>

                  </div>
                ) : (
                  <div className="whitespace-pre-wrap">
                    {msg.content}
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* CREATE / UPDATE FORM */}
          {formType && (
            <div className="flex justify-start">
              <EmployeeForm
                type={formType}
                onSuccess={(response) => {
                  setFormType(null);

                  setMessages((prev) => [
                    ...prev,
                    {
                      role: "assistant",
                      content: response,
                    },
                  ]);
                }}
                onCancel={() => {
                  setFormType(null);
                }}
              />
            </div>
          )}

          {/* LOADING */}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-400">
                Employee AI is thinking...
              </div>
            </div>
          )}

        </div>
      </main>

      {/* INPUT */}
      <footer className="shrink-0 border-t border-zinc-800 p-4">
        <div className="max-w-5xl mx-auto flex gap-2">

          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Ask about employees..."
            disabled={loading}
            rows={1}
            className="flex-1 resize-none bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-3 outline-none focus:border-indigo-500 disabled:opacity-50"
          />

          <button
            onClick={handleSend}
            disabled={loading}
            className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-zinc-700 disabled:cursor-not-allowed px-6 rounded-lg transition"
          >
            {loading ? "Thinking..." : "Send"}
          </button>

        </div>
      </footer>

    </div>
  );
};

export default Chat;

