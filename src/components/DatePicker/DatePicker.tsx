import { useEffect, useRef, useState } from 'react'
import Icon from '../Icon'
import styles from './DatePicker.module.css'

interface DatePickerProps {
  /** "YYYY-MM-DD" or "" */
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

const pad = (n: number) => String(n).padStart(2, '0')
const toISO = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

function parseISO(s: string): Date | null {
  if (!s) return null
  const [y, m, d] = s.split('-').map(Number)
  if (!y || !m || !d) return null
  return new Date(y, m - 1, d)
}

const sameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate()

/** Brand-styled date picker — replaces the native (un-stylable) date popup. */
export default function DatePicker({
  value,
  onChange,
  placeholder = 'Select a date',
}: DatePickerProps) {
  const selected = parseISO(value)
  const [open, setOpen] = useState(false)
  const [view, setView] = useState<Date>(() => selected ?? new Date())
  const wrapRef = useRef<HTMLDivElement>(null)

  // Jump the calendar to the selected month each time it opens
  useEffect(() => {
    if (open && selected) setView(selected)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  useEffect(() => {
    if (!open) return
    const onDoc = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDoc)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const year = view.getFullYear()
  const month = view.getMonth()
  const today = new Date()
  const firstWeekday = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const cells: (Date | null)[] = []
  for (let i = 0; i < firstWeekday; i++) cells.push(null)
  for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d))

  const pick = (d: Date) => {
    onChange(toISO(d))
    setOpen(false)
  }

  return (
    <div className={styles.wrap} ref={wrapRef}>
      <button
        type="button"
        className={styles.trigger}
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <span className={selected ? styles.value : styles.placeholder}>
          {selected
            ? `${selected.getDate()} ${MONTHS[selected.getMonth()]} ${selected.getFullYear()}`
            : placeholder}
        </span>
        <Icon name="calendar" size={18} />
      </button>

      {open && (
        <div className={styles.popover} role="dialog" aria-label="Choose date">
          <div className={styles.head}>
            <button
              type="button"
              className={styles.nav}
              onClick={() => setView(new Date(year, month - 1, 1))}
              aria-label="Previous month"
            >
              ‹
            </button>
            <span className={styles.monthLabel}>
              {MONTHS[month]} {year}
            </span>
            <button
              type="button"
              className={styles.nav}
              onClick={() => setView(new Date(year, month + 1, 1))}
              aria-label="Next month"
            >
              ›
            </button>
          </div>

          <div className={styles.weekdays}>
            {WEEKDAYS.map((w) => (
              <span key={w}>{w}</span>
            ))}
          </div>

          <div className={styles.grid}>
            {cells.map((d, i) =>
              d === null ? (
                <span key={`e${i}`} className={styles.empty} />
              ) : (
                <button
                  type="button"
                  key={toISO(d)}
                  className={`${styles.day} ${
                    selected && sameDay(d, selected) ? styles.selected : ''
                  } ${sameDay(d, today) ? styles.today : ''}`}
                  onClick={() => pick(d)}
                >
                  {d.getDate()}
                </button>
              ),
            )}
          </div>

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.clear}
              onClick={() => {
                onChange('')
                setOpen(false)
              }}
            >
              Clear
            </button>
            <button
              type="button"
              className={styles.todayBtn}
              onClick={() => pick(new Date())}
            >
              Today
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
