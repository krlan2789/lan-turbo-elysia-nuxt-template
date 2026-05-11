import { t, Static } from "elysia";

export const RegisterDTO = t.Object({
  email: t.String({ format: "email" }),
  password: t.String({ minLength: 8 }),
  name: t.String({ minLength: 2 }),
});

export const LoginDTO = t.Object({
  email: t.String({ format: "email" }),
  password: t.String(),
});

export type RegisterDTO = Static<typeof RegisterDTO>;
export type LoginDTO = Static<typeof LoginDTO>;

export type UserRole = "ADMIN" | "MEMBER";

export interface AuthResponse {
  user: {
    id: string;
    email: string;
    name: string;
    role: UserRole;
  };
  token: string;
}
