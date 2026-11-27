"use client";

import { useActionState, useId } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { subscribe } from "@/app/actions";

/** Email capture for release news, saved to MongoDB by a server action. */
export function SubscribeForm({ app, dark = false }: { app?: string; dark?: boolean }) {
  const [state, action, pending] = useActionState(subscribe, null);
  const id = useId();
  const statusId = `${id}-status`;
  const isError = state?.ok === false;
  const isSuccess = state?.ok === true;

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
          aria-invalid={isError || undefined}
          aria-describedby={statusId}
          placeholder="you@example.com"
          className={`min-h-12 flex-1 rounded-xl px-4 outline-none ring-1 ring-inset transition-colors focus:ring-2 focus:ring-lime-600 ${
            dark
              ? "bg-white/10 text-white ring-white/20 placeholder:text-gray-400"
              : "bg-white text-black ring-gray-200 placeholder:text-gray-400"
          }`}
        />
        {app && <input type="hidden" name="app" value={app} />}
        <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
        <button
          type="submit"
          disabled={pending}
          className="min-h-12 cursor-pointer rounded-xl bg-lime-600 px-5 font-medium text-white ring-1 ring-lime-700/30 transition-colors ring-inset hover:bg-lime-700 active:bg-lime-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending ? "Saving…" : "Notify me"}
        </button>
      </div>
      <p
        id={statusId}
        aria-live="polite"
        className={`mt-3 flex min-h-5 items-center justify-center gap-1.5 text-sm ${
          isError
            ? dark
              ? "font-medium text-white"
              : "font-medium text-black"
            : isSuccess
              ? dark
                ? "font-medium text-lime-600"
                : "font-medium text-lime-700"
              : dark
                ? "text-gray-400"
                : "text-gray-600"
        }`}
      >
        {isError && <AlertCircle className="size-4 shrink-0" />}
        {isSuccess && <CheckCircle2 className="size-4 shrink-0" />}
        <span>{state?.message ?? "Release news only. No spam, unsubscribe any time."}</span>
      </p>
    </form>
  );
}
