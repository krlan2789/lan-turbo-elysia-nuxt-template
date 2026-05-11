import { User } from "../entities/User";

export interface IUserRepository {
  create(user: {
    email: string;
    passwordHash: string;
    name: string;
    role: string;
  }): Promise<User>;
  findByEmail(email: string): Promise<User | null>;
  findById(id: string): Promise<User | null>;
}
