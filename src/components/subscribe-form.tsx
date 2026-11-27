"use client";

import { useActionState, useId } from "react";
import { subscribe } from "@/app/actions";

/** Email capture for release news, saved to MongoDB by a server action. */
export function SubscribeForm({ app, dark = false }: { app?: string; dark?: boolean }) {
  const [state, action, pending] = useActionState(subscribe, null);
  const id = useId();
  return (
    <form action={action} className="mx-auto w-full max-w-md">
      <div className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor={id} className="sr-only">
          Email address
        </label>
        <input
          id={id}
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          className={`min-h-12 flex-1 rounded-xl px-4 outline-none ring-1 ring-inset focus:ring-2 focus:ring-lime-600 ${
            dark ? "bg-white/10 text-white ring-white/15 placeholder:text-gray-500" : "bg-white text-black ring-gray-200 placeholder:text-gray-400"
          }`}
        />
        {app && <input type="hidden" name="app" value={app} />}
        <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
        <button
          type="submit"
          disabled={pending}
          className="min-h-12 rounded-xl bg-lime-600 px-5 font-medium text-white transition-colors hover:bg-lime-700 disabled:opacity-60"
        >
          {pending ? "Saving…" : "Notify me"}
        </button>
      </div>
      <p aria-live="polite" className={`mt-3 min-h-5 text-sm ${state?.ok === false ? "text-black" : dark ? "text-gray-400" : "text-gray-500"}`}>
        {state?.message ?? "Release news only. No spam, unsubscribe any time."}
      </p>
    </form>
  );
}
