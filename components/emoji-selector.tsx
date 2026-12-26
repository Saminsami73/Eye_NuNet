"use client"

interface EmojiSelectorProps {
  onEmojiSelect: (emoji: string) => void
  disabled: boolean
  selectedEmoji: string
  emojiList: string[]
  mono?: boolean
}

export function EmojiSelector({
  onEmojiSelect,
  disabled,
  selectedEmoji,
  emojiList,
  mono = false,
}: EmojiSelectorProps) {
  return (
    <div className="mt-2 flex flex-wrap gap-1.5">
      {emojiList.map((emoji) => {
        const isSelected = emoji === selectedEmoji
        return (
          <button
            key={emoji}
            type="button"
            onClick={() => onEmojiSelect(emoji)}
            disabled={disabled}
            aria-label={`Select carrier ${emoji}`}
            aria-pressed={isSelected}
            className={`flex h-9 w-9 items-center justify-center rounded border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)] disabled:cursor-not-allowed disabled:opacity-40 ${
              mono ? "font-mono-code text-sm" : "text-base"
            } ${
              isSelected
                ? "border-[var(--amber)] bg-[var(--amber-soft)] text-[var(--ink)]"
                : "border-[var(--rule)] bg-[var(--bg)] text-[var(--ink-muted)] hover:border-[var(--rule-strong)] hover:text-[var(--ink)]"
            }`}
          >
            {emoji}
          </button>
        )
      })}
    </div>
  )
}
