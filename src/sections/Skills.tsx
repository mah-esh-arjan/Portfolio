import Section from '../components/Section'
import SkillIcon from '../components/SkillIcon'
import { skills, learning } from '../data/portfolio'

function Group({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="card">
      <h3 className="text-base mb-3">{title}</h3>
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(5.5rem,1fr))] gap-x-2 gap-y-5">
        {items.map((item) => (
          <li key={item} className="skill">
            <SkillIcon name={item} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="grid gap-4 md:grid-cols-2">
        {Object.entries(skills).map(([title, items]) => (
          <Group key={title} title={title} items={items} />
        ))}
        <div className="md:col-span-2">
          <Group title="Currently learning" items={learning} />
        </div>
      </div>
    </Section>
  )
}
