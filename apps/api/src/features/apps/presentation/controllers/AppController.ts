import { AppService } from "../../application/services/AppService";
import { CreateAppDTO, UpdateAppDTO } from "../../domain/types/app.types";
import { successResponse, errorResponse } from "../../../../lib/response";
import { AppError } from "../../domain/errors/AppError";

export class AppController {
  constructor(private appService: AppService) {}

  async create(dto: CreateAppDTO) {
    try {
      const result = await this.appService.createApp(dto);
      return successResponse("App created successfully", result);
    } catch (e: any) {
      if (e instanceof AppError) {
        return errorResponse(e.message);
      }
      return errorResponse("Failed to create app", e.message);
    }
  }

  async getAll() {
    try {
      const result = await this.appService.getApps();
      return successResponse("Apps retrieved successfully", result);
    } catch (e: any) {
      return errorResponse("Failed to retrieve apps", e.message);
    }
  }

  async getOne(id: string) {
    try {
      const result = await this.appService.getApp(id);
      return successResponse("App retrieved successfully", result);
    } catch (e: any) {
      if (e instanceof AppError) {
        return errorResponse(e.message);
      }
      return errorResponse("Failed to retrieve app", e.message);
    }
  }

  async update(id: string, dto: UpdateAppDTO) {
    try {
      const result = await this.appService.updateApp(id, dto);
      return successResponse("App updated successfully", result);
    } catch (e: any) {
      if (e instanceof AppError) {
        return errorResponse(e.message);
      }
      return errorResponse("Failed to update app", e.message);
    }
  }

  async delete(id: string) {
    try {
      await this.appService.deleteApp(id);
      return successResponse("App deleted successfully");
    } catch (e: any) {
      if (e instanceof AppError) {
        return errorResponse(e.message);
      }
      return errorResponse("Failed to delete app", e.message);
    }
  }
}
