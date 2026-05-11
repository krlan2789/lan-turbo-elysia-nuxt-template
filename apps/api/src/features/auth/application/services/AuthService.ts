import { IUserRepository } from "../../domain/interfaces/UserRepository";
import { AuthError } from "../../domain/errors/AuthError";
import { RegisterDTO, LoginDTO, AuthResponse } from "../../domain/types/auth.types";

export class AuthService {
  constructor(private userRepository: IUserRepository) {}

  async register(dto: RegisterDTO, jwtSigner: any): Promise<AuthResponse> {
    const existing = await this.userRepository.findByEmail(dto.email);
    if (existing) {
      throw new AuthError("User already exists", 409);
    }

    const passwordHash = await Bun.password.hash(dto.password);
    
    const user = await this.userRepository.create({
      email: dto.email,
      passwordHash,
      name: dto.name,
      role: "MEMBER", // Default role
    });

    const token = await jwtSigner.sign({
      id: user.id,
      email: user.email,
      role: user.role,
    });

    return {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
      token,
    };
  }

  async login(dto: LoginDTO, jwtSigner: any): Promise<AuthResponse> {
    const user = await this.userRepository.findByEmail(dto.email);
    if (!user) {
      throw new AuthError("Invalid credentials");
    }

    const isPasswordValid = await Bun.password.verify(dto.password, user.passwordHash);
    if (!isPasswordValid) {
      throw new AuthError("Invalid credentials");
    }

    const token = await jwtSigner.sign({
      id: user.id,
      email: user.email,
      role: user.role,
    });

    return {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
      token,
    };
  }
}
