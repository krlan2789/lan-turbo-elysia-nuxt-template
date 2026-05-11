import { IAppRepository } from "../../domain/interfaces/AppRepository";
import { AppError } from "../../domain/errors/AppError";
import { CreateAppDTO, UpdateAppDTO, AppResponse } from "../../domain/types/app.types";

export class AppService {
  constructor(private appRepository: IAppRepository) {}

  async createApp(dto: CreateAppDTO): Promise<AppResponse> {
    const existing = await this.appRepository.findBySlug(dto.slug);
    if (existing) {
      throw new AppError("App with this slug already exists", 409);
    }

    return await this.appRepository.create(dto);
  }

  async getApps(): Promise<AppResponse[]> {
    return await this.appRepository.findAll();
  }

  async getApp(id: string): Promise<AppResponse> {
    const app = await this.appRepository.findById(id);
    if (!app) {
      throw new AppError("App not found", 404);
    }
    return app;
  }

  async updateApp(id: string, dto: UpdateAppDTO): Promise<AppResponse> {
    await this.getApp(id);
    return await this.appRepository.update(id, dto);
  }

  async deleteApp(id: string): Promise<boolean> {
    await this.getApp(id);
    return await this.appRepository.delete(id);
  }
}
