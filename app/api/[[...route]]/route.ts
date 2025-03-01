import { Hono } from "hono";
import { handle } from "hono/vercel";

import auth from "@/app/server/auth/routes";
import schedule from "@/app/server/schedule/routes";

const app = new Hono().basePath("/api");

const routes = app.route("/auth", auth).route("/schedule", schedule);

export const GET = handle(app);
export const POST = handle(app);

export type AppType = typeof routes;
