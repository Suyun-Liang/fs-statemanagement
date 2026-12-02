const baseUrl = "http://localhost:3001/anecdotes";

async function getAll() {
  const res = await fetch(baseUrl);
  if (!res.ok) {
    throw new Error("Failed to fetch anecdotes");
  }
  return await res.json();
}

async function add(anecdote) {
  const option = {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(anecdote),
  };

  const res = await fetch(baseUrl, option);
  const data = await res.json();

  if (!res.ok) {
    if (res.status === 400) {
      throw new Error(data.error);
    } else {
      throw new Error("Failed to fetch anecdotes");
    }
  }
  return data;
}

async function vote(anecdote) {
  const option = {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(anecdote),
  };

  const res = await fetch(`${baseUrl}/${anecdote.id}`, option);
  if (!res.ok) {
    throw new Error("Failed to fetch anecdotes");
  }
  return await res.json();
}

export default { getAll, add, vote };
