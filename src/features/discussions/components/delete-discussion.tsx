'use client';

import { useState } from 'react';
import { Trash } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/core/components/ui/button';
import { Drawer, DrawerContent, DrawerFooter, DrawerHeader } from '@/core/components/ui/drawer';
import { useUser } from '@/core/lib/auth';
import { canDeleteDiscussion } from '@/core/lib/authorization';

import { useDeleteDiscussion } from '../api/delete-discussion';

type DeleteDiscussionProps = {
  id: string;
};

export const DeleteDiscussion = ({ id }: DeleteDiscussionProps) => {
  const user = useUser();
  const [isOpen, setIsOpen] = useState(false);
  const deleteDiscussionMutation = useDeleteDiscussion({
    mutationConfig: {
      onSuccess: () => {
        toast.success('Discussion Deleted');
        setIsOpen(false);
      },
    },
  });

  if (!canDeleteDiscussion(user?.data)) {
    return null;
  }

  return (
    <>
      <Button size="sm" onClick={() => setIsOpen(true)}>
        <Trash className="size-4" />
        Delete Discussion
      </Button>
      <Drawer open={isOpen} onOpenChange={setIsOpen} direction="bottom">
        <DrawerContent>
          <DrawerHeader className="flex flex-col gap-1">
            <h2 className="text-lg font-bold">Delete Discussion</h2>
          </DrawerHeader>
          <div className="px-4 pb-4">
            <p className="text-sm text-gray-500">
              Are you sure you want to delete this discussion?
            </p>
          </div>
          <DrawerFooter>
            <Button variant="outline" onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              disabled={deleteDiscussionMutation.isPending}
              onClick={() => deleteDiscussionMutation.mutate({ discussionId: id })}
            >
              <Trash className="size-4" />
              {deleteDiscussionMutation.isPending ? 'Deleting...' : 'Delete Discussion'}
            </Button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </>
  );
};
