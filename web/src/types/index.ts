export type Status = "Working" | "WorkingRemotely" | "OnVacation" | "BusinessTrip";

export interface User {
  id: string;
  username: string;
  fullName: string;
  status: Status;
}

export interface Member {
  id: string;
  fullName: string;
  status: Status;
  updatedAt: string;
}

export interface StatusUpdate {
  status: Status;
  updatedAt: string;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface ApiError {
  error: {
    code: string;
    message: string;
  };
} 