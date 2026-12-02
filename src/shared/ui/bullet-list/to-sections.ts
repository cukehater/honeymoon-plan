import { toBullets } from './to-bullets'

// 일정 설명 섹션. 순서는 docs/itinerary-description-rules.md와 같다.
const SECTION_TITLES = ['예약', '팁', '착장', '준비물']

type SectionType = { title: string | null; lines: string[] }

// 줄 전체가 `[섹션명]`이면 그 섹션으로 옮긴다. 첫 머리줄 앞 줄은 제목 없는 안내 섹션이다.
// 같은 머리줄이 다시 나오면 앞 섹션에 이어 붙여 제목이 겹치지 않게 한다.
export const toSections = (text: string): SectionType[] => {
  let current: SectionType = { title: null, lines: [] }
  const sections = [current]
  for (const line of toBullets(text)) {
    const title = /^\[(.+)\]$/.exec(line)?.[1]
    if (title && SECTION_TITLES.includes(title)) {
      const found = sections.find((s) => s.title === title)
      current = found ?? { title, lines: [] }
      if (!found) sections.push(current)
    } else current.lines.push(line)
  }
  return sections.filter((s) => s.lines.length > 0)
}
