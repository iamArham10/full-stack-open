import { Button, TextField } from "@mui/material";
import { useState } from "react";
import { useNotification } from "../../context/notificationContext";
import { useBlogs } from "../../context/blogContext";
import { useNavigate } from "react-router-dom";

const formStyle = {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "0.5rem",
};

export default function BlogForm() {
    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [url, setUrl] = useState("");
    const navigate = useNavigate();
    const {
        notificationActions: { showMessage },
    } = useNotification();

    const { actions: blogActions } = useBlogs();

    const handleAddBlog = async (event) => {
        event.preventDefault();
        if (!title.trim() || !author.trim() || !url.trim()) {
            console.log("empty fields");
            showMessage("Please fill all the fields first", true);
            return;
        }

        try {
            await blogActions.addBlog({ title, author, url });
            navigate("/");
        } catch {
            showMessage("Can't create blog right now", true);
        }
    };

    return (
        <div>
            <form onSubmit={handleAddBlog} style={formStyle}>
                <TextField
                    label="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <TextField
                    label="author"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                />
                <TextField
                    label="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                />
                <Button type="submit">add</Button>
            </form>
        </div>
    );
}
