import { create } from "zustand";
import anecdoteService from "./service/anecdotes";
import { devtools } from "zustand/middleware";

export const useAnecdoteStore = create((set, get) => ({
  anecdotes: [],
  filter: "",
  actions: {
    vote: async (id) => {
      const anecdote = get().anecdotes.find((a) => a.id === id);
      const updatedAnecdote = await anecdoteService.vote(id, {
        ...anecdote,
        votes: anecdote.votes + 1,
      });
      set((state) => ({
        anecdotes: state.anecdotes
          .map((note) => (note.id === id ? updatedAnecdote : note))
          .toSorted((a, b) => b.votes - a.votes),
      }));
    },
    add: async (content) => {
      const newAnecdotes = await anecdoteService.create(content);
      set((state) => ({
        anecdotes: [...state.anecdotes, newAnecdotes],
      }));
    },
    filter: (input) => set(() => ({ filter: input.toLowerCase().trim() })),
    initial: async () => {
      const anecdotes = await anecdoteService.getAll();
      set(() => ({
        anecdotes: anecdotes.toSorted((a, b) => b.votes - a.votes),
      }));
    },
    deleteAnecdote: async (id) => {
      const deletedAnecdote = await anecdoteService.deleteAnecdote(id);
      set((state) => ({
        anecdotes: state.anecdotes.filter((a) => a.id !== deletedAnecdote.id),
      }));
    },
  },
}));

const useNotificationStore = create((set) => ({
  notification: null,
  actions: {
    showSuccess: (message) =>
      set(() => ({ notification: { message, type: "success" } })),
    showError: (message) =>
      set(() => ({ notification: { message, type: "error" } })),
    clearNotification: () => set({ notification: null }),
  },
}));

export const useAnecdotes = () => {
  const anecdotes = useAnecdoteStore((state) => state.anecdotes);
  const filter = useAnecdoteStore((state) => state.filter);
  const filterAnecdotes = anecdotes.filter((a) =>
    a.content.toLowerCase().includes(filter),
  );
  return filterAnecdotes;
};
export const useAnecdotesControls = () =>
  useAnecdoteStore((state) => state.actions);

export const useNotification = () =>
  useNotificationStore((state) => state.notification);
export const useNotificationControls = () =>
  useNotificationStore((state) => state.actions);
