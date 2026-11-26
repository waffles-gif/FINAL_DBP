import axios from "axios";
import api from "./axios";
import type { ApiError, Location, Page, Ticket, User } from "../types";

export const registerUser = async (name: string, email: string, password: string) =>
  (await api.post<User>("/auth/register", { name, email, password })).data;

export const loginUser = async (email: string, password: string) =>
  (await api.post<{ token: string }>("/auth/login", { email, password })).data;

export const getLocations = async (page: number, size = 5) =>
  (await api.get<Page<Location>>("/locations", { params: { page, size } })).data;


export const getErrorMsg = (err: unknown) =>
  axios.isAxiosError<ApiError>(err) && err.response
    ? err.response.data.message
    : "No se pudo conectar con el servidor";

export const getLocation = async (id: string) =>
  (await api.get<Location>(`/locations/${id}`)).data;

export const createTicket = async (id: string, description: string) =>
  (await api.post(`/locations/${id}/tickets`, { description })).data;

export const getMyTickets = async () =>
  (await api.get<Ticket[]>("/me/tickets")).data;

export const closeTicket = async (id: number) =>
  (await api.patch<Ticket>(`/tickets/${id}/close`)).data;
