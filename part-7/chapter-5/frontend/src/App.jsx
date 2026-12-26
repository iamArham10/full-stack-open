/* eslint-disable indent */
import { useState, useEffect } from "react";
import { Link, useMatch, Route, Routes, useNavigate } from "react-router-dom";

import Blog from "./features/blogs/Blog";
import BlogForm from "./features/blogs/BlogForm";
import Blogs from "./features/blogs/Blogs";
import LoginForm from "./features/auth/LoginForm";
import SignupForm from "./features/auth/SignupForm";
import Notification from "./components/Notification";
import {
    AppBar,
    Avatar,
    Button,
    Container,
    Toolbar,
    IconButton,
    Menu,
    MenuItem,
} from "@mui/material";
import ErrorBoundry from "./components/ErrorBoundry";
import NotFound from "./components/NotFound";
import { deepOrange } from "@mui/material/colors";
import { useBlogs } from "./context/blogContext";
import { useNotification } from "./context/notificationContext";
import { useUser } from "./context/userContext";

const App = () => {
    const { blogs, isLoading, actions: blogActions } = useBlogs();
    const { user, logout } = useUser();
    const {
        notificationActions: { showMessage },
    } = useNotification();
    const navigate = useNavigate();

    const [profileMenu, setProfileMenu] = useState(null);

    const blogMatch = useMatch("/blogs/:id");
    const selectedBlog = blogMatch
        ? blogs.find((blog) => blog.id === blogMatch.params.id)
        : null;

    useEffect(() => {
        async function fetchBlogs() {
            try {
                await blogActions.initializeBlogs();
            } catch {
                showMessage("Can't fetch blogs right now", true);
            }
        }

        fetchBlogs();
    }, []);

    return (
        <Container>
            <AppBar position="static">
                <Toolbar>
                    <h3 style={{ marginRight: "auto" }}>Blog App</h3>

                    <Button color="inherit" component={Link} to="/">
                        Home
                    </Button>

                    {user ? (
                        <>
                            <Button
                                color="inherit"
                                component={Link}
                                to="/create-blog"
                            >
                                Create a new blog
                            </Button>
                            <IconButton
                                onClick={(event) =>
                                    setProfileMenu(event.currentTarget)
                                }
                            >
                                <Avatar sx={{ bgcolor: deepOrange[500] }}>
                                    {user.username?.[0]?.toUpperCase()}
                                </Avatar>
                            </IconButton>
                            <Menu
                                anchorEl={profileMenu}
                                open={Boolean(profileMenu)}
                                onClose={() => setProfileMenu(null)}
                            >
                                <MenuItem
                                    onClick={() => {
                                        logout();
                                        navigate("/");
                                        setProfileMenu(null);
                                    }}
                                >
                                    Logout
                                </MenuItem>
                            </Menu>
                        </>
                    ) : (
                        <>
                            <Button
                                color="inherit"
                                component={Link}
                                to="/login"
                            >
                                Login
                            </Button>
                            <Button
                                color="inherit"
                                component={Link}
                                to="/register"
                            >
                                Register
                            </Button>
                        </>
                    )}
                </Toolbar>
            </AppBar>

            <br />
            <ErrorBoundry>
                <Notification />

                <Routes>
                    <Route path="/" element={<Blogs blogs={blogs} />} />
                    <Route path="/create-blog" element={<BlogForm />} />
                    <Route path="/login" element={<LoginForm />} />
                    <Route path="/register" element={<SignupForm />} />
                    <Route
                        path="/blogs/:id"
                        element={
                            isLoading ? (
                                "loading Blog"
                            ) : selectedBlog ? (
                                <Blog blog={selectedBlog} />
                            ) : (
                                <p>Blog not found</p>
                            )
                        }
                    />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </ErrorBoundry>
        </Container>
    );
};

export default App;
