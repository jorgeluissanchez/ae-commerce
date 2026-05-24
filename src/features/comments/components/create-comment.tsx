'use client';

import { useState, type FormEvent } from 'react';
import { Plus } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/core/components/ui/button';
import { Drawer, DrawerContent, DrawerFooter, DrawerHeader } from '@/core/components/ui/drawer';
import { Input } from '@/core/components/ui/input';
import { Textarea } from '@/core/components/ui/textarea';

import {
  createCommentInputSchema,
  useCreateComment,
} from '../api/create-comment';

type CreateCommentProps = {
  discussionId: string;
};

export const CreateComment = ({ discussionId }: CreateCommentProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const createCommentMutation = useCreateComment({
    discussionId,
    mutationConfig: {
      onSuccess: () => {
        toast.success('Comment Created');
        setIsOpen(false);
      },
    },
  });

  return (
    <>
      <Button size="sm" onClick={() => setIsOpen(true)}>
        <Plus className="size-4" />
        Create Comment
      </Button>
      <Drawer open={isOpen} onOpenChange={setIsOpen} direction="bottom">
        <DrawerContent>
          <form
            id="create-comment"
            onSubmit={async (event: FormEvent<HTMLFormElement>) => {
              event.preventDefault();
              const formData = new FormData(event.currentTarget);
              const values = await createCommentInputSchema.parseAsync(Object.fromEntries(formData));
              await createCommentMutation.mutateAsync({ data: values });
            }}
          >
            <DrawerHeader>Create Comment</DrawerHeader>
            <div className="w-full px-4 pb-4 space-y-4">
              <div className="space-y-2">
                <label htmlFor="body" className="text-sm font-medium">Body</label>
                <Textarea id="body" name="body" />
              </div>
              <Input type="hidden" name="discussionId" value={discussionId} />
            </div>
            <DrawerFooter>
              <Button type="submit" disabled={createCommentMutation.isPending}>
                {createCommentMutation.isPending ? 'Submitting...' : 'Submit'}
              </Button>
            </DrawerFooter>
          </form>
        </DrawerContent>
      </Drawer>
    </>
  );
};