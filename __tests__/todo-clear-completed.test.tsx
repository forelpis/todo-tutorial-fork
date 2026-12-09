import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"

import { TodoApp } from "@/components/todo-app"

const SEED = [
  { id: "1", text: "장보기", completed: true },
  { id: "2", text: "청소하기", completed: false },
  { id: "3", text: "운동하기", completed: true },
]

function setup(seed = SEED) {
  window.localStorage.setItem("todos", JSON.stringify(seed))
  const user = userEvent.setup()
  render(<TodoApp />)
  const clearButton = () =>
    screen.getByRole("button", { name: /완료 항목 지우기/ })
  const itemTexts = () =>
    screen.queryAllByRole("listitem").map((li) => li.textContent)
  return { user, clearButton, itemTexts }
}

describe("TodoApp 완료 항목 지우기", () => {
  it("1. 버튼에 완료 항목 개수가 표시된다", () => {
    const { clearButton } = setup()

    expect(clearButton()).toHaveTextContent("완료 항목 지우기 (2)")
    expect(clearButton()).toBeEnabled()
  })

  it("2. 누르면 완료 항목만 지워지고 미완료 항목은 남는다", async () => {
    const { user, clearButton, itemTexts } = setup()

    await user.click(clearButton())

    expect(itemTexts()).toEqual(["청소하기"])
    expect(JSON.parse(window.localStorage.getItem("todos")!)).toEqual([
      { id: "2", text: "청소하기", completed: false },
    ])
    expect(clearButton()).toHaveTextContent("완료 항목 지우기 (0)")
    expect(clearButton()).toBeDisabled()
  })

  it("3. 완료 항목이 없으면 버튼이 비활성화된다", () => {
    const { clearButton } = setup([
      { id: "1", text: "청소하기", completed: false },
    ])

    expect(clearButton()).toBeDisabled()
  })

  it("4. 할 일을 완료로 체크하면 버튼 개수가 늘어난다", async () => {
    const { user, clearButton } = setup()

    await user.click(screen.getByRole("checkbox", { name: "청소하기 완료" }))

    expect(clearButton()).toHaveTextContent("완료 항목 지우기 (3)")
  })
})
