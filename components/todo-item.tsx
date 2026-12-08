"use client"

import { useRef, useState } from "react"
import { Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { deleteTodo, toggleTodo, updateTodo, type Todo } from "@/lib/todo-store"

export function TodoItem({ todo }: { todo: Todo }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(todo.text)
  // Escape로 취소한 직후 발생하는 blur가 저장하지 않도록 막는다
  const cancelled = useRef(false)

  function startEditing() {
    setDraft(todo.text)
    cancelled.current = false
    setEditing(true)
  }

  function commit() {
    if (cancelled.current) return
    const text = draft.trim()
    if (text && text !== todo.text) updateTodo(todo.id, text)
    setEditing(false)
  }

  function cancel() {
    cancelled.current = true
    setEditing(false)
  }

  return (
    <li className="flex items-center gap-3 rounded-lg border px-3 py-2">
      <Checkbox
        checked={todo.completed}
        onCheckedChange={() => toggleTodo(todo.id)}
        aria-label="완료 표시"
      />
      {editing ? (
        <Input
          autoFocus
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commit}
          onKeyDown={(e) => {
            if (e.nativeEvent.isComposing) return
            if (e.key === "Enter") commit()
            else if (e.key === "Escape") cancel()
          }}
          aria-label="할 일 수정"
          className="h-8 flex-1"
        />
      ) : (
        <span
          onDoubleClick={startEditing}
          className={cn(
            "flex-1 cursor-text break-all select-none",
            todo.completed && "text-muted-foreground line-through"
          )}
        >
          {todo.text}
        </span>
      )}
      <Button
        variant="ghost"
        size="icon-sm"
        onClick={() => deleteTodo(todo.id)}
        aria-label="삭제"
      >
        <Trash2 />
      </Button>
    </li>
  )
}
