//Drag-and-drop panel for adding nodes
export default function NodesPanel() {
  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div className="p-4">
      <h3 className="text-lg font-semibold mb-4 text-gray-800">Nodes Panel</h3>
      
      <div
        className="border-2 border-blue-500 bg-white rounded-md p-4 cursor-move hover:bg-blue-50 transition-colors"
        onDragStart={(event) => onDragStart(event, 'textNode')}
        draggable
      >
        <div className="flex items-center gap-2">
          <span className="text-2xl">💬</span>
          <span className="font-medium text-gray-700">Message</span>
        </div>
        <p className="text-xs text-gray-500 mt-1">Drag to canvas</p>
      </div>
    </div>
  );
}
