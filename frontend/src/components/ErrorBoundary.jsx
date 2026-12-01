
import React from 'react'

class ErrorBoundary extends React.Component {

  constructor(props) {
    super(props)

    this.state = {
      hasError: false
    }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error) {
    console.log('Error:', error)
  }

  render() {

    if (this.state.hasError) {
      return (
        <div className="text-center p-10 bg-red-100">
          <h2 className="text-xl font-bold text-red-600">
            Something went wrong!
          </h2>

          <p>Please try again later.</p>

          <button
            onClick={() => window.location.reload()}
            className="bg-blue-600 text-white p-2 mt-3 rounded"
          >
            Reload Page
          </button>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
