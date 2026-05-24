'use client';

import { useState } from 'react';
import { Trash } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/core/components/ui/button';
import { Drawer, DrawerContent, DrawerFooter, DrawerHeader } from '@/core/components/ui/drawer';

import { useDeleteComment } from '@/features/comments/api/delete-comment';

type DeleteCommentProps = {
  id: string;
  discussionId: string;
};

export const DeleteComment = ({ id, discussionId }: DeleteCommentProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const deleteCommentMutation = useDeleteComment({
    discussionId,
    mutationConfig: {
      onSuccess: () => {
        toast.success('Comment Deleted');
        setIsOpen(false);
      },
    },
  });

  return (
    <>
      <Button size="sm" onClick={() => setIsOpen(true)}>
        <Trash className="size-4" />
        Delete Comment
      </Button>
      <Drawer open={isOpen} onOpenChange={setIsOpen} direction="bottom">
        <DrawerContent>
          <DrawerHeader className="flex flex-col gap-1">
            <h2 className="text-lg font-bold">Delete Comment</h2>
          </DrawerHeader>
          <div className="px-4 pb-4">
            <p className="text-sm text-gray-500">
              Are you sure you want to delete this comment?
            </p>
          </div>
          <DrawerFooter>
            <Button variant="outline" onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              disabled={deleteCommentMutation.isPending}
              onClick={() => deleteCommentMutation.mutate({ commentId: id })}
            >
              <Trash className="size-4" />
              {deleteCommentMutation.isPending ? 'Deleting...' : 'Delete Comment'}
            </Button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </>
  );
};
