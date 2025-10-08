"use client"; 

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="text-center py-10">
      <h2 className="text-2xl font-bold text-red-600">
        Oops! Something went wrong.
      </h2>
      <p className="mt-2 text-lg">
        {error.message || "An error occurred while loading this page."}
      </p>
      <button
        onClick={
          () => reset()
        }
        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Try again
      </button>
    </div>
  );
}
