import { Box, Button, Paper, Stack } from "@mui/material";
import React, { useState } from "react";
import { useBlogs } from "../../context/blogContext";
import { useNotification } from "../../context/notificationContext";
import { useNavigate } from "react-router-dom";
import { useUser } from "../../context/userContext";

const Blog = ({ blog }) => {
    const navigate = useNavigate();
    const { user } = useUser();
    const { notificationActions } = useNotification();

    const [visible, setVisible] = useState(false);
    const { actions: blogActions } = useBlogs();

    const canDelete = blog.user && user && blog.user.username === user.username;

    const handleDelete = async () => {
        if (window.confirm(`Remove blog ${blog.title} by ${blog.author}`)) {
            try {
                await blogActions.deleteBlog(blog.id);
                navigate("/");
            } catch {
                notificationActions.showMessage(
                    "Can't delete the blog right now",
                    true,
                );
            }
        }
    };

    const handleLike = async () => {
        try {
            await blogActions.updateBlog(blog.id, {
                likes: blog.likes + 1,
            });
        } catch {
            notificationActions.showMessage(
                "Can't like the blog right now",
                true,
            );
        }
    };

    return (
        <Paper
            className="blog"
            square
            variant="outlined"
            sx={{ p: 2, borderRadius: 0 }}
        >
            <Stack
                className="blogSummary"
                direction="row"
                sx={{ gap: 2, alignItems: "center" }}
            >
                <Box component="span" sx={{ lineHeight: 1 }}>
                    &quot;{blog.title}&quot;
                </Box>

                <Box
                    component="span"
                    sx={{ lineHeight: 1, textTransform: "capitalize" }}
                >
                    By {blog.author}
                </Box>
                <Button
                    className="view-button"
                    size="small"
                    variant="outlined"
                    sx={{
                        borderRadius: 0,
                        minWidth: 0,
                        px: 1,
                        py: 0.25,
                        fontSize: "0.75rem",
                        lineHeight: 1.2,
                        ml: 0.5,
                    }}
                    onClick={() => setVisible(!visible)}
                >
                    {visible ? "hide" : "view"}
                </Button>
            </Stack>

            {visible && (
                <Stack className="blogDetail" spacing={1.5} sx={{ mt: 2 }}>
                    <Box>
                        <em>URL:</em> {blog.url}
                    </Box>
                    <Stack
                        direction="row"
                        sx={{ alignItems: "center", gap: 2 }}
                    >
                        <Box component="span" sx={{ lineHeight: 1 }}>
                            likes: {blog.likes}
                        </Box>
                        {user && (
                            <Button
                                className="like-button"
                                size="small"
                                variant="contained"
                                sx={{
                                    borderRadius: 0,
                                    minWidth: 0,
                                    px: 1,
                                    py: 0.25,
                                    fontSize: "0.75rem",
                                    lineHeight: 1.2,
                                }}
                                onClick={handleLike}
                            >
                                like
                            </Button>
                        )}
                        {canDelete && (
                            <Button
                                size="small"
                                color="error"
                                variant="outlined"
                                sx={{
                                    borderRadius: 0,
                                    minWidth: 0,
                                    px: 1,
                                    py: 0.25,
                                    fontSize: "0.75rem",
                                    lineHeight: 1.2,
                                }}
                                onClick={handleDelete}
                            >
                                remove
                            </Button>
                        )}
                    </Stack>
                </Stack>
            )}
        </Paper>
    );
};

export default React.memo(Blog);
