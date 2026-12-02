import { BulletList } from './bullet-list'
import { toSections } from './to-sections'

// 일정 설명을 섹션별 점 목록으로 보여준다. 제목 없는 안내 섹션은 라벨을 달지 않는다.
export const SectionList = ({ text, className = '' }: { text: string; className?: string }) => (
  <div className={`space-y-2 ${className}`}>
    {toSections(text).map((section) => (
      <div key={section.title ?? '안내'}>
        {section.title && <p className="text-[12px] font-semibold text-fg">{section.title}</p>}
        <BulletList text={section.lines.join('\n')} />
      </div>
    ))}
  </div>
)
