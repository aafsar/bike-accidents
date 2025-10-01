import React from 'react';
import {
  Box,
  Typography,
  LinearProgress,
  Paper
} from '@mui/material';
import { RiskResult } from '../types';

interface ResultsDisplayProps {
  results: RiskResult;
}

export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ results }) => {
  const getRiskColor = (risk: number): string => {
    if (risk < 0.01) return '#4caf50';
    if (risk < 0.03) return '#ff9800';
    return '#f44336';
  };

  const getRiskLevel = (risk: number): string => {
    if (risk < 0.01) return 'Low Risk';
    if (risk < 0.03) return 'Moderate Risk';
    return 'High Risk';
  };

  const formatPercentage = (value: number): string => {
    return `${(value * 100).toFixed(1)}%`;
  };

  return (
    <Box sx={{ mt: 6 }}>
      {/* Main Risk Score Card */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 4, sm: 6 },
          mb: 4,
          textAlign: 'center',
          backgroundColor: '#fff',
          border: '1px solid rgba(0,0,0,0.08)',
        }}
      >
        <Typography
          variant="h2"
          sx={{
            fontWeight: 300,
            fontSize: { xs: '3rem', sm: '4rem' },
            letterSpacing: '-0.03em',
            mb: 1,
            color: getRiskColor(results.totalAccidentProbability),
          }}
        >
          {formatPercentage(results.totalAccidentProbability)}
        </Typography>

        <Typography
          variant="h6"
          sx={{
            color: '#666',
            fontWeight: 500,
            mb: 3,
          }}
        >
          {getRiskLevel(results.totalAccidentProbability)}
        </Typography>

        {/* Journey Info */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            gap: 3,
            flexWrap: 'wrap',
            pt: 3,
            borderTop: '1px solid rgba(0,0,0,0.08)',
          }}
        >
          <Box>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
              Distance
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: 500 }}>
              {results.distanceMiles.toFixed(1)} mi
            </Typography>
          </Box>
          <Box>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
              Duration
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: 500 }}>
              {Math.round(results.durationMinutes)} min
            </Typography>
          </Box>
          <Box>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
              Weather
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: 500 }}>
              {results.weather.condition}
            </Typography>
          </Box>
        </Box>
      </Paper>

      {/* Risk Intersections */}
      {results.riskiestIntersections.length > 0 && (
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, sm: 4 },
            backgroundColor: '#fff',
            border: '1px solid rgba(0,0,0,0.08)',
          }}
        >
          <Typography
            variant="h6"
            sx={{
              mb: 3,
              fontWeight: 600,
              fontSize: '1.1rem',
            }}
          >
            Risk Analysis by Intersection
          </Typography>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {results.riskiestIntersections.map((intersection, index) => (
              <Box
                key={index}
                sx={{
                  p: 2.5,
                  backgroundColor: '#f8f8f8',
                  borderRadius: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <Box sx={{ flex: 1 }}>
                  <Typography
                    variant="body1"
                    sx={{
                      fontWeight: 500,
                      mb: 1,
                      color: '#333',
                    }}
                  >
                    {intersection.address}
                  </Typography>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box sx={{ flex: 1, maxWidth: 200 }}>
                      <LinearProgress
                        variant="determinate"
                        value={Math.min(intersection.risk * 100 * 10, 100)}
                        sx={{
                          height: 6,
                          borderRadius: 3,
                          backgroundColor: '#e0e0e0',
                          '& .MuiLinearProgress-bar': {
                            backgroundColor: getRiskColor(intersection.risk),
                            borderRadius: 3,
                          },
                        }}
                      />
                    </Box>
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 600,
                        color: getRiskColor(intersection.risk),
                        minWidth: 50,
                      }}
                    >
                      {formatPercentage(intersection.risk)}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            ))}
          </Box>
        </Paper>
      )}

      {/* Weather Details Card */}
      <Box
        sx={{
          mt: 4,
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
          gap: 3,
        }}
      >
        <Paper
          elevation={0}
          sx={{
            p: 3,
            backgroundColor: '#fff',
            border: '1px solid rgba(0,0,0,0.08)',
          }}
        >
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mb: 2, fontWeight: 500 }}
          >
            Weather Conditions
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="body2" color="text.secondary">Temperature</Typography>
              <Typography variant="body2" sx={{ fontWeight: 500 }}>{results.weather.temperatureF}°F</Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="body2" color="text.secondary">Wind Speed</Typography>
              <Typography variant="body2" sx={{ fontWeight: 500 }}>{results.weather.windMph} mph</Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="body2" color="text.secondary">Visibility</Typography>
              <Typography variant="body2" sx={{ fontWeight: 500 }}>{results.weather.visibility} km</Typography>
            </Box>
          </Box>
        </Paper>

        <Paper
          elevation={0}
          sx={{
            p: 3,
            backgroundColor: '#fff',
            border: '1px solid rgba(0,0,0,0.08)',
          }}
        >
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mb: 2, fontWeight: 500 }}
          >
            Route Summary
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="body2" color="text.secondary">Route Name</Typography>
              <Typography variant="body2" sx={{ fontWeight: 500 }}>{results.routeName}</Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="body2" color="text.secondary">Total Distance</Typography>
              <Typography variant="body2" sx={{ fontWeight: 500 }}>{results.distanceMiles.toFixed(1)} miles</Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="body2" color="text.secondary">Est. Duration</Typography>
              <Typography variant="body2" sx={{ fontWeight: 500 }}>{Math.round(results.durationMinutes)} minutes</Typography>
            </Box>
          </Box>
        </Paper>
      </Box>
    </Box>
  );
};