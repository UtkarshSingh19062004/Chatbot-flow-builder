# Chatbot Flow Builder

A React-based flow builder for creating chatbot conversation flows using reactflow.

## Features

- Drag and drop Message nodes from the Nodes Panel to the canvas
- Connect nodes with edges (source handles limited to one connection)
- Click nodes to edit their text in real-time via the Settings Panel
- Save validation ensures proper flow structure
- Clean UI with Tailwind CSS

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Usage

1. Drag the "Message" node from the right panel onto the canvas
2. Click a node to edit its text in the Settings Panel
3. Connect nodes by dragging from the right handle (source) to the left handle (target) of another node
4. Click "Save Changes" to validate and save your flow

## Validation Rules

- A source handle can only have one outgoing connection
- When saving, if there are multiple nodes, only one node can have an empty target (no incoming connections)
