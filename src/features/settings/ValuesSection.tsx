import { ChevronRight } from 'lucide-react'

const descriptions = new Map([
  ['Design with intention', 'I like knowing why something is there. Every decision should have a purpose, even the smallest ones.'],
  ['Design with integrity', "I believe good design earns trust by being honest, transparent and respectful of people's time."],
  ['Design with curiosity', "I enjoy asking questions, challenging assumptions and exploring ideas without knowing exactly where they'll lead."],
  ['Design with simplicity', 'I like breaking down complex problems and stripping things back until only the bits that matter are left.'],
  ['Design with empathy', 'What feels obvious to me might not be obvious to someone else. I try to keep that in mind whenever I design.'],
])

export function ValuesSection({ items, selectedValue, hasNavigated, onSelect }: {
  items: string[]
  selectedValue: string | null
  hasNavigated: boolean
  onSelect: (value: string) => void
}) {
  return (
    <div key={selectedValue ?? 'list'} className="values-pane" data-detail={Boolean(selectedValue)} data-navigated={hasNavigated}>
      {selectedValue ? (
        <div className="value-description">
          <p>{descriptions.get(selectedValue)}</p>
        </div>
      ) : (
        <ul className="settings-items values-list">
          {items.map((item) => (
            <li key={item} className="settings-item">
              {descriptions.has(item) ? (
                <button type="button" className="value-button" data-value={item} onClick={() => onSelect(item)}>
                  <span>{item}</span><ChevronRight aria-hidden="true" />
                </button>
              ) : <span>{item}</span>}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
