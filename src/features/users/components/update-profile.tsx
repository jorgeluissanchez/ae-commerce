'use client';

import { useState, type FormEvent } from 'react';
import { Pen } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/core/components/ui/button';
import { Drawer, DrawerContent, DrawerFooter, DrawerHeader } from '@/core/components/ui/drawer';
import { Input } from '@/core/components/ui/input';
import { Textarea } from '@/core/components/ui/textarea';
import { useIsMobile } from '@/core/hooks/use-mobile';
import { useUser } from '@/core/lib/auth';

import {
  updateProfileInputSchema,
  useUpdateProfile,
} from '../api/update-profile';

export const UpdateProfile = () => {
  const [isOpen, setIsOpen] = useState(false);
  const user = useUser();
  const isMobile = useIsMobile();
  const updateProfileMutation = useUpdateProfile({
    mutationConfig: {
      onSuccess: () => {
        toast.success('Profile Updated');
        setIsOpen(false);
      },
    },
  });

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData);
    const values = await updateProfileInputSchema.parseAsync(data);
    await updateProfileMutation.mutateAsync({ data: values });
  };

  return (
    <>
      <Button size="sm" onClick={() => setIsOpen(true)}>
        <Pen className="size-4" />
        Update Profile
      </Button>
      <Drawer
        open={isOpen}
        onOpenChange={setIsOpen}
        direction={isMobile ? 'bottom' : 'right'}
      >
        <DrawerContent>
          <form id="update-profile" onSubmit={handleSubmit}>
            <DrawerHeader className="flex flex-col gap-1">Update Profile</DrawerHeader>
            <div className="w-full space-y-4 px-4 pb-4">
              <div className="space-y-2">
                <label htmlFor="firstName" className="text-sm font-medium">First Name</label>
                <Input id="firstName" name="firstName" defaultValue={user.data?.firstName ?? ''} />
              </div>
              <div className="space-y-2">
                <label htmlFor="lastName" className="text-sm font-medium">Last Name</label>
                <Input id="lastName" name="lastName" defaultValue={user.data?.lastName ?? ''} />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium">Email Address</label>
                <Input id="email" name="email" type="email" defaultValue={user.data?.email ?? ''} />
              </div>
              <div className="space-y-2">
                <label htmlFor="bio" className="text-sm font-medium">Bio</label>
                <Textarea id="bio" name="bio" defaultValue={(user.data as { bio?: string } | undefined)?.bio ?? ''} />
              </div>
            </div>
            <DrawerFooter>
              <Button variant="outline" onClick={() => setIsOpen(false)}>
                Close
              </Button>
              <Button type="submit" disabled={updateProfileMutation.isPending}>
                {updateProfileMutation.isPending ? 'Submitting...' : 'Submit'}
              </Button>
            </DrawerFooter>
          </form>
        </DrawerContent>
      </Drawer>
    </>
  );
};