"use server";

import { MongoServerError } from "mongodb";
import { collection } from "@/lib/db";
import { getApp } from "@/lib/content";
import { logger } from "@/lib/logger";

const log = logger("subscribe");

export type SubscribeState = { ok: boolean; message: string } | null;

/** Saves an email to `subscribers`, once per app (or once site-wide). */
export async function subscribe(_prev: SubscribeState, form: FormData): Promise<SubscribeState> {
  const rawEmail = form.get("email");
  const email = (typeof rawEmail === "string" ? rawEmail : "").trim().toLowerCase();
  // Bots fill every field; people never see this one.
  if (form.get("company")) return { ok: true, message: "Thanks! You're on the list." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.includes("..") || email.length > 254) {
    return { ok: false, message: "Please enter a valid email address." };
  }
  const rawSlug = form.get("app");
  const slug = typeof rawSlug === "string" ? rawSlug : "";
  const appSlug = slug && getApp(slug) ? slug : null;

  try {
    await (await collection("subscribers")).insertOne({ email, appSlug, createdAt: new Date() });
    await log.info("New subscriber", { appSlug });
  } catch (error) {
    if (!(error instanceof MongoServerError && error.code === 11000)) {
      await log.error("Saving a subscriber failed", { error });
      return { ok: false, message: "Something went wrong. Please try again in a minute." };
    }
  }
  return { ok: true, message: "Thanks! You're on the list." };
}
