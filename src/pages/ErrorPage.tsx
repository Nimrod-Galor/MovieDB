import { isRouteErrorResponse, useRouteError } from "react-router-dom";

import type { JSX } from "react";

function ErrorPage(): JSX.Element {
  const error = useRouteError();

  let message = "Something went wrong.";

  if (isRouteErrorResponse(error)) {
    if (
      typeof error.data === "object" &&
      error.data !== null &&
      "message" in error.data &&
      typeof error.data.message === "string"
    ) {
      message = error.data.message;
    } else if (typeof error.data === "string" && error.data.trim()) {
      message = error.data;
    } else {
      message = error.statusText;
    }
  } else if (error instanceof Error) {
    message = error.message;
  }

  return (
    <div>
      <h1>Something went wrong</h1>
      <p>{message}</p>
    </div>
  );
}

export default ErrorPage;
