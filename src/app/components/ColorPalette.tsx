import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { Button } from './ui/button';

interface Color {
  id: string;
  name: string;
  hex: string;
}

export function ColorPalette() {
  const [colors, setColors] = useState<Color[]>([
    { id: '1', name: 'Honey Gold', hex: '#F4A460' },
    { id: '2', name: 'Saffron', hex: '#F4A742' },
    { id: '3', name: 'Marigold', hex: '#FFAA33' },
    { id: '4', name: 'Amber', hex: '#FFBF00' },
    { id: '5', name: 'Butter Yellow', hex: '#FFFACD' },
    { id: '6', name: 'White Gold', hex: '#FFE5B4' },
  ]);

  const addColor = () => {
    setColors([...colors, { id: Date.now().toString(), name: 'New Color', hex: '#FFFFFF' }]);
  };

  const removeColor = (id: string) => {
    setColors(colors.filter(c => c.id !== id));
  };

  const updateColor = (id: string, field: 'name' | 'hex', value: string) => {
    setColors(colors.map(c => c.id === id ? { ...c, [field]: value } : c));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-amber-900">Color Palette</h3>
        <Button onClick={addColor} size="sm" className="bg-orange-500 hover:bg-orange-600">
          <Plus className="w-4 h-4 mr-1" />
          Add Color
        </Button>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {colors.map((color) => (
          <div key={color.id} className="relative group">
            <button
              onClick={() => removeColor(color.id)}
              className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center"
            >
              <X className="w-3 h-3" />
            </button>
            <div className="space-y-2">
              <div
                className="w-full h-24 rounded-lg shadow-md cursor-pointer"
                style={{ backgroundColor: color.hex }}
                onClick={() => {
                  const input = document.getElementById(`color-${color.id}`) as HTMLInputElement;
                  input?.click();
                }}
              />
              <input
                id={`color-${color.id}`}
                type="color"
                value={color.hex}
                onChange={(e) => updateColor(color.id, 'hex', e.target.value)}
                className="hidden"
              />
              <input
                type="text"
                value={color.name}
                onChange={(e) => updateColor(color.id, 'name', e.target.value)}
                className="w-full text-center text-amber-900 bg-transparent border-b border-transparent hover:border-amber-300 focus:border-amber-500 focus:outline-none"
              />
              <input
                type="text"
                value={color.hex}
                onChange={(e) => updateColor(color.id, 'hex', e.target.value)}
                className="w-full text-center text-amber-700 text-sm bg-transparent border-b border-transparent hover:border-amber-300 focus:border-amber-500 focus:outline-none font-mono"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
