// Route paths with optional role metadata for authorization-aware navigation
// Roles are defined in src/types/api.ts as: "ADMIN" | "USER"
// Note: STUDENT and JURY are event-specific subroles, not main user roles

export const paths = {
  home: {
    getHref: () => "/",
  },

  auth: {
    signup: {
      getHref: (redirectTo?: string | null | undefined) =>
        `/auth/signup${redirectTo ? `?redirectTo=${encodeURIComponent(redirectTo)}` : ""}`,
    },
    signup_sent: {
      getHref: () => '/auth/signup/sent',
    },
    login: {
      getHref: (redirectTo?: string | null | undefined) =>
        `/auth/login${redirectTo ? `?redirectTo=${encodeURIComponent(redirectTo)}` : ""}`,
    },
    forgot_password: {
      getHref: (redirectTo?: string | null | undefined) =>
        `/auth/fg-password${redirectTo ? `?redirectTo=${encodeURIComponent(redirectTo)}` : ""}`,
    },
    change_password: {
      getHref: (token: string) =>
        `/auth/chg-password?token=${encodeURIComponent(token)}`,
    },
    confirm: {
      getHref: (token: string) =>
        `/auth/confirm?token=${encodeURIComponent(token)}`,
    },
  },

  app: {
    root: {
      getHref: () => "/app",
      roles: ["Admin", "User"],
    },
    dashboard: {
      getHref: () => "/app",
      roles: ["Admin", "User"],
    },
    discussions: {
      getHref: () => "/app/discussions",
      roles: ["Admin"],
    },
    discussion: {
      getHref: (id: string) => `/app/discussions/${id}`,
      roles: ["Admin"],
    },
    profile: {
      getHref: () => "/app/profile",
      roles: ["Admin", "User"],
    },
  },
} as const;
