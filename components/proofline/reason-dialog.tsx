'use client'

import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

export type ReasonMode = 'correct' | 'reject'

const REASONS: Record<ReasonMode, string[]> = {
  correct: [
    'Wrong amount or action',
    'Outdated or wrong policy cited',
    'Missing customer context',
    'Tone or wording issue',
    'Other',
  ],
  reject: [
    'Recommendation not supported by evidence',
    'Possible fraud or abuse',
    'Customer not eligible',
    'Duplicate ticket',
    'Other',
  ],
}

export interface ReasonSubmission {
  category: string
  note: string
  corrected?: string
}

export function ReasonDialog({
  mode,
  open,
  initialCorrection,
  onClose,
  onSubmit,
}: {
  mode: ReasonMode
  open: boolean
  initialCorrection: string
  onClose: () => void
  onSubmit: (data: ReasonSubmission) => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const [category, setCategory] = useState(REASONS[mode][0])
  const [note, setNote] = useState('')
  const [corrected, setCorrected] = useState(initialCorrection)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) {
      setCategory(REASONS[mode][0])
      setNote('')
      setCorrected(initialCorrection)
      dialog.showModal()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open, mode, initialCorrection])

  const isCorrect = mode === 'correct'
  const valid = note.trim().length >= 5 && (!isCorrect || corrected.trim().length >= 5)

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-labelledby="reason-title"
      className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-xl border bg-card p-0 text-card-foreground shadow-2xl"
    >
      <form
        onSubmit={(e) => {
          e.preventDefault()
          if (!valid) return
          onSubmit({ category, note: note.trim(), corrected: isCorrect ? corrected.trim() : undefined })
        }}
        className="flex flex-col"
      >
        <div className="flex items-start justify-between gap-4 border-b px-5 py-4">
          <div className="flex flex-col gap-1">
            <h2 id="reason-title" className="text-base font-semibold">
              {isCorrect ? 'Correct recommendation' : 'Reject recommendation'}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Your reason is recorded in the audit trail and used to measure AI quality.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
            aria-label="Close"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="flex flex-col gap-4 px-5 py-4">
          {isCorrect && (
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="corrected">Corrected decision</Label>
              <Textarea
                id="corrected"
                value={corrected}
                onChange={(e) => setCorrected(e.target.value)}
                rows={2}
                required
              />
            </div>
          )}
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="category">Reason</Label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="h-9 rounded-md border border-input bg-card px-3 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {REASONS[mode].map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="note">Notes for the audit trail</Label>
            <Textarea
              id="note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={
                isCorrect
                  ? 'e.g. Customer already sent a photo in the original email.'
                  : 'e.g. Order shows as delivered undamaged per carrier scan.'
              }
              rows={3}
              required
              minLength={5}
            />
            <span className="text-xs text-muted-foreground">Minimum 5 characters.</span>
          </div>
        </div>

        <div className="flex justify-end gap-2 border-t bg-muted/50 px-5 py-3">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant={isCorrect ? 'default' : 'destructive'} disabled={!valid}>
            {isCorrect ? 'Save correction' : 'Reject recommendation'}
          </Button>
        </div>
      </form>
    </dialog>
  )
}
