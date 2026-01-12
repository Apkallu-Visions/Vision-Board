import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface MoodImage {
  id: string;
  url: string;
  caption: string;
}

interface MoodBoardProps {
  images: MoodImage[];
  onChange: (images: MoodImage[]) => void;
}

export function MoodBoard({ images, onChange }: MoodBoardProps) {
  const [newUrl, setNewUrl] = useState('');

  const addImage = () => {
    if (newUrl.trim()) {
      onChange([...images, { id: Date.now().toString(), url: newUrl, caption: 'New reference' }]);
      setNewUrl('');
    }
  };

  const removeImage = (id: string) => {
    onChange(images.filter(img => img.id !== id));
  };

  const updateCaption = (id: string, caption: string) => {
    onChange(images.map(img => img.id === id ? { ...img, caption } : img));
  };

  return (
    <div className="space-y-4">
      <h3 className="text-amber-900">Mood Board</h3>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {images.map((img) => (
          <div key={img.id} className="relative group">
            <button
              onClick={() => removeImage(img.id)}
              className="absolute top-2 right-2 w-6 h-6 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center"
            >
              <X className="w-3 h-3" />
            </button>
            <div className="space-y-2">
              <ImageWithFallback
                src={img.url}
                alt={img.caption}
                className="w-full h-48 object-cover rounded-lg shadow-md"
              />
              <input
                type="text"
                value={img.caption}
                onChange={(e) => updateCaption(img.id, e.target.value)}
                className="w-full text-center text-sm text-amber-800 bg-transparent border-b border-transparent hover:border-amber-300 focus:border-amber-500 focus:outline-none"
                placeholder="Add caption..."
              />
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={newUrl}
          onChange={(e) => setNewUrl(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addImage()}
          placeholder="Paste image URL..."
          className="flex-1 px-4 py-2 border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
        />
        <Button onClick={addImage} className="bg-orange-500 hover:bg-orange-600">
          <Plus className="w-4 h-4 mr-1" />
          Add Reference
        </Button>
      </div>
    </div>
  );
}
