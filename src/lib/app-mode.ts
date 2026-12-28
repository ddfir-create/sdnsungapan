export type AppMode = "demo" | "production";

const rawMode = (process.env.NEXT_PUBLIC_APP_MODE ?? "demo")
  .trim()
  .toLowerCase();

export const APP_MODE: AppMode =
  rawMode === "production" ? "production" : "demo";

export const isDemoMode = APP_MODE === "demo";

const parsedSeconds = Number(process.env.NEXT_PUBLIC_DEMO_TIMER_SECONDS);
export const DEMO_TIMER_SECONDS =
  Number.isFinite(parsedSeconds) && parsedSeconds > 0 ? parsedSeconds : 15;
