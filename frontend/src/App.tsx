import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Alert,
  Snackbar,
  AppBar,
  Toolbar,
  ThemeProvider,
  createTheme,
  CssBaseline,
  Chip
} from '@mui/material';
import { LoadScript } from '@react-google-maps/api';
import { RouteForm } from './components/RouteForm';
import { ResultsDisplay } from './components/ResultsDisplay';
import { calculateRisk, checkHealth } from './services/api';
import { RouteFormData, RiskResult } from './types';

const theme = createTheme({
  palette: {
    primary: {
      main: '#2e7d32',
    },
    secondary: {
      main: '#ff6f00',
    },
  },
});

const libraries: ("places")[] = ["places"];

function App() {
  const [results, setResults] = useState<RiskResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [backendStatus, setBackendStatus] = useState<boolean | null>(null);

  useEffect(() => {
    checkHealth().then(setBackendStatus);
  }, []);

  const handleFormSubmit = async (data: RouteFormData) => {
    setIsLoading(true);
    setError(null);
    setResults(null);

    try {
      const result = await calculateRisk(data);
      setResults(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const googleMapsApiKey = process.env.REACT_APP_GOOGLE_MAPS_API_KEY || '';

  if (!googleMapsApiKey) {
    return (
      <Container>
        <Alert severity="error" sx={{ mt: 4 }}>
          Google Maps API key is not configured. Please add REACT_APP_GOOGLE_MAPS_API_KEY to your .env file.
        </Alert>
      </Container>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <LoadScript
        id="google-map-script"
        googleMapsApiKey={googleMapsApiKey}
        libraries={libraries}
      >
        <Box sx={{ flexGrow: 1 }}>
          <AppBar position="static">
            <Toolbar>
              <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                🚴 CycleSafe - Bicycle Route Risk Calculator
              </Typography>
              {backendStatus !== null && (
                <Chip
                  label={backendStatus ? 'Backend Online' : 'Backend Offline'}
                  color={backendStatus ? 'success' : 'error'}
                  size="small"
                />
              )}
            </Toolbar>
          </AppBar>

          <Container maxWidth="lg" sx={{ py: 4 }}>
            {backendStatus === false && (
              <Alert severity="warning" sx={{ mb: 3 }}>
                Backend server is not responding. Please make sure it's running on {process.env.REACT_APP_API_URL || 'http://localhost:8080'}
              </Alert>
            )}

            <Typography variant="h4" align="center" gutterBottom>
              Calculate Your Route Safety
            </Typography>
            <Typography variant="body1" align="center" color="text.secondary" paragraph>
              Enter your start and end points to get a risk assessment for your bicycle journey
            </Typography>

            <RouteForm onSubmit={handleFormSubmit} isLoading={isLoading} />

            {results && <ResultsDisplay results={results} />}

            <Snackbar
              open={!!error}
              autoHideDuration={6000}
              onClose={() => setError(null)}
            >
              <Alert severity="error" onClose={() => setError(null)}>
                {error}
              </Alert>
            </Snackbar>
          </Container>
        </Box>
      </LoadScript>
    </ThemeProvider>
  );
}

export default App;
