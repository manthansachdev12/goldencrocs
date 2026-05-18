import React, { useState, useRef, useEffect } from "react";
import { Send, User, Bot, Loader2, Zap } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

import { motion, AnimatePresence } from "motion/react";

import { askGrok } from "@/src/lib/grok";
import { saveMessage } from "@/src/lib/firebase";

import { detectIntent } from "@/src/lib/intents";
import { routeIntent } from "@/src/lib/router";
import { updateMemory } from "@/src/lib/memory";
import { globalProductSearch } from "@/src/lib/globalProductSearch";
import ReactMarkdown from "react-markdown";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content:
        "Hello! I'm your **GoldenCrocs** AI concierge. How can I help you elevate your style today?",
      timestamp: new Date(),
    },
  ]);

  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      await saveMessage(userMessage);
      const intent = detectIntent(input);
      let reply: string;

      const productResult = await globalProductSearch(input);
      if (productResult) {
        reply = productResult;
      } else {
        const routed = await routeIntent(intent, input);
        if (routed) {
          reply = routed;
        } else {
          reply = await askGrok(input, messages);
        }
      }

      updateMemory(intent);

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: reply,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMessage]);
      await saveMessage(botMessage);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          role: "assistant",
          content: "I apologize, my neural circuits tripped. Could you try that again?",
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full w-full bg-white">
      <Card className="flex-1 flex flex-col border-none shadow-none bg-transparent overflow-hidden">
        
        {/* MESSAGES AREA - Now starts directly below the parent widget's header */}
        <CardContent className="flex-1 overflow-hidden p-0 bg-[#FDFDFD]">
          <ScrollArea className="h-full px-6 py-8" ref={scrollRef}>
            <div className="space-y-8 pb-4 max-w-3xl mx-auto">
              <AnimatePresence initial={false}>
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 15, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div className={`flex gap-4 max-w-[88%] ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                      <Avatar className={`w-9 h-9 border-2 ${msg.role === "user" ? "border-amber-200 shadow-md" : "border-slate-50"}`}>
                        <AvatarFallback className={msg.role === "user" ? "bg-slate-900 text-yellow-400" : "bg-amber-50"}>
                          {msg.role === "user" ? <User size={18} /> : <Zap size={18} className="text-amber-500 fill-amber-500" />}
                        </AvatarFallback>
                      </Avatar>

                      <div className={`flex flex-col gap-1.5 ${msg.role === "user" ? "items-end" : "items-start"}`}>
                        <div className={`px-4 py-3 rounded-[1.5rem] shadow-sm text-sm leading-relaxed ${
                          msg.role === "user"
                            ? "bg-slate-900 text-white rounded-tr-none"
                            : "bg-white border border-amber-50 text-slate-800 rounded-tl-none ring-4 ring-amber-500/5"
                        }`}>
                          <div className="prose prose-sm max-w-none prose-slate">
                            <ReactMarkdown
                              components={{
                                h1: ({node, ...props}) => <h1 className="text-lg font-black text-amber-600 mb-2" {...props} />,
                                h2: ({node, ...props}) => <h2 className="text-md font-bold text-slate-900 mt-2" {...props} />,
                                p: ({node, ...props}) => <p className="mb-1 leading-relaxed" {...props} />,
                                li: ({node, ...props}) => <li className="ml-4 list-disc marker:text-amber-500" {...props} />,
                                strong: ({node, ...props}) => <strong className="font-black text-slate-900" {...props} />,
                                a: ({node, ...props}) => <a className="text-amber-600 underline font-bold" {...props} />
                              }}
                            >
                              {msg.content}
                            </ReactMarkdown>
                          </div>
                        </div>
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-tighter px-1">
                          {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex gap-4 items-center">
                    <Avatar className="w-9 h-9 border-2 border-slate-50">
                      <AvatarFallback className="bg-amber-50">
                        <Zap size={18} className="text-amber-500 animate-pulse" />
                      </AvatarFallback>
                    </Avatar>
                    <div className="bg-white border border-amber-50 p-3 rounded-2xl rounded-tl-none flex gap-1">
                      <span className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                      <span className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                      <span className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-bounce" />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>
        </CardContent>

        {/* INPUT AREA */}
        <CardFooter className="p-6 bg-white border-t border-amber-50">
          <form
            className="flex w-full gap-3 max-w-3xl mx-auto"
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
          >
            <div className="flex-1 relative group">
              <Input
                placeholder="Message your style assistant..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={isLoading}
                className="w-full bg-slate-50 border-transparent h-14 px-6 rounded-2xl focus-visible:ring-amber-400 focus-visible:bg-white transition-all text-md shadow-inner"
              />
            </div>

            <Button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="h-14 w-14 rounded-2xl bg-slate-900 hover:bg-amber-500 text-white hover:text-slate-900 shadow-lg transition-all active:scale-95"
            >
              <Send className="w-5 h-5" />
            </Button>
          </form>
        </CardFooter>
      </Card>
    </div>
  );
}