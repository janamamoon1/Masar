import { Component } from 'react';
export default class ScreenErrorBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return {failed: true}; }
  render() {
    if (!this.state.failed) return this.props.children;
    return <main className="min-h-screen grid place-items-center px-4 text-center bg-background"><div><h1 className="text-headline-lg text-primary">Unable to display this page</h1><p className="my-3 text-muted">Please reload or return to MASAR.</p><a href="/" className="text-secondary underline">Home</a></div></main>;
  }
}
