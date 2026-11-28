import { useEffect, useState } from "react";
import anecdoteService from "../services/anecdotes";

export default function useAnecdotes() {
    const [anecdotes, setAnecdotes] = useState([]);

    useEffect(() => {
        anecdoteService.getAll().then(setAnecdotes);
    }, []);

    const addAnecdote = async (anecdote) => {
        const newAnecdote = await anecdoteService.createNew(anecdote);
        setAnecdotes((prev) => prev.concat(newAnecdote));
    };

    const deleteAnecdote = async (id) => {
        await anecdoteService.deleteAnecdote(id);
        setAnecdotes((prev) => prev.filter((a) => a.id !== id));
    };

    return { anecdotes, actions: { addAnecdote, deleteAnecdote } };
}
