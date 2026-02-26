//Real-time text editing panel
import { useState, useEffect } from 'react';

export default function SettingsPanel({ selectedNode, onBack, onUpdateText }) {
  const [text, setText] = useState(selectedNode.data.label || '');

  useEffect(() => {
    setText(selectedNode.data.label || '');
  }, [selectedNode]);

  const handleTextChange = (e) => {
    const newText = e.target.value;
    setText(newText);
    onUpdateText(selectedNode.id, newText);
  };

  return (
    <div className="p-4">
      <div className="flex items-center mb-4">
        <button
          onClick={onBack}
          className="text-gray-600 hover:text-gray-800 mr-2"
        >
          ← Back
        </button>
      </div>

      <h3 className="text-lg font-semibold mb-4 text-gray-800">Settings Panel</h3>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Text
        </label>
        <textarea
          value={text}
          onChange={handleTextChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows="4"
          placeholder="Enter message text..."
        />
      </div>
    </div>
  );
}
