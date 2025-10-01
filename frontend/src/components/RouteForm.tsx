import React, { useState, useCallback, useRef } from 'react';
import {
  Box,
  Button,
  TextField,
  Paper,
  CircularProgress
} from '@mui/material';
import { Autocomplete } from '@react-google-maps/api';
import { RouteFormData } from '../types';

interface RouteFormProps {
  onSubmit: (data: RouteFormData) => void;
  isLoading: boolean;
}

export const RouteForm: React.FC<RouteFormProps> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState<RouteFormData>({
    startAddress: '',
    endAddress: '',
    journeyDateTime: new Date().toISOString().slice(0, 16)
  });

  const [errors, setErrors] = useState<Partial<RouteFormData>>({});

  const startAutocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);
  const endAutocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);

  const handleStartPlaceChanged = useCallback(() => {
    if (startAutocompleteRef.current) {
      const place = startAutocompleteRef.current.getPlace();
      if (place?.formatted_address) {
        setFormData(prev => ({
          ...prev,
          startAddress: place.formatted_address!
        }));
      }
    }
  }, []);

  const handleEndPlaceChanged = useCallback(() => {
    if (endAutocompleteRef.current) {
      const place = endAutocompleteRef.current.getPlace();
      if (place?.formatted_address) {
        setFormData(prev => ({
          ...prev,
          endAddress: place.formatted_address!
        }));
      }
    }
  }, []);

  const validateForm = (): boolean => {
    const newErrors: Partial<RouteFormData> = {};

    if (!formData.startAddress) {
      newErrors.startAddress = 'Start address is required';
    }
    if (!formData.endAddress) {
      newErrors.endAddress = 'End address is required';
    }
    if (!formData.journeyDateTime) {
      newErrors.journeyDateTime = 'Journey date and time is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 3, sm: 5 },
        maxWidth: 600,
        mx: 'auto',
        backgroundColor: '#fff',
        border: '1px solid rgba(0,0,0,0.08)',
      }}
    >
      <Box component="form" onSubmit={handleSubmit}>
        <Box sx={{ mb: 3 }}>
          <Autocomplete
            onLoad={(autocomplete) => {
              startAutocompleteRef.current = autocomplete;
            }}
            onPlaceChanged={handleStartPlaceChanged}
            options={{
              types: ['geocode'],
            }}
          >
            <TextField
              fullWidth
              label="From"
              value={formData.startAddress}
              onChange={(e) => setFormData(prev => ({
                ...prev,
                startAddress: e.target.value
              }))}
              error={!!errors.startAddress}
              helperText={errors.startAddress}
              placeholder="Enter starting point"
              sx={{
                '& .MuiInputLabel-root': {
                  color: '#666',
                  fontWeight: 500,
                },
              }}
            />
          </Autocomplete>
        </Box>

        <Box sx={{ mb: 3 }}>
          <Autocomplete
            onLoad={(autocomplete) => {
              endAutocompleteRef.current = autocomplete;
            }}
            onPlaceChanged={handleEndPlaceChanged}
            options={{
              types: ['geocode'],
            }}
          >
            <TextField
              fullWidth
              label="To"
              value={formData.endAddress}
              onChange={(e) => setFormData(prev => ({
                ...prev,
                endAddress: e.target.value
              }))}
              error={!!errors.endAddress}
              helperText={errors.endAddress}
              placeholder="Enter destination"
              sx={{
                '& .MuiInputLabel-root': {
                  color: '#666',
                  fontWeight: 500,
                },
              }}
            />
          </Autocomplete>
        </Box>

        <Box sx={{ mb: 4 }}>
          <TextField
            fullWidth
            label="When"
            type="datetime-local"
            value={formData.journeyDateTime}
            onChange={(e) => setFormData(prev => ({
              ...prev,
              journeyDateTime: e.target.value
            }))}
            error={!!errors.journeyDateTime}
            helperText={errors.journeyDateTime}
            InputLabelProps={{
              shrink: true,
            }}
            sx={{
              '& .MuiInputLabel-root': {
                color: '#666',
                fontWeight: 500,
              },
            }}
          />
        </Box>

        <Button
          type="submit"
          fullWidth
          variant="contained"
          size="large"
          disabled={isLoading}
          sx={{
            mt: 2,
            py: 1.5,
            backgroundColor: '#000',
            color: '#fff',
            fontSize: '1rem',
            fontWeight: 500,
            borderRadius: 2,
            '&:hover': {
              backgroundColor: '#333',
            },
            '&:disabled': {
              backgroundColor: '#f5f5f5',
              color: '#999',
            },
          }}
        >
          {isLoading ? (
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <CircularProgress size={20} sx={{ mr: 1.5, color: '#999' }} />
              <span>Analyzing Route...</span>
            </Box>
          ) : (
            'Analyze Risk'
          )}
        </Button>
      </Box>
    </Paper>
  );
};