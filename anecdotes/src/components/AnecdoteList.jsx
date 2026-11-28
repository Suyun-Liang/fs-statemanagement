import {
  useAnecdotes,
  useAnecdotesControls,
  useNotificationControls,
} from "../store";

function AnecdoteList() {
  const anecdotes = useAnecdotes();
  const { vote, deleteAnecdote } = useAnecdotesControls();
  const { showSuccess } = useNotificationControls();

  async function handleClick(anecdote) {
    await vote(anecdote.id);
    showSuccess(`You voted "${anecdote.content}"`);
  }
  async function handleDelete(anecdote) {
    await deleteAnecdote(anecdote.id);
    showSuccess(`You deleted "${anecdote.content}"`);
  }

  return (
    <>
      {anecdotes.map((anecdote) => (
        <div key={anecdote.id}>
          <div>{anecdote.content}</div>
          <div>
            has {anecdote.votes}
            <button onClick={() => handleClick(anecdote)}>vote</button>
            <button onClick={() => handleDelete(anecdote)}>delete</button>
          </div>
        </div>
      ))}
    </>
  );
}

export default AnecdoteList;
