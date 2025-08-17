import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import api from './api';
import { User, Member, Status, LoginCredentials, StatusUpdate } from '../types';

// Get current user
export function useMe() {
  return useQuery({
    queryKey: ['me'],
    queryFn: async (): Promise<User> => {
      const response = await api.get('/me');
      return response.data;
    },
    retry: false,
  });
}

// Login
export function useLogin() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: async (credentials: LoginCredentials): Promise<User> => {
      const response = await api.post('/auth/login', credentials);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['me'] });
      navigate('/statuses');
    },
  });
}

// Logout
export function useLogout() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: async () => {
      await api.post('/auth/logout');
    },
    onSuccess: () => {
      queryClient.clear();
      navigate('/login');
    },
  });
}

// Update status
export function useUpdateStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (status: Status): Promise<StatusUpdate> => {
      const response = await api.patch('/status', { status });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['me'] });
      queryClient.invalidateQueries({ queryKey: ['members'] });
    },
  });
}

// Get team members
export function useMembers(status?: Status) {
  return useQuery({
    queryKey: ['members', status || ''],
    queryFn: async (): Promise<Member[]> => {
      const params = status ? { status } : {};
      const response = await api.get('/statuses', { params });
      return response.data;
    },
  });
} 