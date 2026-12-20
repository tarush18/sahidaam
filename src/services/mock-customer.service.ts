import { mockRequests } from "@/mocks/requests";
import { mockAdvisors } from "@/mocks/advisors";
import { mockCustomers } from "@/mocks/customers";
import type { IAdminService, IAdvisorService, ICustomerService } from "./interfaces";

export const mockCustomerService: ICustomerService = {
  async getRequestsByCustomer(customerId) {
    return mockRequests.filter((r) => r.customerId === customerId);
  },
  async getRequestById(requestId) {
    return mockRequests.find((r) => r.id === requestId);
  },
};

export const mockAdvisorService: IAdvisorService = {
  async getAssignedCases(advisorId) {
    return mockRequests.filter((r) => r.advisorId === advisorId);
  },
  async getProfile(advisorId) {
    return mockAdvisors.find((a) => a.id === advisorId);
  },
};

export const mockAdminService: IAdminService = {
  async getCustomers() {
    return mockCustomers;
  },
  async getAdvisors() {
    return mockAdvisors;
  },
  async getAllRequests() {
    return mockRequests;
  },
};
