import { Elysia, t } from "elysia";
import { AppController } from "../controllers/AppController";
import { AppService } from "../../application/services/AppService";
import { AppRepository } from "../../infrastructure/repositories/AppRepository";
import { CreateAppDTO, UpdateAppDTO } from "../../domain/types/app.types";

const appRepository = new AppRepository();
const appService = new AppService(appRepository);
const controller = new AppController(appService);

export const appRoutes = new Elysia({ prefix: "/apps" })
	// Public routes (no auth required)
	.get("/", () => controller.getAll(), {
		detail: {
			tags: ["Apps"],
			summary: "Retrieve all registered applications",
		},
	})
	.get("/:id", ({ params }) => controller.getOne(params.id), {
		params: t.Object({ id: t.String() }),
		detail: {
			tags: ["Apps"],
			summary: "Get a single application by ID",
		},
	})
	// Protected routes (JWT required)
	.guard({
		async onBeforeHandle({ jwt, request, set }) {
			const authHeader = request.headers.get("Authorization");
			if (!authHeader?.startsWith("Bearer ")) {
				set.status = 401;
				return { success: false, message: "Unauthorized" };
			}
			const token = authHeader.slice(7);
			const payload = await jwt.verify(token);
			if (!payload) {
				set.status = 401;
				return { success: false, message: "Invalid or expired token" };
			}
		},
	})
	.post("/", ({ body }) => controller.create(body as CreateAppDTO), {
		body: CreateAppDTO,
		detail: {
			tags: ["Apps"],
			summary: "Register a new application",
			security: [{ JwtAuth: [] }],
		},
	})
	.patch("/:id", ({ params, body }) => controller.update(params.id, body as UpdateAppDTO), {
		params: t.Object({ id: t.String() }),
		body: UpdateAppDTO,
		detail: {
			tags: ["Apps"],
			summary: "Update an application",
			security: [{ JwtAuth: [] }],
		},
	})
	.delete("/:id", ({ params }) => controller.delete(params.id), {
		params: t.Object({ id: t.String() }),
		detail: {
			tags: ["Apps"],
			summary: "Delete an application",
			security: [{ JwtAuth: [] }],
		},
	});
