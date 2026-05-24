type ResolveJoinTargetArgs = {
  eventId: string;
  user?: {
    id?: string | number | null;
  } | null;
};

export function resolveJoinTarget({ eventId, user }: ResolveJoinTargetArgs) {
  if (!eventId) {
    return "/app";
  }

  if (!user?.id) {
    return "/auth/login";
  }

  return `/app/discussions/${eventId}`;
}