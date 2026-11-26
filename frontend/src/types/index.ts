export interface User { id: number; name: string; email: string; }

export interface Location {
  id: number;
  name: string;
  building: string;
  floor: number;
  status: "OPEN" | "CLOSED";
  description: string;
}

export interface Page<T> {
  items: T[];
  page: number;
  size: number;
  totalItems: number;
  totalPages: number;
}

export interface ApiError { code: string; message: string; }


export interface Ticket {
  id: number;
  resourceId: number;
  resourceName: string;
  description: string;
  status: "OPEN" | "CLOSED";
}
