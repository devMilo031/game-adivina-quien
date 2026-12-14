import { Component } from 'react'

export class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    console.error(error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <main>
          <h1>Algo salió mal</h1>
          <button type="button" onClick={() => window.location.reload()}>
            Recargar
          </button>
        </main>
      )
    }
    return this.props.children
  }
}
