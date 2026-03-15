import { getErrorMessage, type FallbackProps } from "react-error-boundary";

import '../styles/errorPage.css'

function ErrorFallback({ error, resetErrorBoundary }: FallbackProps) {
  return (
    <div role="alert" className="ErrorPage">
        <h3>Something went wrong:</h3>
        <pre className="error-message">{getErrorMessage(error)}</pre>
        <button onClick={resetErrorBoundary}>Retry</button>
    </div>
  )
}

export default ErrorFallback