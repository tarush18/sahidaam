import type {
  AdvisorProfile,
  AdvisoryRequest,
  CategoryItem,
  CustomerProfile,
  ServiceItem,
} from "@/types";

/**
 * Typed service contracts designed so future backend REST/GraphQL/RPC clients
 * can replace mock implementations cleanly without changing UI components.
 */
export interface IAdvisoryService {
  getServices(): Promise<ServiceItem[]>;
  getServiceBySlug(slug: string): Promise<ServiceItem | undefined>;
  getCategories(): Promise<CategoryItem[]>;
  getCategoryBySlug(slug: string): Promise<CategoryItem | undefined>;
}

export interface ICustomerService {
  getRequestsByCustomer(customerId: string): Promise<AdvisoryRequest[]>;
  getRequestById(requestId: string): Promise<AdvisoryRequest | undefined>;
}

export interface IAdvisorService {
  getAssignedCases(advisorId: string): Promise<AdvisoryRequest[]>;
  getProfile(advisorId: string): Promise<AdvisorProfile | undefined>;
}

export interface IAdminService {
  getCustomers(): Promise<CustomerProfile[]>;
  getAdvisors(): Promise<AdvisorProfile[]>;
  getAllRequests(): Promise<AdvisoryRequest[]>;
}
