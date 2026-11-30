export { cn } from "cn"

// Due dates are stored as UTC midnight, so read them in UTC to keep the day.
export const toDateInput = (date?: Date | null) =>
  date ? date.toISOString().slice(0, 10) : ""

// Fixed locale so the server render and the browser print the same text.
export const formatDueDate = (date: Date) =>
  date.toLocaleDateString("en-US", { timeZone: "UTC", dateStyle: "medium" })

// Overdue = the due day is before today on the viewer's own calendar.
export const isOverdue = (date: Date) => {
  const now = new Date()
  return date < new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()))
}
