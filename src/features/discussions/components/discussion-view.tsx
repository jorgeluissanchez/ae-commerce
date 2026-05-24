'use client';

import { usePathname } from 'next/navigation';

import { Spinner } from '@/core/components/ui/spinner';
import { formatDate } from '@/core/utils/format';

import { useDiscussion } from '../api/get-discussion';

import { UpdateDiscussion } from './update-discussion';

export const DiscussionView = ({ discussionId }: { discussionId: string }) => {
  const pathname = usePathname();
  const isPublicView = pathname?.startsWith?.('/public/');

  const discussionQuery = useDiscussion({
    discussionId,
  });

  if (discussionQuery.isLoading) {
    return (
      <div className="flex h-48 w-full items-center justify-center">
        <Spinner />
      </div>
    );
  }

  const discussion = discussionQuery?.data?.data;

  if (!discussion) return null;

  return (
    <div>
      <div className="flex justify-between">
        <span>
          <span className="text-xs font-bold">
            {formatDate(discussion.createdAt)}
          </span>
          {discussion.author && (
            <span className="ml-2 text-sm font-bold">
              by {discussion.author.firstName} {discussion.author.lastName}
            </span>
          )}
        </span>
      </div>
      <div className="mt-6 flex flex-col space-y-16">
        {!isPublicView && (
          <div className="flex justify-end">
            <UpdateDiscussion discussionId={discussionId} />
          </div>
        )}
        <div>
          <div className="overflow-hidden bg-white shadow sm:rounded-lg">
            <div className="px-4 py-5 sm:px-6">
              <div className="mt-1 max-w-2xl whitespace-pre-wrap text-sm text-gray-500">
                {discussion.body}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
