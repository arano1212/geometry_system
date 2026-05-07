import FormulaCard from './FormulaCard'
import { geometryData } from '../data/geometryData'

export default function GeometrySection() {
  return (
    <section className="max-w-7xl mx-auto p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {geometryData.map((item, index) => (
          <FormulaCard key={index} item={item} />
        ))}
      </div>
    </section>
  )
}