# Chatbot Flow Builder

A frontend React application for building chatbot conversation flows, created for the BiteSpeed Fullstack Engineer Intern assignment.

**Live Demo:** [https://chatbot-flow-builder-self.vercel.app/]

## Features

- **Drag & Drop Interface:** Easily add Message nodes from the Nodes Panel to the canvas.
- **Dynamic Connections:** Connect nodes with edges (source handles are restricted to a single connection).
- **Live Editing:** Click any node to dynamically edit its text in real-time via the Settings Panel.
- **Flow Validation:** Save validation ensures proper flow structure before submission.
- **Clean UI:** Built with standard React and styled using Tailwind CSS.

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Usage

1. Drag the "Message" node from the right panel onto the canvas
2. Click a node to edit its text in the Settings Panel
3. Connect nodes by dragging from the right handle (source) to the left handle (target) of another node
4. Click "Save Changes" to validate and save your flow

## Validation Rules

- A source handle can only have one outgoing connection
- When saving, if there are multiple nodes, only one node can have an empty target (no incoming connections)


Built with React Flow:https://reactflow.dev/