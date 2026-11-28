import { useAnecdotesControls, useNotificationControls } from "../store";

function AnecdoteForm() {
  const { add } = useAnecdotesControls();
  const { showSuccess } = useNotificationControls();

  function handleCreate(e) {
    e.preventDefault();
    const anecdote = e.target.anecdote.value;
    add(anecdote);
    showSuccess(`add a anecdotes "${anecdote}"`);
    e.target.reset();
  }
  return (
    <form onSubmit={handleCreate}>
      <h2>create new</h2>
      <div>
        <input name="anecdote" data-testid="new" />
      </div>
      <button>create</button>
    </form>
  );
}

export default AnecdoteForm;
