import { Hono } from "hono";
import { handle } from "hono/vercel";

import auth from "@/app/server/auth/routes";
import schedule from "@/app/server/schedule/routes";
import layout from "@/app/server/layout/routes";
import workshops from "@/app/server/workshops/routes";

const app = new Hono().basePath("/api");

const routes = app
	.route("/auth", auth)
	.route("/schedule", schedule)
	.route("/layout", layout)
	.route("/workshops", workshops);

export const GET = handle(app);
export const POST = handle(app);

export type AppType = typeof routes;
