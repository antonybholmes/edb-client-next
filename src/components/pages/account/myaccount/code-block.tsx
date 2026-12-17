import { useState } from 'react'

import { VCenterRow } from '@/layout/v-center-row'

import { Check, Copy } from 'lucide-react'

const COPY_TIMEOUT_MS = 2000

export function CodeBlock({
  text,
  title = 'Copy code to clipboard',
}: {
  text: string
  title?: string
}) {
  const [copiedId, setCopiedId] = useState(false)

  function handleCopyId() {
    navigator.clipboard.writeText(text)
    setCopiedId(true)
    setTimeout(() => setCopiedId(false), COPY_TIMEOUT_MS)
  }

  return (
    <VCenterRow className="justify-between gap-3 bg-faint border border-border rounded-theme px-3 py-2">
      <code className="text-xs font-mono whitespace-pre-wrap break-all">
        {text}
      </code>
      <button
        type="button"
        onClick={handleCopyId}
        className="text-foreground/50 hover:text-foreground trans-color cursor-pointer"
        aria-label={title}
        title={title}
      >
        {copiedId ? (
          <Check className="w-4 h-4 text-emerald-600" />
        ) : (
          <Copy className="w-4 h-4" />
        )}
      </button>
    </VCenterRow>
  )
}
