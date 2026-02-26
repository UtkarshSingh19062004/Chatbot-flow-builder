//Custom node with source/target handles
import { Handle, Position } from 'reactflow';

export default function TextNode({ data, selected }) {
  return (
    <div
      className={`px-4 py-3 shadow-md rounded-md bg-white border-2 min-w-[200px] ${
        selected ? 'border-blue-500' : 'border-gray-300'
      }`}
    >
      <Handle type="target" position={Position.Left} className="w-3 h-3" />
      
      <div className="flex items-center gap-2 mb-2">
        <div className="text-sm font-semibold text-gray-700">💬 Message</div>
      </div>
      
      <div className="text-sm text-gray-600">
        {data.label || 'Text Message'}
      </div>

      <Handle type="source" position={Position.Right} className="w-3 h-3" />
    </div>
  );
}
