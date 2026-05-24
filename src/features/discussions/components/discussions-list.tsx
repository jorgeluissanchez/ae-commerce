'use client';

import { useQueryClient } from '@tanstack/react-query';
import NextLink from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from '@/core/components/ui/pagination';
import { Spinner } from '@/core/components/ui/spinner';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/core/components/ui/table';
import { paths } from '@/core/config/paths';
import { formatDate } from '@/core/utils/format';

import { getDiscussionQueryOptions } from '@/features/discussions/api/get-discussion';
import { useDiscussions } from '@/features/discussions/api/get-discussions';
import { DeleteDiscussion } from '@/features/discussions/components/delete-discussion';

export type DiscussionsListProps = {
  onDiscussionPrefetch?: (id: string) => void;
};

export const DiscussionsList = ({
  onDiscussionPrefetch,
}: DiscussionsListProps) => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const page = searchParams?.get('page') ? Number(searchParams.get('page')) : 1;

  const discussionsQuery = useDiscussions({ page });
  const queryClient = useQueryClient();

  if (discussionsQuery.isLoading) {
    return (
      <div className="flex h-48 w-full items-center justify-center">
        <Spinner className="size-8" />
      </div>
    );
  }

  const discussions = discussionsQuery.data?.data;
  const meta = discussionsQuery.data?.meta;

  if (!discussions) return null;

  return (
    <div className="space-y-4">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Title</TableHead>
            <TableHead>Created At</TableHead>
            <TableHead />
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {discussions.map((discussion) => (
            <TableRow key={discussion.id}>
              <TableCell>{discussion.title}</TableCell>
              <TableCell>{formatDate(discussion.createdAt)}</TableCell>
              <TableCell>
                <NextLink
                  href={paths.app.discussion.getHref(discussion.id)}
                  className="text-sm font-medium underline"
                  onMouseEnter={() => {
                    queryClient.prefetchQuery(
                      getDiscussionQueryOptions(discussion.id),
                    );
                    onDiscussionPrefetch?.(discussion.id);
                  }}
                >
                  View
                </NextLink>
              </TableCell>
              <TableCell>
                <DeleteDiscussion id={discussion.id} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {meta && meta.totalPages > 1 && (
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  if (page > 1) router.push(`?page=${page - 1}`);
                }}
                aria-disabled={page <= 1}
              />
            </PaginationItem>
            <PaginationItem>
              <PaginationNext
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  if (page < meta.totalPages)
                    router.push(`?page=${page + 1}`);
                }}
                aria-disabled={page >= meta.totalPages}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )}
    </div>
  );
};
