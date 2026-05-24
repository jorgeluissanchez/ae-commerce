export type BaseEntity = {
  id: string;
  createdAt: number;
};

export type Entity<T> = {
  [K in keyof T]: T[K];
} & BaseEntity;

export type CategoryCriteriaGroup = {
  category: string;
  weight: number;
  criterions: {
    id: number;
    name: string;
  }[];
};

export type CourseCategory = CategoryCriteriaGroup;

export type Meta = {
  page: number;
  total: number;
  totalPages: number;
};

export type PlatformRole = {
  id: number;
  name: string;
  scope: string;
};

export type User = {
  id: string | number;
  createdAt?: number;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  studentCode?: string;
  active: boolean;
  status: string;
  platformRoles: PlatformRole[];
  platformPermissions: string[];
};

export type AuthResponse = {
  message: string;
};

export type Discussion = Entity<{
  title: string;
  body: string;
  teamId: string;
  author: User;
  public: boolean;
}>;

export type Comment = Entity<{
  body: string;
  discussionId: string;
  author: User;
}>;