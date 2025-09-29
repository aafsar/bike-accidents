import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Chip,
  List,
  ListItem,
  ListItemText,
  Paper,
  LinearProgress
} from '@mui/material';
import { RiskResult } from '../types';

interface ResultsDisplayProps {
  results: RiskResult;
}

export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ results }) => {
  const getRiskColor = (risk: number): 'success' | 'warning' | 'error' => {
    if (risk < 0.01) return 'success';
    if (risk < 0.03) return 'warning';
    return 'error';
  };

  const getRiskLevel = (risk: number): string => {
    if (risk < 0.01) return 'Low';
    if (risk < 0.03) return 'Medium';
    return 'High';
  };

  const formatPercentage = (value: number): string => {
    return `${(value * 100).toFixed(2)}%`;
  };

  return (
    <Box sx={{ mt: 4 }}>
      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h4" gutterBottom align="center">
          Route Risk Analysis
        </Typography>

        <Box sx={{ mb: 4, textAlign: 'center' }}>
          <Typography variant="h2" color="primary" gutterBottom>
            {formatPercentage(results.totalAccidentProbability)}
          </Typography>
          <Chip
            label={getRiskLevel(results.totalAccidentProbability)}
            color={getRiskColor(results.totalAccidentProbability)}
            size="medium"
          />
        </Box>

        <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap', mb: 3 }}>
          <Card sx={{ flex: '1 1 300px' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Journey Summary
              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong>Route:</strong> {results.routeName}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong>Distance:</strong> {results.distanceMiles.toFixed(1)} miles
              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong>Duration:</strong> {Math.round(results.durationMinutes)} minutes
              </Typography>
            </CardContent>
          </Card>

          <Card sx={{ flex: '1 1 300px' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Weather Conditions
              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong>Condition:</strong> {results.weather.condition}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong>Temperature:</strong> {results.weather.temperatureF}°F
              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong>Wind:</strong> {results.weather.windMph} mph
              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong>Visibility:</strong> {results.weather.visibility} km
              </Typography>
            </CardContent>
          </Card>
        </Box>

        {results.riskiestIntersections.length > 0 && (
          <Box sx={{ mt: 3 }}>
            <Typography variant="h6" gutterBottom>
              Highest Risk Intersections
            </Typography>
            <List>
              {results.riskiestIntersections.map((intersection, index) => (
                <ListItem
                  key={index}
                  sx={{
                    bgcolor: 'background.paper',
                    mb: 1,
                    borderRadius: 1,
                    border: '1px solid',
                    borderColor: 'divider'
                  }}
                >
                  <ListItemText
                    primary={intersection.address}
                    secondary={
                      <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                        <LinearProgress
                          variant="determinate"
                          value={Math.min(intersection.risk * 100 * 10, 100)}
                          sx={{ flexGrow: 1, mr: 2 }}
                          color={getRiskColor(intersection.risk)}
                        />
                        <Typography variant="body2">
                          {formatPercentage(intersection.risk)}
                        </Typography>
                      </Box>
                    }
                  />
                </ListItem>
              ))}
            </List>
          </Box>
        )}
      </Paper>
    </Box>
  );
};