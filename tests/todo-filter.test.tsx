import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { beforeEach, describe, expect, it } from "vitest"

import { TodoApp } from "@/components/todo-app"
import type { Todo } from "@/hooks/use-todos"

// 완료 2개, 미완료 3개
const TODOS: Todo[] = [
  { id: "1", text: "장보기", completed: true },
  { id: "2", text: "청소하기", completed: false },
  { id: "3", text: "운동하기", completed: true },
  { id: "4", text: "책 읽기", completed: false },
  { id: "5", text: "빨래하기", completed: false },
]

function setup() {
  const user = userEvent.setup()
  render(<TodoApp />)
  return { user }
}

function itemTexts() {
  return screen.queryAllByRole("listitem").map((li) => li.textContent)
}

function filterButton(name: "전체" | "진행중" | "완료") {
  return screen.getByRole("button", { name })
}

describe("TodoApp 필터", () => {
  beforeEach(() => {
    localStorage.setItem("todos", JSON.stringify(TODOS))
  })

  it("처음에는 '전체' 필터가 선택되어 있다", () => {
    setup()
    expect(filterButton("전체")).toHaveAttribute("aria-pressed", "true")
    expect(filterButton("진행중")).toHaveAttribute("aria-pressed", "false")
    expect(filterButton("완료")).toHaveAttribute("aria-pressed", "false")
  })

  it("1. '전체'를 선택하면 5개가 모두 보인다", async () => {
    const { user } = setup()
    await user.click(filterButton("완료"))
    await user.click(filterButton("전체"))

    expect(filterButton("전체")).toHaveAttribute("aria-pressed", "true")
    expect(itemTexts()).toEqual([
      "장보기",
      "청소하기",
      "운동하기",
      "책 읽기",
      "빨래하기",
    ])
  })

  it("2. '진행중'을 선택하면 미완료 3개만 보인다", async () => {
    const { user } = setup()
    await user.click(filterButton("진행중"))

    expect(filterButton("진행중")).toHaveAttribute("aria-pressed", "true")
    expect(itemTexts()).toEqual(["청소하기", "책 읽기", "빨래하기"])
  })

  it("3. '완료'를 선택하면 완료 2개만 보인다", async () => {
    const { user } = setup()
    await user.click(filterButton("완료"))

    expect(filterButton("완료")).toHaveAttribute("aria-pressed", "true")
    expect(itemTexts()).toEqual(["장보기", "운동하기"])
  })

  it("4. '완료' 필터에서 체크를 풀면 그 항목이 사라진다", async () => {
    const { user } = setup()
    await user.click(filterButton("완료"))

    const item = screen.getByText("장보기").closest("li") as HTMLElement
    await user.click(within(item).getByRole("checkbox"))

    expect(itemTexts()).toEqual(["운동하기"])
    // '진행중'으로 옮겨 갔는지 확인
    await user.click(filterButton("진행중"))
    expect(itemTexts()).toEqual(["장보기", "청소하기", "책 읽기", "빨래하기"])
  })

  it("5. '완료' 필터에서 새 Todo를 추가하면 '전체'로 바뀌고 새 항목이 보인다", async () => {
    const { user } = setup()
    await user.click(filterButton("완료"))

    await user.type(screen.getByLabelText("새 할 일"), "우유 사기{Enter}")

    expect(filterButton("전체")).toHaveAttribute("aria-pressed", "true")
    expect(filterButton("완료")).toHaveAttribute("aria-pressed", "false")
    expect(itemTexts()).toEqual([
      "우유 사기",
      "장보기",
      "청소하기",
      "운동하기",
      "책 읽기",
      "빨래하기",
    ])
  })
})
