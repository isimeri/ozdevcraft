import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeProvider } from './ThemeContext.jsx';
import { AuthProvider } from './AuthContext.jsx';
import './index.css';
import App from './App.jsx';
import ErrorBoundary from './ErrorBoundary.jsx';
import { reportError } from './utils.js';

window.onerror = function (message, source, lineno, colno, error) {
  reportError({
    type: "window_error",
    message,
    stack: error?.stack,
    source,
    lineno,
    colno,
    url: window.location.href
  });
};

window.addEventListener("unhandledrejection", function (event) {
  reportError({
    type: "unhandled_rejection",
    message: event.reason?.message,
    stack: event.reason?.stack,
    url: window.location.href
  });
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <AuthProvider>
        <ThemeProvider>
          <App />
        </ThemeProvider>
      </AuthProvider>
    </ErrorBoundary>
  </StrictMode>,
)
