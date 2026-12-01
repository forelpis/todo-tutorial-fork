import type { Metadata } from "next"
import Link from "next/link"

import { AuroraText } from "@/components/ui/aurora-text"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export const metadata: Metadata = {
  title: "사용법 안내 | todo",
  description: "Todo 앱의 기능과 사용 방법을 안내합니다.",
}

interface GuideSection {
  title: string
  description: string
  steps: string[]
}

const SECTIONS: GuideSection[] = [
  {
    title: "할 일 추가하기",
    description: "'할 일 추가' 카드에서 새 할 일을 등록합니다.",
    steps: [
      "입력창에 할 일을 적고 Enter 키를 누르거나 '추가' 버튼을 누릅니다.",
      "마감일, 우선순위(높음·보통·낮음), 카테고리(업무·개인·쇼핑)를 선택할 수 있습니다. 선택하지 않으면 우선순위는 '보통', 카테고리는 '없음'이 됩니다.",
      "내용이 비어 있으면 추가되지 않고, 선택해 둔 값은 그대로 유지됩니다.",
      "새로 추가한 할 일은 목록 맨 위에 나타납니다.",
    ],
  },
  {
    title: "완료 · 수정 · 삭제",
    description: "목록의 각 항목에서 바로 관리합니다.",
    steps: [
      "왼쪽 체크박스를 누르면 완료로 표시되고, 다시 누르면 완료가 취소됩니다.",
      "할 일 제목을 더블클릭하면 수정할 수 있습니다. Enter로 저장하고 Esc로 취소합니다.",
      "수정 중 내용을 모두 지우고 저장하면 해당 할 일이 삭제됩니다.",
      "오른쪽 끝의 X 버튼을 누르면 바로 삭제됩니다.",
    ],
  },
  {
    title: "검색 · 필터 · 정렬",
    description: "할 일이 많아져도 원하는 것만 골라 볼 수 있습니다.",
    steps: [
      "검색창에 단어를 입력하면 제목에 그 단어가 포함된 할 일만 보입니다. 대소문자는 구분하지 않습니다.",
      "상태 필터로 전체 · 진행중 · 완료 항목을 나눠 볼 수 있습니다.",
      "카테고리 필터로 전체 · 업무 · 개인 · 쇼핑 중 하나만 모아 볼 수 있습니다.",
      "정렬은 생성일순(최신 먼저) · 이름순(가나다) · 마감일순(가까운 날짜 먼저, 마감일 없는 항목은 맨 뒤) 중에서 고릅니다.",
      "검색·필터·정렬은 화면에서 보이는 방식만 바꾸며, 새로고침하면 처음 상태로 돌아갑니다.",
    ],
  },
  {
    title: "저장과 다크 모드",
    description: "별도의 로그인이나 설정 없이 바로 사용할 수 있습니다.",
    steps: [
      "할 일은 이 브라우저의 localStorage에 자동으로 저장됩니다. 새로고침하거나 창을 닫았다 열어도 그대로 남아 있습니다.",
      "다른 브라우저나 기기와는 동기화되지 않으며, 브라우저 데이터를 지우면 할 일도 함께 사라집니다.",
      "입력창이 아닌 곳에서 d 키를 누르면 라이트 / 다크 모드가 전환됩니다.",
    ],
  },
]

export default function GuidePage() {
  return (
    <div className="flex min-h-svh justify-center p-6">
      <div className="flex w-full max-w-md min-w-0 flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight">
            📖 <AuroraText>사용법</AuroraText>
          </h1>
          <p className="text-sm text-muted-foreground">
            Todo 앱의 기능을 한눈에 살펴보세요.
          </p>
        </div>

        {SECTIONS.map((section) => (
          <Card key={section.title}>
            <CardHeader>
              <CardTitle>{section.title}</CardTitle>
              <CardDescription>{section.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="flex list-disc flex-col gap-2 pl-4">
                {section.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}

        <Link
          href="/"
          className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
        >
          ← 할 일 목록으로 돌아가기
        </Link>
      </div>
    </div>
  )
}
