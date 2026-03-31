"use client";

import { useTransition } from "react";
import { togglePropertyActive } from "./actions";

export function ToggleActiveButton({ id, isActive }: { id: string; isActive: boolean }) {
  const [pending, startTransition] = useTransition();

  return (
    <button
      disabled={pending}
      title={isActive ? "Deactivate property" : "Activate property"}
      className={`p-2 rounded-lg transition-all ${
        isActive
          ? "text-gray-400 hover:text-red-600 hover:bg-red-50"
          : "text-gray-400 hover:text-green-600 hover:bg-green-50"
      } ${pending ? "opacity-40 cursor-not-allowed" : ""}`}
      onClick={() =>
        startTransition(async () => {
          await togglePropertyActive(id, isActive);
        })
      }
    >
      {isActive ? (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
        </svg>
      ) : (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )}
    </button>
  );
}
