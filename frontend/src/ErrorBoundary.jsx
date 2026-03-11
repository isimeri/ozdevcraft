import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props){
    super(props);
    this.state = {
      hasError: false,
      errorId: null
    }
  }

  static getDerivedStateFromError(err){
    return {hasError: true};
  }

  async componentDidCatch(error, errorInfo) {
    try {
      const res = await fetch("/api/v1/errors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "react_render_error",
          message: error.message,
          stack: error.stack,
          componentStack: errorInfo.componentStack,
          url: window.location.href,
          userAgent: navigator.userAgent,
        })
      });

      if(res.ok){
        const data = await res.json();
        this.setState({ errorId: data.errorId || null });
      }
    } catch (err) {
      console.error("Failed to report error: ", err);
    }
  }

  render() {
    if(this.state.hasError){
      return (
        <div style={styles['error-boundary-container']}>
          <h1 style={styles['error-boundary-title']}>Something went wrong.</h1>
          <p style={styles['error-boundary-description']}>I have been notified about this issue.</p>

          {this.state.errorId && (
            <p style={styles['error-boundary-description']}>
              Reference ID: <strong>{this.state.errorId}</strong>
            </p>
          )}
          <button style={styles["btn"]} onClick={() => window.location.reload()}>
            Reload page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

const styles = {
  "error-boundary-container": {
    color: "",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "monospace",
  },
  "error-boundary-title": {
    fontSize: "2rem",
    color: "hsl(142, 51%, 60%)"
  },
  "error-boundary-description": {
    fontSize: "1rem",
    color: "hsl(142, 41%, 48%)"
  },
  "btn": {
    marginTop: "1rem",
    backgroundColor: "hsl(0, 21%, 70%)",
    color: "hsl(120, 25%, 5%)",
    fontSize: "1rem",
    padding: "0.5rem 1rem"
  }
};

export default ErrorBoundary;