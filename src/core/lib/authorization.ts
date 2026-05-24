import type { Comment, User } from "@/core/types/api";

const hasRole = (user: User | null | undefined, roleName: string): boolean => {
  return user?.platformRoles?.some(role => role.name === roleName) ?? false;
};

export const canCreateDiscussion = (user: User | null | undefined) => {
  return hasRole(user, "Admin");
};
export const canDeleteDiscussion = (user: User | null | undefined) => {
  return hasRole(user, "Admin");
};
export const canUpdateDiscussion = (user: User | null | undefined) => {
  return hasRole(user, "Admin");
};

export const canDeleteComment = (
  user: User | null | undefined,
  comment: Comment
) => {
  if (hasRole(user, "Admin")) {
    return true;
  }

  // Los USER pueden eliminar sus propios comentarios
  if (hasRole(user, "User") && comment.author?.id === user?.id) {
    return true;
  }

  return false;
};
