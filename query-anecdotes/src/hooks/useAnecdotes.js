import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import anecdotesService from "../service/anecdotes";
import useNotification from "./useNotification";

export function useAnecdotes(params) {
  const queryClient = useQueryClient();
  const { showSuccess, showError } = useNotification();

  const result = useQuery({
    queryKey: ["anecdotes"],
    queryFn: anecdotesService.getAll,
    retry: 1,
  });

  // console.log(JSON.parse(JSON.stringify(result)));

  const addNewMutation = useMutation({
    mutationFn: anecdotesService.add,
    onSuccess: (newAnecdote) => {
      const anecdotes = queryClient.getQueryData(["anecdotes"]);
      queryClient.setQueryData(["anecdotes"], [...anecdotes, newAnecdote]);
      showSuccess(`anecdote ${newAnecdote.content} created`);
    },
    onError: (error) => {
      showError(error.message);
    },
  });
  const voteMutation = useMutation({
    mutationFn: anecdotesService.vote,
    onSuccess: (updatedAnecdote) => {
      const anecdotes = queryClient.getQueryData(["anecdotes"]);
      queryClient.setQueryData(
        ["anecdotes"],
        anecdotes.map((a) =>
          a.id === updatedAnecdote.id ? updatedAnecdote : a,
        ),
      );
      showSuccess(`anecdote ${updatedAnecdote.content} voted`);
    },
  });

  return {
    anecdotes: result.data,
    isPending: result.isPending,
    isError: result.isError,
    addAnecdote: (content) => addNewMutation.mutate({ content, votes: 0 }),
    vote: (anecdote) =>
      voteMutation.mutate({
        ...anecdote,
        votes: anecdote.votes + 1,
      }),
  };
}
