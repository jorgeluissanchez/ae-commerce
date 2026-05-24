'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { Pen } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/core/components/ui/button';
import { Drawer, DrawerContent, DrawerFooter, DrawerHeader } from '@/core/components/ui/drawer';
import { Input } from '@/core/components/ui/input';
import { Switch } from '@/core/components/ui/switch';
import { Textarea } from '@/core/components/ui/textarea';
import { useUser } from '@/core/lib/auth';
import { canUpdateDiscussion } from '@/core/lib/authorization';

import { useDiscussion } from '../api/get-discussion';
import {
  updateDiscussionInputSchema,
  useUpdateDiscussion,
} from '../api/update-discussion';

type UpdateDiscussionProps = {
  discussionId: string;
};

export const UpdateDiscussion = ({ discussionId }: UpdateDiscussionProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isPublic, setIsPublic] = useState(false);
  const discussionQuery = useDiscussion({ discussionId });
  const updateDiscussionMutation = useUpdateDiscussion({
    mutationConfig: {
      onSuccess: () => {
        toast.success('Discussion Updated');
        setIsOpen(false);
      },
    },
  });

  useEffect(() => {
    setIsPublic(discussionQuery.data?.data?.public ?? false);
  }, [discussionQuery.data?.data?.public]);

  const user = useUser();

  if (!canUpdateDiscussion(user?.data)) {
    return null;
  }

  const discussion = discussionQuery.data?.data;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData);
    const processedData = {
      ...data,
      public: data.public === 'on',
    };
    const values = await updateDiscussionInputSchema.parseAsync(processedData);
    await updateDiscussionMutation.mutateAsync({
      data: values,
      discussionId,
    });
  };

  return (
    <>
      <Button size="sm" onClick={() => setIsOpen(true)}>
        <Pen className="size-4" />
        Update Discussion
      </Button>
      <Drawer open={isOpen} onOpenChange={setIsOpen} direction="bottom">
        <DrawerContent>
          <form id="update-discussion" onSubmit={handleSubmit}>
            <DrawerHeader>Update Discussion</DrawerHeader>
            <div className="w-full space-y-4 px-4 pb-4">
              <div className="space-y-2">
                <label htmlFor="title" className="text-sm font-medium">Title</label>
                <Input id="title" name="title" defaultValue={discussion?.title ?? ''} />
              </div>
              <div className="space-y-2">
                <label htmlFor="body" className="text-sm font-medium">Body</label>
                <Textarea id="body" name="body" defaultValue={discussion?.body ?? ''} />
              </div>
              <div className="flex items-center space-x-2">
                <Switch
                  checked={isPublic}
                  onCheckedChange={setIsPublic}
                  id="public"
                />
                <input
                  type="hidden"
                  name="public"
                  value={isPublic ? 'on' : 'off'}
                />
                <label htmlFor="public" className="text-sm font-medium">Public</label>
              </div>
            </div>
            <DrawerFooter>
              <Button type="submit" disabled={updateDiscussionMutation.isPending}>
                {updateDiscussionMutation.isPending ? 'Submitting...' : 'Submit'}
              </Button>
            </DrawerFooter>
          </form>
        </DrawerContent>
      </Drawer>
    </>
  );
};
