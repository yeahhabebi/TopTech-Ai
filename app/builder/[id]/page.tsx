'use client'

import { useState, useEffect, use } from 'react'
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

export default function BuilderPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [code, setCode] = useState('')
  const [projectName, setProjectName] = useState('Project')
  const [messages, setMessages] = useState<Message[]>([])
  const [isGenerating, setIsGenerating] = useState(false)

  // Load existing project
  useEffect(() => {
    async function loadProject() {
      try {
        const res = await fetch(`/api/projects`)
        const projects = await res.json()
        const project = Array.isArray(projects)
          ? projects.find((p: { id: string }) => p.id === id)
          : null

        if (project) {
          setProjectName(project.name)
          if (project.generated_code) {
            setCode(project.generated_code)
            setMessages([
              { role: 'assistant', content: `Welcome back! Your ${project.name} project is loaded. Describe any changes you'd like to make.` },
            ])
          }
        }
      } catch {
        // Silently handle error
      }
    }
    loadProject()
  }, [id])

  const handleGenerate = async (prompt: string) => {
    setIsGenerating(true)
    setMessages(prev => [...prev, { role: 'user', content: prompt }])

    try {
      const genRes = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, projectId: id }),
      })
      const result = await genRes.json()

      setCode(result.code)
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: `I've generated a ${result.templateUsed} for you. The preview is updated on the right. You can switch between preview and code view, or export the file.`,
        },
      ])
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
            <span className="text-sm font-semibold text-foreground">{projectName}</span>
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
