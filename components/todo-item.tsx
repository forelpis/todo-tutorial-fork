"use client";

import { useEffect, useRef, useState } from "react";
import { CalendarBlankIcon, XIcon } from "@phosphor-icons/react";
import {
  CATEGORY_META,
  DEFAULT_PRIORITY,
  PRIORITY_META,
  type Priority,
  type Todo,
} from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

// 우선순위별 좌측 강조선 색상.
const PRIORITY_ACCENT: Record<Priority, string> = {
  high: "border-l-destructive",
  medium: "border-l-amber-500",
  low: "border-l-border",
};

// 로컬 시간대 기준 오늘 날짜("YYYY-MM-DD"). 마감일 문자열과 사전순으로 비교한다.
function todayString(): string {
  const now = new Date();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${mm}-${dd}`;
}

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
}

export function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [editing]);

  function startEditing() {
    setDraft(todo.text);
    setEditing(true);
  }

  function commit() {
    setEditing(false);
    onEdit(todo.id, draft);
  }

  function cancel() {
    setEditing(false);
    setDraft(todo.text);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    // IME 조합 중(한글 등)에 확정용으로 누른 Enter는 무시한다.
    if (event.nativeEvent.isComposing) return;
    if (event.key === "Enter") {
      event.preventDefault();
      commit();
    } else if (event.key === "Escape") {
      event.preventDefault();
      cancel();
    }
  }

  const priority = PRIORITY_META[todo.priority] ?? PRIORITY_META[DEFAULT_PRIORITY];
  const category = todo.category ? CATEGORY_META[todo.category] : undefined;
  const overdue =
    !!todo.dueDate && !todo.completed && todo.dueDate < todayString();

  return (
    <li
      className={cn(
        "group flex items-start gap-3 rounded-lg border border-l-4 bg-card px-3 py-2.5 shadow-xs transition-colors hover:bg-muted/40",
        PRIORITY_ACCENT[todo.priority] ?? PRIORITY_ACCENT[DEFAULT_PRIORITY],
        todo.completed && "opacity-60"
      )}
    >
      <Checkbox
        checked={todo.completed}
        onCheckedChange={() => onToggle(todo.id)}
        aria-label={todo.completed ? "완료 취소" : "완료로 표시"}
        className="mt-0.5"
      />

      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        {editing ? (
          <Input
            ref={inputRef}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={commit}
            className="h-7"
            aria-label="할 일 편집"
          />
        ) : (
          <span
            onDoubleClick={startEditing}
            className={cn(
              "cursor-pointer text-sm leading-snug break-words",
              todo.completed && "text-muted-foreground line-through"
            )}
          >
            {todo.text}
          </span>
        )}

        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className={cn(
              "shrink-0 rounded-full border px-2 py-0.5 text-[0.625rem] font-medium leading-none",
              priority.badgeClass
            )}
          >
            {priority.label}
          </span>

          {category && (
            <span
              className={cn(
                "shrink-0 rounded-full border px-2 py-0.5 text-[0.625rem] font-medium leading-none",
                category.badgeClass
              )}
            >
              {category.label}
            </span>
          )}

          {todo.dueDate && (
            <span
              className={cn(
                "inline-flex shrink-0 items-center gap-1 text-xs tabular-nums",
                overdue
                  ? "font-medium text-destructive"
                  : "text-muted-foreground"
              )}
            >
              <CalendarBlankIcon aria-hidden className="size-3.5" />
              {todo.dueDate}
              {overdue && <span className="sr-only">(기한 지남)</span>}
            </span>
          )}
        </div>
      </div>

      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="size-7 shrink-0 text-muted-foreground hover:text-destructive"
        onClick={() => onDelete(todo.id)}
        aria-label="삭제"
      >
        <XIcon />
      </Button>
    </li>
  );
}
