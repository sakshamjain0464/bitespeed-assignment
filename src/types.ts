export interface NodeData {
  id: string
  type: 'text' // extensible for future node types
  label: string
}

export interface NodeHandle {
  id: string
  type: 'source' | 'target'
}
