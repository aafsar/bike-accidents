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
    mode: 'light',
    primary: {
      main: '#000000',
    },
    secondary: {
      main: '#666666',
    },
    background: {
      default: '#ffffff',
      paper: '#f8f8f8',
    },
    text: {
      primary: '#000000',
      secondary: '#666666',
    },
  },
  typography: {
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    h4: {
      fontWeight: 300,
      letterSpacing: '-0.02em',
    },
    h6: {
      fontWeight: 500,
      letterSpacing: '-0.01em',
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.6,
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 500,
          padding: '12px 24px',
          boxShadow: 'none',
          '&:hover': {
            boxShadow: 'none',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            '& fieldset': {
              borderColor: '#e0e0e0',
            },
            '&:hover fieldset': {
              borderColor: '#999',
            },
          },
        },
      },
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
        <Box sx={{
          minHeight: '100vh',
          background: 'linear-gradient(180deg, #ffffff 0%, #f5f5f5 100%)',
        }}>
          <AppBar
            position="static"
            elevation={0}
            sx={{
              backgroundColor: 'transparent',
              borderBottom: '1px solid rgba(0,0,0,0.08)',
            }}
          >
            <Toolbar sx={{ py: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
                <Typography
                  variant="h6"
                  component="div"
                  sx={{
                    color: '#000',
                    fontWeight: 600,
                    fontSize: '1.25rem',
                    letterSpacing: '-0.02em',
                  }}
                >
                  🚴 CycleSafe
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    ml: 2,
                    color: '#666',
                    display: { xs: 'none', sm: 'block' },
                  }}
                >
                  Bicycle Route Safety Analysis
                </Typography>
              </Box>
              {backendStatus !== null && (
                <Chip
                  label={backendStatus ? 'System Ready' : 'System Offline'}
                  sx={{
                    backgroundColor: backendStatus ? '#e8f5e9' : '#ffebee',
                    color: backendStatus ? '#2e7d32' : '#c62828',
                    fontWeight: 500,
                    border: 'none',
                  }}
                  size="small"
                />
              )}
            </Toolbar>
          </AppBar>

          <Container maxWidth="md" sx={{ py: 6 }}>
            {backendStatus === false && (
              <Alert
                severity="warning"
                sx={{
                  mb: 4,
                  borderRadius: 2,
                  backgroundColor: '#fff8e1',
                  color: '#f57c00',
                }}
              >
                Backend server is not responding. Please make sure it's running on {process.env.REACT_APP_API_URL || 'http://localhost:8080'}
              </Alert>
            )}

            <Box sx={{ textAlign: 'center', mb: 6 }}>
              <Typography
                variant="h4"
                gutterBottom
                sx={{
                  fontWeight: 300,
                  fontSize: { xs: '1.75rem', sm: '2.5rem' },
                  letterSpacing: '-0.03em',
                  mb: 2,
                }}
              >
                Plan a Safer Route
              </Typography>
              <Typography
                variant="body1"
                color="text.secondary"
                sx={{
                  maxWidth: 500,
                  mx: 'auto',
                  fontSize: '1.1rem',
                  lineHeight: 1.7,
                }}
              >
                Analyze accident risks along your bicycle route with real-time weather and traffic data
              </Typography>
            </Box>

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
