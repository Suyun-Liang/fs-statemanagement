import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import AnecdoteForm from "./components/AnecdoteForm";
import Notification from "./components/Notification";
import anecdotesService from "./service/anecdotes";
import { useAnecdotes } from "./hooks/useAnecdotes";

const App = () => {
  const { anecdotes, isPending, isError, vote } = useAnecdotes();

  const handleVote = (anecdote) => {
    console.log("vote");
    vote(anecdote);
  };

  if (isPending) {
    return <div>Loading</div>;
  }

  if (isError) {
    return <div>anecdote service not available due to problems in server</div>;
  }

  return (
    <div>
      <h3>Anecdote app</h3>

      <Notification />
      <AnecdoteForm />

      {anecdotes.map((anecdote) => (
        <div key={anecdote.id}>
          <div>{anecdote.content}</div>
          <div>
            has {anecdote.votes}
            <button onClick={() => handleVote(anecdote)}>vote</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default App;
