import useAnecdotes from "../hooks/useAnecdotes";

const AnecdoteList = () => {
    const {
        anecdotes,
        actions: { deleteAnecdote },
    } = useAnecdotes();
    return (
        <div>
            <h2>Anecdotes</h2>
            <ul>
                {anecdotes.map((anecdote) => (
                    <li key={anecdote.id}>
                        {anecdote.content}
                        {"astr"}
                        <button
                            onClick={async () =>
                                await deleteAnecdote(anecdote.id)
                            }
                        >
                            delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default AnecdoteList;
