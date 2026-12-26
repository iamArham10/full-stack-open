import { Box, Button, Paper, Stack } from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBlogsActions } from "../../stores/blogStore";
import { useNotificationActions } from "../../stores/notificationStore";
import { useUser } from "../../stores/userStore";

const Blog = ({ blog }) => {
    const [visible, setVisible] = useState(false);
    const { deleteBlog, updateBlog } = useBlogsActions();
    const { showMessage } = useNotificationActions();
    const user = useUser();
    const navigate = useNavigate();

    const canDelete = blog.user && user && blog.user.username === user.username;

    const handleDelete = async () => {
        if (window.confirm(`Remove blog ${blog.title} by ${blog.author}`)) {
            try {
                await deleteBlog(blog.id);
                navigate("/");
            } catch {
                showMessage("Can't delete this blog", true);
            }
        }
    };

    const handleLike = async () => {
        if (!user) {
            showMessage("Please login to like the blog");
            return;
        }

        try {
            await updateBlog(blog.id, { likes: blog.likes + 1 });
        } catch {
            showMessage("Can't update blog right now");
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
                sx={{
                    alignItems: "center",
                    gap: 1,
                }}
            >
                <Box component="span" sx={{ lineHeight: 1 }}>
                    {blog.title}
                </Box>
                <Box component="span" sx={{ lineHeight: 1 }}>
                    {blog.author}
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
                    <Box>{blog.url}</Box>
                    <Stack
                        direction="row"
                        sx={{ alignItems: "center", gap: 1.5 }}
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
                    <Box>{blog.user?.name}</Box>
                </Stack>
            )}
        </Paper>
    );
};

export default Blog;
