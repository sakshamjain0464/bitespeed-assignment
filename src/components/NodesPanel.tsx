// src/components/NodesPanel.tsx
import React from 'react'
import { 
  Paper, 
  Box, 
  Typography, 
  Card, 
  Divider 
} from '@mui/material'
import { 
  ChatBubbleOutline, 
  DragIndicator,
  Add
} from '@mui/icons-material'

interface Props {
  onDragStart: (
    event: React.DragEvent<HTMLDivElement>,
    nodeType: string
  ) => void
}

const NodesPanel: React.FC<Props> = ({ onDragStart }) => {
  return (
    <Paper 
      elevation={3} 
      sx={{ 
        width: 320, 
        height: '100%',
        bgcolor: '#ffffff',
        borderRadius: 0,
        borderRight: '1px solid #e0e0e0'
      }}
    >
      <Box sx={{ p: 3 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <Add sx={{ mr: 1, color: '#666' }} />
          <Typography 
            variant='h6' 
            sx={{ 
              fontWeight: 600,
              color: '#333',
              fontSize: '1.1rem'
            }}
          >
            Add Nodes
          </Typography>
        </Box>
        
        <Divider sx={{ mb: 3 }} />
        
        {/* Instructions */}
        <Typography 
          variant='body2' 
          sx={{ 
            mb: 3, 
            color: '#666',
            bgcolor: '#f8f9fa',
            p: 2,
            borderRadius: 2,
            border: '1px solid #e9ecef'
          }}
        >
          Drag and drop nodes onto the canvas to build your chatbot flow
        </Typography>
        
        {/* Node Items */}
        <Box>
          <Typography 
            variant='subtitle2' 
            sx={{ 
              mb: 2, 
              color: '#333',
              fontWeight: 600
            }}
          >
            Available Nodes
          </Typography>
          
          <Card
            draggable
            onDragStart={e => onDragStart(e, 'text')}
            sx={{
              p: 2,
              mb: 2,
              cursor: 'grab',
              border: '2px solid #e0e0e0',
              borderRadius: 2,
              transition: 'all 0.2s ease-in-out',
              '&:hover': {
                borderColor: '#1976d2',
                bgcolor: '#f8f9ff',
                transform: 'translateY(-2px)',
                boxShadow: '0 4px 12px rgba(25,118,210,0.15)'
              },
              '&:active': {
                cursor: 'grabbing',
                transform: 'scale(0.98)'
              }
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Box 
                sx={{ 
                  p: 1,
                  borderRadius: 1,
                  bgcolor: '#e3f2fd',
                  mr: 2
                }}
              >
                <ChatBubbleOutline sx={{ color: '#1976d2', fontSize: '1.2rem' }} />
              </Box>
              
              <Box sx={{ flexGrow: 1 }}>
                <Typography 
                  variant='subtitle1' 
                  sx={{ 
                    fontWeight: 600,
                    color: '#333',
                    mb: 0.5
                  }}
                >
                  Message Node
                </Typography>
                <Typography 
                  variant='caption' 
                  sx={{ color: '#666' }}
                >
                  Send a text message to users
                </Typography>
              </Box>
              
              <DragIndicator sx={{ color: '#ccc', ml: 1 }} />
            </Box>
          </Card>
          
          <Typography 
            variant='caption' 
            sx={{ 
              color: '#999',
              fontStyle: 'italic',
              display: 'block',
              textAlign: 'center'
            }}
          >
            More node types coming soon...
          </Typography>
        </Box>
      </Box>
    </Paper>
  )
}

export default NodesPanel
