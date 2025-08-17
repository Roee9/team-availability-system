import { useSearchParams } from 'react-router-dom';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Status } from '../types';

export function FilterSelect() {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentStatus = searchParams.get('status') || 'all';

  const handleStatusChange = (status: string) => {
    if (status === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ status });
    }
  };

  return (
    <div className="flex items-center gap-2">
      <label htmlFor="status-filter" className="text-sm font-medium">
        Filter by status:
      </label>
      <Select value={currentStatus} onValueChange={handleStatusChange}>
        <SelectTrigger id="status-filter" className="w-48">
          <SelectValue placeholder="All statuses" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All statuses</SelectItem>
          <SelectItem value="Working">Working</SelectItem>
          <SelectItem value="WorkingRemotely">Working Remotely</SelectItem>
          <SelectItem value="OnVacation">On Vacation</SelectItem>
          <SelectItem value="BusinessTrip">Business Trip</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
} 