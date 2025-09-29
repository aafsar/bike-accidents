import React, { useState, useCallback, useRef } from 'react';
import {
  Box,
  Button,
  TextField,
  Typography,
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
    <Paper elevation={3} sx={{ p: 4, maxWidth: 600, mx: 'auto', mt: 4 }}>
      <Typography variant="h5" component="h2" gutterBottom>
        Plan Your Safe Route
      </Typography>

      <Box component="form" onSubmit={handleSubmit} sx={{ mt: 3 }}>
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
              label="Start Address"
              value={formData.startAddress}
              onChange={(e) => setFormData(prev => ({
                ...prev,
                startAddress: e.target.value
              }))}
              error={!!errors.startAddress}
              helperText={errors.startAddress}
              placeholder="Enter starting point"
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
              label="End Address"
              value={formData.endAddress}
              onChange={(e) => setFormData(prev => ({
                ...prev,
                endAddress: e.target.value
              }))}
              error={!!errors.endAddress}
              helperText={errors.endAddress}
              placeholder="Enter destination"
            />
          </Autocomplete>
        </Box>

        <Box sx={{ mb: 3 }}>
          <TextField
            fullWidth
            label="Journey Date & Time"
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
          />
        </Box>

        <Button
          type="submit"
          fullWidth
          variant="contained"
          size="large"
          disabled={isLoading}
          sx={{ mt: 2 }}
        >
          {isLoading ? (
            <>
              <CircularProgress size={20} sx={{ mr: 1 }} />
              Calculating Risk...
            </>
          ) : (
            'Calculate Risk'
          )}
        </Button>
      </Box>
    </Paper>
  );
};