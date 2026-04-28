import React from "react";

function Loading() {
  return (
    <div className="fixed top-0 left-0 min-h-screen w-screen flex items-center justify-center bg-gray-100/90 z-50">
      <div className="flex flex-col items-center justify-center">
        <div className="mb-4">
          <svg
            className="animate-spin h-12 w-12 text-indigo-600"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647zM20 12a8 8 0 01-8 8v4c6.627 0 12-5.373 12-12h-4zm-2-5.291A7.962 7.962 0 0120 12h4c0-3.042-1.135-5.824-3-7.938l-3 2.647z"
            ></path>
          </svg>
        </div>
        <div className="text-xl font-semibold text-gray-800">Loading...</div>
      </div>
    </div>
  );
}

export default Loading;
