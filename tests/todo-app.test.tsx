import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { TodoApp } from "@/components/todo-app"

function setup() {
  const user = userEvent.setup()
  const utils = render(<TodoApp />)
  return { user, ...utils }
}

async function addTodo(user: ReturnType<typeof userEvent.setup>, text: string) {
  await user.type(screen.getByLabelText("새 할 일"), `${text}{Enter}`)
}

function itemTexts() {
  return screen.queryAllByRole("listitem").map((li) => li.textContent)
}

function getItem(text: string) {
  return screen.getByText(text).closest("li") as HTMLElement
}

describe("TodoApp", () => {
  it("1. 입력 후 Enter를 누르면 목록 맨 위에 추가된다", async () => {
    const { user } = setup()
    await addTodo(user, "청소하기")
    await addTodo(user, "장보기")

    expect(itemTexts()).toEqual(["장보기", "청소하기"])
    expect(screen.getByLabelText("새 할 일")).toHaveValue("")
  })

  it("2. 체크박스를 클릭하면 완료로 표시되고 취소선이 그어진다", async () => {
    const { user } = setup()
    await addTodo(user, "장보기")

    const checkbox = within(getItem("장보기")).getByRole("checkbox")
    expect(checkbox).not.toBeChecked()
    expect(screen.getByText("장보기")).not.toHaveClass("line-through")

    await user.click(checkbox)

    expect(checkbox).toBeChecked()
    expect(screen.getByText("장보기")).toHaveClass("line-through")
  })

  it("3. 삭제 버튼을 클릭하면 그 항목만 사라진다", async () => {
    const { user } = setup()
    await addTodo(user, "장보기")
    await addTodo(user, "운동하기")

    await user.click(
      within(getItem("운동하기")).getByRole("button", { name: /삭제/ })
    )

    expect(itemTexts()).toEqual(["장보기"])
  })

  it("4. 더블클릭해 고치면 그 자리에서 텍스트가 바뀐다", async () => {
    const { user } = setup()
    await addTodo(user, "청소하기")
    await addTodo(user, "장보기")
    await addTodo(user, "운동하기")

    await user.dblClick(screen.getByText("장보기"))
    const editInput = screen.getByLabelText("할 일 수정")
    expect(editInput).toHaveValue("장보기")

    await user.clear(editInput)
    await user.type(editInput, "우유 사기{Enter}")

    expect(screen.queryByLabelText("할 일 수정")).not.toBeInTheDocument()
    // 순서(위치)가 그대로인지 확인
    expect(itemTexts()).toEqual(["운동하기", "우유 사기", "청소하기"])
  })

  it("5. 새로고침해도 목록과 완료 표시가 남아 있다", async () => {
    const { user, unmount } = setup()
    await addTodo(user, "청소하기")
    await addTodo(user, "장보기")
    await user.click(within(getItem("장보기")).getByRole("checkbox"))

    // 새로고침: 화면을 없애고, 모듈(메모리 상태)까지 새로 불러온 뒤 다시 렌더링
    unmount()
    vi.resetModules()
    const { TodoApp: FreshTodoApp } = await import("@/components/todo-app")
    render(<FreshTodoApp />)

    expect(itemTexts()).toEqual(["장보기", "청소하기"])
    expect(within(getItem("장보기")).getByRole("checkbox")).toBeChecked()
    expect(screen.getByText("장보기")).toHaveClass("line-through")
    expect(within(getItem("청소하기")).getByRole("checkbox")).not.toBeChecked()
  })
})
