"use client"

import { useEffect, useId, useState } from "react"

import { TodoItem } from "@/components/todo-item"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import {
  addTodo,
  clearTodos,
  saveTodos,
  setAutoSave,
  useTodoState,
} from "@/lib/todo-store"

export function TodoApp() {
  const { todos, autoSave, dirty } = useTodoState()
  const [text, setText] = useState("")
  const autoSaveId = useId()

  // 저장하지 않은 변경이 있는 채로 창을 닫거나 새로고침하면 경고
  useEffect(() => {
    if (!dirty) return
    const onBeforeUnload = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener("beforeunload", onBeforeUnload)
    return () => window.removeEventListener("beforeunload", onBeforeUnload)
  }, [dirty])

  function clearAll() {
    if (window.confirm("할 일을 모두 삭제할까요?")) clearTodos()
  }

  return (
    <div className="flex flex-col gap-4">
      <Input
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          // 한글 IME 조합 중 Enter는 무시 (중복 추가 방지)
          if (e.key !== "Enter" || e.nativeEvent.isComposing) return
          const trimmed = text.trim()
          if (!trimmed) return
          addTodo(trimmed)
          setText("")
        }}
        placeholder="할 일을 입력하고 Enter"
        aria-label="새 할 일"
      />

      <div className="flex items-center gap-3">
        <label
          htmlFor={autoSaveId}
          className="flex cursor-pointer items-center gap-2"
        >
          <Switch
            id={autoSaveId}
            checked={autoSave}
            onCheckedChange={setAutoSave}
          />
          자동 저장
        </label>
        <span className="text-xs text-muted-foreground" aria-live="polite">
          {dirty ? "저장하지 않은 변경 있음" : "저장됨"}
        </span>
        <div className="ml-auto flex gap-2">
          {!autoSave && (
            <Button size="sm" onClick={saveTodos} disabled={!dirty}>
              저장
            </Button>
          )}
          <Button
            size="sm"
            variant="destructive"
            onClick={clearAll}
            disabled={todos.length === 0}
          >
            전체 삭제
          </Button>
        </div>
      </div>

      {todos.length === 0 ? (
        <p className="text-center text-muted-foreground">할 일이 없습니다</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {todos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} />
          ))}
        </ul>
      )}
    </div>
  )
}
