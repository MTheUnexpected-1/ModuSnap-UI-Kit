'use client';

import React from 'react';

type Props = {
  children: React.ReactNode;
  label?: string;
};

type State = {
  hasError: boolean;
  message: string;
};

export default class ClientErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: unknown): State {
    return {
      hasError: true,
      message: error instanceof Error ? error.message : 'Unknown client exception',
    };
  }

  componentDidCatch(error: unknown, info: React.ErrorInfo) {
    console.error(`[ModuSnap ErrorBoundary:${this.props.label || 'unnamed'}]`, error, info);
  }

  handleReset = () => {
    this.setState({ hasError: false, message: '' });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="fixed inset-0 z-[150] flex items-center justify-center bg-black/70 backdrop-blur-sm p-6">
          <div className="w-full max-w-2xl rounded-2xl border border-red-500/30 bg-red-950/20 p-6 text-red-100">
            <h3 className="text-lg font-semibold mb-2">ModuSnap ComfyUI Manager crashed</h3>
            <p className="text-sm text-red-200/90 mb-3">
              A client-side exception occurred while rendering this panel.
            </p>
            <pre className="text-xs whitespace-pre-wrap break-words rounded-lg border border-red-400/20 bg-black/40 p-3 mb-4">
              {this.state.message}
            </pre>
            <button
              type="button"
              onClick={this.handleReset}
              className="px-4 py-2 rounded-lg border border-red-300/30 bg-red-500/20 hover:bg-red-500/30 transition-colors text-sm"
            >
              Retry Panel
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
