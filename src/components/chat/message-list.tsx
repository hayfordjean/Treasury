"use client";

import * as React from "react";
import { useEffect, useRef } from "react";
import { ChatMessage } from "@/lib/types";
import { MessageBubble } from "./message-bubble";
import { TypingIndicator } from "./typing-indicator";
import { Sparkles } from "lucide-react";

interface MessageListProps {
  messages: ChatMessage[];
  isTyping?: boolean;
}

export function MessageList({ messages, isTyping }: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  if (messages.length === 0 && !isTyping) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="text-center max-w-md">
          <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mx-auto mb-4">
            <Sparkles className="h-6 w-6 text-blue-600" />
          </div>
          <h2 className="text-lg font-semibold mb-2">Treasury AI Assistant</h2>
          <p className="text-sm text-zinc-500 mb-6">
            I have access to all your financial data. Ask me anything about your
            cash position, burn rate, transactions, or forecasts.
          </p>
          <div className="space-y-2 text-left">
            <p className="text-xs text-zinc-400 uppercase tracking-wide">
              Example questions
            </p>
            <div className="space-y-1">
              {[
                "What's our current runway?",
                "How much did we spend on AWS last month?",
                "Are there any duplicate charges?",
                "What are the top 5 vendors by spend?",
              ].map((q) => (
                <p key={q} className="text-sm text-zinc-600 dark:text-zinc-400">
                  "{q}"
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4">
      {messages.map((message) => (
        <MessageBubble key={message.id} message={message} />
      ))}
      {isTyping && <TypingIndicator />}
      <div ref={bottomRef} />
    </div>
  );
}
