// src/components/SettingsPanel.tsx
import React from 'react'
import { 
  TextField, 
  Button, 
  Paper, 
  Box, 
  Typography, 
  Divider,
  IconButton
} from '@mui/material'
import { ArrowBack, Settings, Edit } from '@mui/icons-material'

interface Props {
  label: string
  onChange: (newLabel: string) => void
  onBack: () => void
}

const SettingsPanel: React.FC<Props> = ({ label, onChange, onBack }) => {
  return (
    <Paper 
      elevation={3} 
      sx={{ 
        width: 320, 
        height: '100%',
        bgcolor: '#ffffff',
        borderRadius: 0,
        borderLeft: '1px solid #e0e0e0'
      }}
    >
      <Box sx={{ p: 3 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <IconButton 
            onClick={onBack}
            size='small'
            sx={{ 
              mr: 1,
              bgcolor: '#f5f5f5',
              '&:hover': { bgcolor: '#e0e0e0' }
            }}
          >
            <ArrowBack fontSize='small' />
          </IconButton>
          <Settings sx={{ mr: 1, color: '#666' }} />
          <Typography 
            variant='h6' 
            sx={{ 
              fontWeight: 600,
              color: '#333',
              fontSize: '1.1rem'
            }}
          >
            Node Settings
          </Typography>
        </Box>
        
        <Divider sx={{ mb: 3 }} />
        
        {/* Content */}
        <Box>
          <Typography 
            variant='body2' 
            sx={{ 
              mb: 2, 
              color: '#666',
              fontWeight: 500,
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <Edit sx={{ mr: 1, fontSize: '1rem' }} />
            Message Content
          </Typography>
          
          <TextField
            label='Enter node message'
            value={label}
            onChange={e => onChange(e.target.value)}
            fullWidth
            multiline
            rows={4}
            variant='outlined'
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 2,
                '&:hover fieldset': {
                  borderColor: '#1976d2'
                },
                '&.Mui-focused fieldset': {
                  borderColor: '#1976d2'
                }
              },
              '& .MuiInputLabel-root.Mui-focused': {
                color: '#1976d2'
              }
            }}
          />
          
          <Typography 
            variant='caption' 
            sx={{ 
              mt: 1, 
              color: '#999',
              display: 'block'
            }}
          >
            This message will be displayed to users when they interact with this node.
          </Typography>
        </Box>
      </Box>
    </Paper>
  )
}

export default SettingsPanel
