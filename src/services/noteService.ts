import axios from "axios";
import type { Note } from "../types/note";

export type FetchNotesResponse = {
  notes: Note[];
  totalPages: number;
};

export type CreateNotePayload = {
  title: string;
  content: string;
  tag: 'Todo' | 'Work' | 'Personal' | 'Meeting' | 'Shopping';
};

const API_URL = "https://notehub-public.goit.study/api";
const TOKEN = import.meta.env.VITE_NOTEHUB_TOKEN;

const api = axios.create({
  baseURL: API_URL,
  headers: {
    Authorization: `Bearer ${TOKEN}`,
    "Content-Type": "application/json",
  },
});

export async function fetchNotes({
  page,
  perPage,
  search = "",
  tag,
  sortBy,
}: {
  page: number;
  perPage: number;
  search?: string;
  tag?: Note["tag"];
  sortBy?: "createdAt" | "updatedAt";
}): Promise<FetchNotesResponse> {
  const { data } = await api.get<FetchNotesResponse>("/notes", {
    params: {
      page,
      perPage,
      search,
      tag,
      sortBy,
    },
  });
  return data;
}

export async function createNote(payload: CreateNotePayload): Promise<Note> {
  const { data } = await api.post<Note>("/notes", payload);
  return data;
}

export async function deleteNote(id: string): Promise<Note> {
  const { data } = await api.delete<Note>(`/notes/${id}`);
  return data;
}