// src/components/TextNode.tsx
import React from 'react'
import { Handle, Position } from 'react-flow-renderer'
import { Box, Typography, Paper } from '@mui/material'
import { ChatBubbleOutline } from '@mui/icons-material'

interface Props {
  data: { label: string }
}

const TextNode: React.FC<Props> = ({ data }) => {
  return (
    <Paper
      elevation={3}
      sx={{
        position: 'relative',
        minWidth: 200,
        maxWidth: 300,
        bgcolor: '#ffffff',
        border: '2px solid #e0e0e0',
        borderRadius: 3,
        overflow: 'hidden',
        transition: 'all 0.2s ease-in-out',
        '&:hover': {
          borderColor: '#1976d2',
          boxShadow: '0 4px 12px rgba(25,118,210,0.15)'
        }
      }}
    >
      {/* Header */}
      <Box
        sx={{
          bgcolor: '#1976d2',
          color: 'white',
          p: 1,
          display: 'flex',
          alignItems: 'center',
          gap: 1
        }}
      >
        <ChatBubbleOutline fontSize='small' />
        <Typography variant='caption' sx={{ fontWeight: 600 }}>
          MESSAGE
        </Typography>
      </Box>
      
      {/* Content */}
      <Box sx={{ p: 2 }}>
        <Typography
          variant='body2'
          sx={{
            color: data.label ? '#333' : '#999',
            fontStyle: !data.label ? 'italic' : 'normal',
            minHeight: '20px',
            wordBreak: 'break-word'
          }}
        >
          {data.label || 'Click to edit message...'}
        </Typography>
      </Box>
      
      {/* Handles */}
      <Handle 
        type='target' 
        position={Position.Top} 
        style={{
          width: 12,
          height: 12,
          background: '#1976d2',
          border: '2px solid white',
          boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
        }}
      />
      <Handle 
        type='source' 
        position={Position.Bottom} 
        style={{
          width: 12,
          height: 12,
          background: '#4caf50',
          border: '2px solid white',
          boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
        }}
      />
    </Paper>
  )
}

export default TextNode
