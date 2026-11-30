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
    showSuccess(`you voted '${anecdote.content}'`);
  }
  async function handleDelete(anecdote) {
    await deleteAnecdote(anecdote.id);
    showSuccess(`You deleted "${anecdote.content}"`);
  }

  return (
    <div className="anecdotesList">
      {anecdotes.map((anecdote) => (
        <div key={anecdote.id}>
          <div>{anecdote.content}</div>
          <div>
            has {anecdote.votes}
            <button onClick={() => handleClick(anecdote)}>vote</button>
            {anecdote.votes === 0 && (
              <button onClick={() => handleDelete(anecdote)}>delete</button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default AnecdoteList;
