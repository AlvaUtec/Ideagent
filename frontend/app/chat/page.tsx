"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import Navbar from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import {
  Bot,
  Send,
  Upload,
  FileText,
  X,
  ThumbsUp,
  ThumbsDown,
  Copy,
  Database,
  BarChart3,
  MessageSquare,
  Settings,
  Users,
  Layers,
} from "lucide-react"
import { cn } from "@/lib/utils"
import FileUpload from "@/components/file-upload"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hello! I'm your DataAgent assistant. Upload a CSV file or ask me a question about your data.",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isUploading, setIsUploading] = useState(false)
  const [activeFile, setActiveFile] = useState<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const [showUploadModal, setShowUploadModal] = useState(false)

  // Auto-scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleSend = () => {
    if (!input.trim()) return

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, userMessage])
    setInput("")

    // Simulate AI response after a short delay
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: getAIResponse(input),
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, assistantMessage])
    }, 1000)
  }

  const getAIResponse = (userInput: string): string => {
    const input = userInput.toLowerCase()

    if (!activeFile) {
      return "It looks like you haven't uploaded a CSV file yet. Please upload a file so I can analyze your data."
    }

    if (input.includes("summary") || input.includes("summarize")) {
      return "Based on the CSV data you've uploaded, I can see that your dataset contains 1,000 records with 5 columns: ID, Date, Product, Quantity, and Revenue. The total revenue is $125,340 with an average order value of $125.34."
    }

    if (input.includes("trend") || input.includes("pattern")) {
      return "I've analyzed your sales data and noticed a significant upward trend in the last quarter. Sales have increased by 23% compared to the previous quarter, with the 'Electronics' category showing the strongest growth at 32%."
    }

    if (input.includes("recommend") || input.includes("suggestion")) {
      return "Based on your data, I recommend focusing marketing efforts on the 'Electronics' category, which shows the highest profit margin (42%) and fastest growth. Additionally, consider investigating the 'Home Goods' category, which has seen declining sales (-12%) over the last three months."
    }

    if (input.includes("visualize") || input.includes("chart") || input.includes("graph")) {
      return "I've created a visualization of your sales data. The bar chart shows monthly revenue by product category. Electronics leads with $45,230, followed by Clothing with $32,150, and Home Goods with $28,760. Would you like me to generate any other specific visualizations?"
    }

    return "I've analyzed your CSV data. Is there something specific you'd like to know about the trends, patterns, or insights from this dataset?"
  }

  const handleFileUpload = (fileName: string) => {
    setActiveFile(fileName)
    setShowUploadModal(false)
    setIsUploading(false)

    // Add system message about successful upload
    const uploadMessage: Message = {
      id: Date.now().toString(),
      role: "assistant",
      content: `I've successfully processed your file "${fileName}". This dataset contains information about sales transactions with 1,000 records and 5 columns. What would you like to know about this data?`,
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, uploadMessage])
  }

  return (
    <main className="min-h-screen bg-black/[0.96] antialiased bg-grid-white/[0.02]">
      <Navbar />

      <div className="flex h-[calc(100vh-76px)]">
        {/* Sidebar */}
        <div className="w-64 border-r border-white/10 bg-zinc-900/50 hidden md:block">
          <div className="p-4">
            <Button
              onClick={() => setShowUploadModal(true)}
              className="w-full bg-blue-600 hover:bg-blue-700 mb-4 flex items-center justify-center"
            >
              <Upload className="mr-2 h-4 w-4" />
              Upload CSV
            </Button>

            {activeFile && (
              <div className="bg-zinc-800 rounded-md p-3 mb-4 flex items-center">
                <FileText className="h-5 w-5 text-blue-400 mr-2" />
                <div className="text-sm text-white truncate flex-1">{activeFile}</div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 text-gray-400 hover:text-white"
                  onClick={() => setActiveFile(null)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>

          <nav className="px-2 py-4">
            <div className="space-y-1">
              <NavItem icon={<Database className="h-5 w-5" />} label="Data Sources" />
              <NavItem icon={<BarChart3 className="h-5 w-5" />} label="Visualizations" />
              <NavItem icon={<MessageSquare className="h-5 w-5" />} label="Conversations" active />
              <NavItem icon={<Layers className="h-5 w-5" />} label="Integrations" />
              <NavItem icon={<Users className="h-5 w-5" />} label="Team" />
              <NavItem icon={<Settings className="h-5 w-5" />} label="Settings" />
            </div>
          </nav>
        </div>

        {/* Main chat area */}
        <div className="flex-1 flex flex-col">
          {/* Chat messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={cn("flex items-start gap-3 max-w-3xl", message.role === "user" ? "ml-auto" : "")}
              >
                {message.role === "assistant" && (
                  <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
                    <Bot className="h-5 w-5 text-white" />
                  </div>
                )}
                <div
                  className={cn(
                    "rounded-lg px-4 py-2 text-sm",
                    message.role === "user" ? "bg-blue-600 text-white" : "bg-zinc-800 text-zinc-100",
                  )}
                >
                  <div className="whitespace-pre-wrap">{message.content}</div>
                  {message.role === "assistant" && (
                    <div className="flex items-center mt-2 gap-2">
                      <Button variant="ghost" size="icon" className="h-6 w-6 text-zinc-500 hover:text-white">
                        <Copy className="h-3.5 w-3.5" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-6 w-6 text-zinc-500 hover:text-white">
                        <ThumbsUp className="h-3.5 w-3.5" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-6 w-6 text-zinc-500 hover:text-white">
                        <ThumbsDown className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  )}
                </div>
                {message.role === "user" && (
                  <div className="w-8 h-8 rounded-full bg-zinc-700 flex items-center justify-center flex-shrink-0">
                    <div className="text-white text-xs font-medium">You</div>
                  </div>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input area */}
          <div className="border-t border-white/10 p-4">
            <div className="flex items-end gap-2">
              <Textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a question about your data..."
                className="min-h-[60px] bg-zinc-800 border-zinc-700 text-white resize-none"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault()
                    handleSend()
                  }
                }}
              />
              <Button onClick={handleSend} className="bg-blue-600 hover:bg-blue-700 h-10 w-10 p-2">
                <Send className="h-5 w-5" />
              </Button>
            </div>
            <div className="mt-2 text-xs text-zinc-500 text-center">
              DataAgent can make mistakes. Consider checking important information.
            </div>
          </div>
        </div>
      </div>

      {/* File upload modal */}
      {showUploadModal && <FileUpload onClose={() => setShowUploadModal(false)} onUpload={handleFileUpload} />}
    </main>
  )
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium",
        active ? "bg-blue-600/20 text-blue-400" : "text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors",
      )}
    >
      {icon}
      <span>{label}</span>
    </div>
  )
}

