import { describe, expect, it } from 'vitest'

import { toSections } from './to-sections'

describe('toSections', () => {
  it('머리줄이 없으면 제목 없는 섹션 하나', () => {
    expect(toSections('도보 7분\n영업 10시')).toEqual([
      { title: null, lines: ['도보 7분', '영업 10시'] },
    ])
  })

  it('머리줄마다 섹션을 나누고 빈 섹션은 버린다', () => {
    expect(toSections('[예약]\n예약 완료\n[팁]\n[착장]\n코트')).toEqual([
      { title: '예약', lines: ['예약 완료'] },
      { title: '착장', lines: ['코트'] },
    ])
  })

  it('같은 머리줄이 다시 나오면 앞 섹션에 이어 붙인다', () => {
    expect(toSections('[팁]\n가\n[착장]\n코트\n[팁]\n나')).toEqual([
      { title: '팁', lines: ['가', '나'] },
      { title: '착장', lines: ['코트'] },
    ])
  })

  it('정해지지 않은 대괄호 줄은 일반 줄로 둔다', () => {
    expect(toSections('안내\n[메모]')).toEqual([{ title: null, lines: ['안내', '[메모]'] }])
  })
})
