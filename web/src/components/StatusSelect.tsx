import { useState } from 'react';
import { Button } from './ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Status } from '../types';

interface StatusSelectProps {
  initialStatus: Status;
  onUpdate: (status: Status) => void;
  isLoading?: boolean;
}

export function StatusSelect({ initialStatus, onUpdate, isLoading }: StatusSelectProps) {
  const [selectedStatus, setSelectedStatus] = useState<Status>(initialStatus);

  const handleUpdate = () => {
    onUpdate(selectedStatus);
  };

  return (
    <div className="flex items-center gap-3">
      <Select value={selectedStatus} onValueChange={(value: Status) => setSelectedStatus(value)}>
        <SelectTrigger className="w-48">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="Working">Working</SelectItem>
          <SelectItem value="WorkingRemotely">Working Remotely</SelectItem>
          <SelectItem value="OnVacation">On Vacation</SelectItem>
          <SelectItem value="BusinessTrip">Business Trip</SelectItem>
        </SelectContent>
      </Select>
      <Button 
        onClick={handleUpdate} 
        disabled={isLoading || selectedStatus === initialStatus}
        size="sm"
      >
        {isLoading ? 'Updating...' : 'Update'}
      </Button>
    </div>
  );
} 