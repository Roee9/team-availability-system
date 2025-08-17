import { useSearchParams } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { StatusSelect } from '../components/StatusSelect';
import { FilterSelect } from '../components/FilterSelect';
import { MembersTable } from '../components/MembersTable';
import { useMe, useUpdateStatus, useMembers, useLogout } from '../lib/hooks';
import { useToast } from '../lib/use-toast';
import { Status } from '../types';

export function Statuses() {
  const { toast } = useToast();
  const [searchParams] = useSearchParams();
  const { data: user } = useMe();
  const updateStatus = useUpdateStatus();
  const logout = useLogout();

  // Get status filter from URL query params
  const statusFilter = searchParams.get('status') as Status | null;
  const { data: members, isLoading } = useMembers(statusFilter || undefined);

  const handleStatusUpdate = async (newStatus: Status) => {
    try {
      await updateStatus.mutateAsync(newStatus);
      toast({
        title: 'Success',
        description: 'Status updated successfully',
      });
    } catch (error: any) {
      const message = error.response?.data?.error?.message || 'Failed to update status';
      toast({
        title: 'Error',
        description: message,
        variant: 'destructive',
      });
    }
  };

  const handleLogout = () => {
    logout.mutate();
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Team Availability</h1>
            <p className="text-gray-600">
              Welcome back, {user.fullName}! You are currently{' '}
              <span className="font-medium text-blue-600">
                {user.status === 'Working' && 'Working'}
                {user.status === 'WorkingRemotely' && 'Working Remotely'}
                {user.status === 'OnVacation' && 'On Vacation'}
                {user.status === 'BusinessTrip' && 'On a Business Trip'}
              </span>
            </p>
          </div>
          <Button variant="outline" onClick={handleLogout}>
            Logout
          </Button>
        </div>

        {/* My Status Card */}
        <Card>
          <CardHeader>
            <CardTitle>My Status</CardTitle>
            <CardDescription>Update your current availability status</CardDescription>
          </CardHeader>
          <CardContent>
            <StatusSelect
              initialStatus={user.status}
              onUpdate={handleStatusUpdate}
              isLoading={updateStatus.isPending}
            />
          </CardContent>
        </Card>

        {/* Team Members Section */}
        <Card>
          <CardHeader>
            <CardTitle>Team Members</CardTitle>
            <CardDescription>View and filter team member statuses</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <FilterSelect />
            <MembersTable members={members || []} isLoading={isLoading} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
} 