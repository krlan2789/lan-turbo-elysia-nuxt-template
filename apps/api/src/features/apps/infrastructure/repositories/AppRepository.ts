import { prisma } from "../../../../lib/prisma";
import { App } from "../../domain/entities/App";
import { IAppRepository } from "../../domain/interfaces/AppRepository";
import { AppStatus } from "../../domain/types/app.types";

export class AppRepository implements IAppRepository {
  async create(data: { name: string; slug: string; description?: string }): Promise<App> {
    const app = await prisma.app.create({
      data: {
        name: data.name,
        slug: data.slug,
        description: data.description,
        status: "ACTIVE",
      },
    });

    return this.mapToEntity(app);
  }

  async findById(id: string): Promise<App | null> {
    const app = await prisma.app.findUnique({
      where: { id },
    });

    if (!app) return null;
    return this.mapToEntity(app);
  }

  async findBySlug(slug: string): Promise<App | null> {
    const app = await prisma.app.findUnique({
      where: { slug },
    });

    if (!app) return null;
    return this.mapToEntity(app);
  }

  async findAll(): Promise<App[]> {
    const apps = await prisma.app.findMany();
    return apps.map(this.mapToEntity);
  }

  async update(id: string, data: Partial<App>): Promise<App> {
    const app = await prisma.app.update({
      where: { id },
      data: {
        name: data.name,
        slug: data.slug,
        description: data.description,
        status: data.status,
      },
    });

    return this.mapToEntity(app);
  }

  async delete(id: string): Promise<boolean> {
    await prisma.app.delete({
      where: { id },
    });
    return true;
  }

  private mapToEntity(data: any): App {
    return new App({
      id: data.id,
      name: data.name,
      slug: data.slug,
      description: data.description,
      status: data.status as AppStatus,
      createdAt: data.created_at,
      updatedAt: data.updated_at,
    });
  }
}
