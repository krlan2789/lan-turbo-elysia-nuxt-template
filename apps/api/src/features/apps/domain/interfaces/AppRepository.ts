import { App } from "../entities/App";

export interface IAppRepository {
  create(data: { name: string; slug: string; description?: string }): Promise<App>;
  findById(id: string): Promise<App | null>;
  findBySlug(slug: string): Promise<App | null>;
  findAll(): Promise<App[]>;
  update(id: string, data: Partial<App>): Promise<App>;
  delete(id: string): Promise<boolean>;
}
