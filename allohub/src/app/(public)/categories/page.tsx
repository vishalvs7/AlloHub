import Link from 'next/link';
import { Card } from '@/components/ui/Card';

const categories = [
  { name: 'Steel', icon: '🏗️', count: 45, description: 'Structural steel, TMT bars, sheets' },
  { name: 'Cement', icon: '🧱', count: 32, description: 'Portland, PPC, white cement' },
  { name: 'Tiles', icon: '🔲', count: 28, description: 'Floor, wall, bathroom tiles' },
  { name: 'Pipes', icon: '🔧', count: 24, description: 'PVC, CPVC, metal pipes' },
  { name: 'Electrical', icon: '⚡', count: 38, description: 'Wires, switches, panels' },
  { name: 'Paint', icon: '🎨', count: 19, description: 'Emulsion, enamel, primer' },
  { name: 'Hardware', icon: '🔩', count: 41, description: 'Nuts, bolts, tools' },
  { name: 'Wood', icon: '🪵', count: 15, description: 'Plywood, lumber, veneers' },
];

export default function CategoriesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-[#02074C] mb-4">Product Categories</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Browse products by category to find exactly what you need
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {categories.map((category) => (
          <Link href={`/categories/${category.name.toLowerCase()}`} key={category.name}>
            <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
              <div className="text-4xl mb-3">{category.icon}</div>
              <h3 className="text-xl font-semibold mb-1">{category.name}</h3>
              <p className="text-gray-600 text-sm mb-2">{category.description}</p>
              <p className="text-[#02074C] text-sm font-medium">{category.count} products</p>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}