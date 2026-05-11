import { prisma } from "../../../../lib/prisma";
import { User } from "../../domain/entities/User";
import { IUserRepository } from "../../domain/interfaces/UserRepository";
import { UserRole } from "../../domain/types/auth.types";

export class UserRepository implements IUserRepository {
  async create(data: {
    email: string;
    passwordHash: string;
    name: string;
    role: string;
  }): Promise<User> {
    const user = await prisma.user.create({
      data: {
        email: data.email,
        password_hash: data.passwordHash,
        name: data.name,
        role: data.role,
      },
    });

    return this.mapToEntity(user);
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) return null;
    return this.mapToEntity(user);
  }

  async findById(id: string): Promise<User | null> {
    const user = await prisma.user.findUnique({
      where: { id },
    });

    if (!user) return null;
    return this.mapToEntity(user);
  }

  private mapToEntity(data: any): User {
    return new User({
      id: data.id,
      email: data.email,
      passwordHash: data.password_hash,
      name: data.name,
      role: data.role as UserRole,
      createdAt: data.created_at,
      updatedAt: data.updated_at,
    });
  }
}
