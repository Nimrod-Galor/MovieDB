import { useRouteError } from "react-router-dom";

import type { JSX } from "react";

function ErrorPage(): JSX.Element {
  const error = useRouteError() as Error;

  return (
    <div>
      <h1>Something went wrong</h1>
      <p>{error.message}</p>
    </div>
  );
}

export default ErrorPage;