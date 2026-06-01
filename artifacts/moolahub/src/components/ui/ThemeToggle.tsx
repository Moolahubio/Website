import { useTheme, type ThemeMode } from "../../theme/ThemeProvider"

const modes: { id: ThemeMode; label: string; icon: string }[] = [
  { id: "light", label: "Light", icon: "☀" },
  { id: "dark", label: "Dark", icon: "☾" },
  { id: "system", label: "System", icon: "◐" },
]

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { mode, setMode } = useTheme()

  return (
    <div
      className={`inline-flex items-center rounded-full border border-line bg-paper p-1 ${className}`}
      role="group"
      aria-label="Theme"
    >
      {modes.map((item) => (
        <button
          key={item.id}
          type="button"
          aria-pressed={mode === item.id}
          aria-label={`${item.label} theme`}
          title={`${item.label} theme`}
          onClick={() => setMode(item.id)}
          className={`inline-flex h-8 min-w-8 items-center justify-center rounded-full px-2 text-[0.9375rem] transition-colors ${
            mode === item.id
              ? "bg-jade text-paper shadow-sm"
              : "text-ink-muted hover:text-ink"
          }`}
        >
          <span aria-hidden="true">{item.icon}</span>
        </button>
      ))}
    </div>
  )
}
