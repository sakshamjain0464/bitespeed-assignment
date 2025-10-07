// src/components/FlowBuilder.tsx
import React, { useState } from 'react'
import ReactFlow, {
  addEdge,
  MiniMap,
  Controls,
  Background,
  Connection,
  Edge,
  Node,
  ReactFlowProvider,
  applyNodeChanges,
  applyEdgeChanges
} from 'react-flow-renderer'
import { v4 as uuid } from 'uuid'
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material'
import { Save as SaveIcon } from '@mui/icons-material'

import TextNode from '../components/TestNode'
import NodesPanel from './NodesPanel'
import SettingsPanel from './SettingsPanel'
import { NodeData } from '../types'

const nodeTypes = { text: TextNode }

const FlowBuilder: React.FC = () => {
  const [nodes, setNodes] = useState<Node<NodeData>[]>([])
  const [edges, setEdges] = useState<Edge[]>([])
  const [selectedNode, setSelectedNode] = useState<Node<NodeData> | null>(null)

  const onConnect = (params: Edge | Connection) => {
    // Ensure only 1 outgoing edge from source handle
    const sourceEdges = edges.filter(e => e.source === params.source)
    if (sourceEdges.length > 0) return alert('Only 1 outgoing edge allowed!')
    setEdges(eds => addEdge(params, eds))
  }

  const onDragStart = (
    event: React.DragEvent<HTMLDivElement>,
    nodeType: string
  ) => {
    event.dataTransfer.setData('application/reactflow', nodeType)
  }

  const onDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    const nodeType = event.dataTransfer.getData('application/reactflow')
    const id = uuid()
    const position = { x: event.clientX - 250, y: event.clientY - 50 }
    setNodes((nds: any) => [
      ...nds,
      { 
        id, 
        type: nodeType, 
        position, 
        data: { label: '' },
        draggable: true
      }
    ])
  }

  const onNodeDragOver = (event: React.DragEvent<HTMLDivElement>) =>
    event.preventDefault()

  const onNodeDoubleClick = (node: Node<NodeData>) => setSelectedNode(node)

  const deselectNode = () => setSelectedNode(null)

  const onNodesChange = (changes: any) => {
    setNodes((nds) => applyNodeChanges(changes, nds))
  }

  const onEdgesChange = (changes: any) => {
    setEdges((eds) => applyEdgeChanges(changes, eds))
  }

  const updateNodeLabel = (label: string) => {
    if (!selectedNode) return

    // Update nodes array
    setNodes(nds =>
      nds.map(n =>
        n.id === selectedNode.id ? { ...n, data: { ...n.data, label } } : n
      )
    )

    // Keep the selectedNode in sync so input doesn't reset
    setSelectedNode({ ...selectedNode, data: { ...selectedNode.data, label } })
  }

  const saveFlow = () => {
    const invalidNodes = nodes.filter(
      n => edges.filter(e => e.source === n.id).length === 0 && nodes.length > 1
    )
    if (invalidNodes.length > 1) {
      return alert('Multiple nodes have empty target handles!')
    }
    alert('Flow saved successfully!')
  }

  return (
    <Box sx={{ height: '100vh', display: 'flex', flexDirection: 'column', bgcolor: '#f5f5f5' }}>
      {/* Header Toolbar */}
      <AppBar position="static" sx={{ bgcolor: '#1976d2', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 600 }}>
            Chatbot Flow Builder
          </Typography>
          <Button
            variant="contained"
            startIcon={<SaveIcon />}
            onClick={saveFlow}
            sx={{
              bgcolor: '#4caf50',
              '&:hover': { bgcolor: '#45a049' },
              fontWeight: 600,
              textTransform: 'none',
              px: 3
            }}
          >
            Save Flow
          </Button>
        </Toolbar>
      </AppBar>
      
      {/* Main Content Area */}
      <Box sx={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        {!selectedNode && <NodesPanel onDragStart={onDragStart} />}
        <ReactFlowProvider>
          <Box 
            sx={{ flex: 1, bgcolor: '#ffffff' }} 
            onDrop={onDrop} 
            onDragOver={onNodeDragOver}
          >
            <ReactFlow
              nodes={nodes}
              edges={edges}
              onConnect={onConnect}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              nodeTypes={nodeTypes}
              onNodeDoubleClick={(_, node) => onNodeDoubleClick(node)}
              onPaneClick={deselectNode}
              nodesDraggable={true}
              nodesConnectable={true}
              elementsSelectable={true}
              defaultEdgeOptions={{
                style: { strokeWidth: 2, stroke: '#1976d2' },
                type: 'smoothstep'
              }}
              connectionLineStyle={{ strokeWidth: 3, stroke: '#1976d2' }}
              snapToGrid
              snapGrid={[16, 16]}
            >
              <MiniMap 
                style={{
                  backgroundColor: '#f5f5f5',
                  border: '1px solid #e0e0e0'
                }}
                nodeColor='#1976d2'
              />
              <Controls 
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e0e0e0',
                  borderRadius: '4px'
                }}
              />
              <Background 
                color='#e0e0e0'
                gap={16}
                size={1}
              />
            </ReactFlow>
          </Box>
        </ReactFlowProvider>
        {selectedNode && (
          <SettingsPanel
            label={selectedNode.data.label}
            onChange={updateNodeLabel}
            onBack={deselectNode}
          />
        )}
      </Box>
    </Box>
  )
}

export default FlowBuilder
