export type EntryType =
  | "pages"
  | "services"
  | "materials"
  | "testimonials"
  | "faqs"
  | "projects"
  | "site_settings";

export type CmsEntry = {
  id: string | null;
  type: EntryType;
  slug: string;
  title: string;
  summary: string | null;
  body: string | null;
  imageUrl: string | null;
  data: Record<string, unknown>;
  published: boolean;
  sortOrder: number;
};

export type Lead = {
  id: string;
  name: string;
  email: string;
  phone: string;
  propertyType: string | null;
  service: string;
  zipCode: string | null;
  contactMethod: string | null;
  message: string;
  status: string;
  adminNotes: string | null;
  createdAt: string;
};
