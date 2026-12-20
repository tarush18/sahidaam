import { mockCategories } from "@/mocks/categories";
import { mockServices } from "@/mocks/services";
import type { IAdvisoryService } from "./interfaces";

export const mockAdvisoryService: IAdvisoryService = {
  async getServices() {
    return mockServices;
  },
  async getServiceBySlug(slug) {
    return mockServices.find((item) => item.slug === slug);
  },
  async getCategories() {
    return mockCategories;
  },
  async getCategoryBySlug(slug) {
    return mockCategories.find((item) => item.slug === slug);
  },
};
