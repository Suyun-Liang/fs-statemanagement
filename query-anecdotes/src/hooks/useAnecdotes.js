import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import anecdotesService from "../service/anecdotes";

export function useAnecdotes(params) {
  const queryClient = useQueryClient();

  const result = useQuery({
    queryKey: ["anecdotes"],
    queryFn: anecdotesService.getAll,
    retry: 1,
  });

  console.log(JSON.parse(JSON.stringify(result)));

  const addNewMutation = useMutation({
    mutationFn: anecdotesService.add,
    onSuccess: (newAnecdote) => {
      const anecdotes = queryClient.getQueryData(["anecdotes"]);
      queryClient.setQueryData(["anecdotes"], [...anecdotes, newAnecdote]);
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
