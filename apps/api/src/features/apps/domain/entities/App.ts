import { AppStatus } from "../types/app.types";

export class App {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  status: AppStatus;
  createdAt: Date;
  updatedAt: Date;

  constructor(data: {
    id: string;
    name: string;
    slug: string;
    description: string | null;
    status: AppStatus;
    createdAt: Date;
    updatedAt: Date;
  }) {
    this.id = data.id;
    this.name = data.name;
    this.slug = data.slug;
    this.description = data.description;
    this.status = data.status;
    this.createdAt = data.createdAt;
    this.updatedAt = data.updatedAt;
  }
}
