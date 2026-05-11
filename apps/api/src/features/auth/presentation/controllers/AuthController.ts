import { AuthService } from "../../application/services/AuthService";
import { RegisterDTO, LoginDTO } from "../../domain/types/auth.types";
import { successResponse, errorResponse } from "../../../../lib/response";
import { AuthError } from "../../domain/errors/AuthError";

export class AuthController {
  constructor(private authService: AuthService) {}

  async register(dto: RegisterDTO, jwt: any) {
    try {
      const result = await this.authService.register(dto, jwt);
      return successResponse("User registered successfully", result);
    } catch (e: any) {
      if (e instanceof AuthError) {
        return errorResponse(e.message);
      }
      return errorResponse("Registration failed", e.message);
    }
  }

  async login(dto: LoginDTO, jwt: any) {
    try {
      const result = await this.authService.login(dto, jwt);
      return successResponse("Login successful", result);
    } catch (e: any) {
      if (e instanceof AuthError) {
        return errorResponse(e.message);
      }
      return errorResponse("Login failed", e.message);
    }
  }
}
