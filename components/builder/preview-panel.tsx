'use client'

import { useState, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { Eye, Code, Download, Monitor, Smartphone, Tablet } from 'lucide-react'

interface PreviewPanelProps {
  code: string
}

type ViewMode = 'preview' | 'code'
type DeviceMode = 'desktop' | 'tablet' | 'mobile'

export function PreviewPanel({ code }: PreviewPanelProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('preview')
  const [deviceMode, setDeviceMode] = useState<DeviceMode>('desktop')

  const iframeContent = useMemo(() => {
    if (!code) return ''

    // Extract the JSX from the component function for rendering
    // We wrap it in a full HTML page with Tailwind CDN
    const jsxMatch = code.match(/return\s*\(([\s\S]*)\);?\s*\}/)
    const jsx = jsxMatch ? jsxMatch[1] : ''

    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
  </style>
</head>
<body>
  ${jsx}
</body>
</html>`
  }, [code])

  const handleExport = () => {
    if (!code) return
    const blob = new Blob([code], { type: 'text/typescript' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'generated-page.tsx'
    a.click()
    URL.revokeObjectURL(url)
  }

  const deviceWidths: Record<DeviceMode, string> = {
    desktop: '100%',
    tablet: '768px',
    mobile: '375px',
  }

  return (
    <div className="flex h-full flex-col bg-background">
      {/* Toolbar */}
      <div className="flex items-center justify-between border-b border-border px-4 py-2">
        <div className="flex items-center gap-1">
          <Button
            variant={viewMode === 'preview' ? 'secondary' : 'ghost'}
            size="sm"
            onClick={() => setViewMode('preview')}
            className="gap-1.5 text-xs"
          >
            <Eye className="h-3.5 w-3.5" />
            Preview
          </Button>
          <Button
            variant={viewMode === 'code' ? 'secondary' : 'ghost'}
            size="sm"
            onClick={() => setViewMode('code')}
            className="gap-1.5 text-xs"
          >
            <Code className="h-3.5 w-3.5" />
            Code
          </Button>
        </div>

        <div className="flex items-center gap-1">
          {viewMode === 'preview' && (
            <div className="flex items-center gap-0.5 mr-2">
              <Button
                variant={deviceMode === 'desktop' ? 'secondary' : 'ghost'}
                size="icon"
                className="h-7 w-7"
                onClick={() => setDeviceMode('desktop')}
              >
                <Monitor className="h-3.5 w-3.5" />
              </Button>
              <Button
                variant={deviceMode === 'tablet' ? 'secondary' : 'ghost'}
                size="icon"
                className="h-7 w-7"
                onClick={() => setDeviceMode('tablet')}
              >
                <Tablet className="h-3.5 w-3.5" />
              </Button>
              <Button
                variant={deviceMode === 'mobile' ? 'secondary' : 'ghost'}
                size="icon"
                className="h-7 w-7"
                onClick={() => setDeviceMode('mobile')}
              >
                <Smartphone className="h-3.5 w-3.5" />
              </Button>
            </div>
          )}

          <Button
            variant="ghost"
            size="sm"
            onClick={handleExport}
            disabled={!code}
            className="gap-1.5 text-xs"
          >
            <Download className="h-3.5 w-3.5" />
            Export
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto">
        {!code ? (
          <div className="flex h-full flex-col items-center justify-center text-center p-8">
            <div className="mb-4 h-16 w-16 rounded-2xl border border-dashed border-border flex items-center justify-center">
              <Eye className="h-6 w-6 text-muted-foreground/40" />
            </div>
            <p className="text-muted-foreground">Your preview will appear here</p>
            <p className="mt-1 text-sm text-muted-foreground/60">
              Enter a prompt in the chat to generate a website
            </p>
          </div>
        ) : viewMode === 'preview' ? (
          <div className="flex h-full justify-center bg-secondary/30 p-4">
            <div
              className="h-full overflow-hidden rounded-lg border border-border bg-background shadow-lg transition-all"
              style={{ width: deviceWidths[deviceMode], maxWidth: '100%' }}
            >
              <iframe
                srcDoc={iframeContent}
                title="Preview"
                className="h-full w-full"
                sandbox="allow-scripts"
              />
            </div>
          </div>
        ) : (
          <div className="h-full overflow-auto">
            <pre className="p-4 text-sm leading-relaxed">
              <code className="font-mono text-foreground">{code}</code>
            </pre>
          </div>
        )}
      </div>
    </div>
  )
}
