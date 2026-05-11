import { Elysia, t } from "elysia";
import { AuthController } from "../controllers/AuthController";
import { AuthService } from "../../application/services/AuthService";
import { UserRepository } from "../../infrastructure/repositories/UserRepository";
import { RegisterDTO, LoginDTO } from "../../domain/types/auth.types";

const userRepository = new UserRepository();
const authService = new AuthService(userRepository);
const controller = new AuthController(authService);

export const authRoutes = new Elysia({ prefix: "/auth" })
	.post("/register", ({ body, jwt }) => controller.register(body as RegisterDTO, jwt), {
		body: RegisterDTO,
		detail: {
			tags: ["Auth"],
			summary: "Register a new user",
		},
	})
	.post("/login", ({ body, jwt }) => controller.login(body as LoginDTO, jwt), {
		body: LoginDTO,
		detail: {
			tags: ["Auth"],
			summary: "Authenticate user and return JWT",
		},
	});
