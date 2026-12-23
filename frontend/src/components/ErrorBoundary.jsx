import { Component } from 'react';
import { AlertTriangle } from 'lucide-react';

export default class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-canvas px-6 text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-danger/20 bg-danger-light">
            <AlertTriangle size={24} className="text-danger" />
          </div>
          <p className="mb-2 text-lg font-semibold text-ink">Something went wrong</p>
          <p className="mb-6 max-w-md text-sm text-ink-secondary">{this.state.error.message}</p>
          <button
            type="button"
            className="btn-primary text-sm"
            onClick={() => {
              localStorage.removeItem('splitnest_auth');
              localStorage.removeItem('splitnest_token');
              window.location.href = '/';
            }}
          >
            Clear session & reload
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
