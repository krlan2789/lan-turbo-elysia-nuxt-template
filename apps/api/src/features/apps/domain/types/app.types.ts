import { t, Static } from "elysia";

export const CreateAppDTO = t.Object({
  name: t.String({ minLength: 2 }),
  slug: t.String({ minLength: 2 }),
  description: t.Optional(t.String()),
});

export const UpdateAppDTO = t.Partial(CreateAppDTO);

export type CreateAppDTO = Static<typeof CreateAppDTO>;
export type UpdateAppDTO = Static<typeof UpdateAppDTO>;

export type AppStatus = "ACTIVE" | "INACTIVE" | "DEPRECATED";

export interface AppResponse {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  status: AppStatus;
  createdAt: Date;
  updatedAt: Date;
}
