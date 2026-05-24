'use client';

import { useState, type FormEvent } from 'react';
import { Plus } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/core/components/ui/button';
import { Drawer, DrawerContent, DrawerFooter, DrawerHeader } from '@/core/components/ui/drawer';
import { Input } from '@/core/components/ui/input';
import { Switch } from '@/core/components/ui/switch';
import { Textarea } from '@/core/components/ui/textarea';
import { useUser } from '@/core/lib/auth';
import { canCreateDiscussion } from '@/core/lib/authorization';

import {
  createDiscussionInputSchema,
  useCreateDiscussion,
} from '@/features/discussions/api/create-discussion';

export const CreateDiscussion = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isPublic, setIsPublic] = useState(false);
  const createDiscussionMutation = useCreateDiscussion({
    mutationConfig: {
      onSuccess: () => {
        toast.success('Discussion Created');
        setIsOpen(false);
      },
    },
  });

  const user = useUser();

  if (!canCreateDiscussion(user?.data)) {
    return null;
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData);
    const processedData = {
      ...data,
      public: data.public === 'on',
    };
    const values = await createDiscussionInputSchema.parseAsync(processedData);
    await createDiscussionMutation.mutateAsync({ data: values });
  };

  return (
    <>
      <Button size="sm" onClick={() => setIsOpen(true)}>
        <Plus className="size-4" />
        Create Discussion
      </Button>
      <Drawer open={isOpen} onOpenChange={setIsOpen} direction="bottom">
        <DrawerContent>
          <form id="create-discussion" onSubmit={handleSubmit}>
            <DrawerHeader>Create Discussion</DrawerHeader>
            <div className="w-full space-y-4 px-4 pb-4">
              <div className="space-y-2">
                <label htmlFor="title" className="text-sm font-medium">Title</label>
                <Input id="title" name="title" />
              </div>
              <div className="space-y-2">
                <label htmlFor="body" className="text-sm font-medium">Body</label>
                <Textarea id="body" name="body" />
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
              <Button type="submit" disabled={createDiscussionMutation.isPending}>
                {createDiscussionMutation.isPending ? 'Submitting...' : 'Submit'}
              </Button>
            </DrawerFooter>
          </form>
        </DrawerContent>
      </Drawer>
    </>
  );
};
