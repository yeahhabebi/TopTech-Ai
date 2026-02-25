'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ChatPanel } from '@/components/builder/chat-panel'
import { PreviewPanel } from '@/components/builder/preview-panel'
import { Button } from '@/components/ui/button'
import { Sparkles, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from '@/components/ui/resizable'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

export default function NewBuilderPage() {
  const router = useRouter()
  const [code, setCode] = useState('')
  const [messages, setMessages] = useState<Message[]>([])
  const [isGenerating, setIsGenerating] = useState(false)

  const handleGenerate = async (prompt: string) => {
    setIsGenerating(true)
    setMessages(prev => [...prev, { role: 'user', content: prompt }])

    try {
      // First create the project
      const projRes = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: prompt.slice(0, 60),
          description: prompt,
        }),
      })
      const project = await projRes.json()

      // Then generate code
      const genRes = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, projectId: project.id }),
      })
      const result = await genRes.json()

      setCode(result.code)
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: `I've generated a ${result.templateUsed} for you. You can see the live preview on the right panel, switch to code view, or export the file. Feel free to describe any changes you'd like.`,
        },
      ])

      // Redirect to the project-specific builder
      router.replace(`/builder/${project.id}`)
    } catch {
      setMessages(prev => [
        ...prev,
        { role: 'assistant', content: 'Something went wrong. Please try again.' },
      ])
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="flex h-svh flex-col">
      {/* Builder header */}
      <header className="flex h-12 items-center justify-between border-b border-border bg-background px-4">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
            <Link href="/dashboard">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-semibold text-foreground">New Project</span>
          </div>
        </div>
      </header>

      {/* Split pane */}
      <div className="flex-1 overflow-hidden">
        <ResizablePanelGroup direction="horizontal">
          <ResizablePanel defaultSize={35} minSize={25}>
            <ChatPanel
              onGenerate={handleGenerate}
              isGenerating={isGenerating}
              messages={messages}
            />
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize={65} minSize={30}>
            <PreviewPanel code={code} />
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </div>
  )
}
