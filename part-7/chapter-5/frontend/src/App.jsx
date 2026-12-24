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
import { useNotificationActions } from "./stores/notificationStore";
import { useBlogs, useBlogsActions } from "./stores/blogStore";
import blogService from "../src/features/blogs/blogs.js";

const USER_STORAGE_KEY = "blogUserLogin";

const App = () => {
    const [user, setUser] = useState(null);
    const notificationActions = useNotificationActions();
    const [profileMenu, setProfileMenu] = useState(null);
    const navigate = useNavigate();
    const blogs = useBlogs();
    const { initialize, createBlog, updateBlog, deleteBlog } =
        useBlogsActions();

    const blogMatch = useMatch("/blogs/:id");
    const selectedBlog = blogMatch
        ? blogs.find((blog) => blog.id === blogMatch.params.id)
        : null;

    useEffect(() => {
        initialize();
    }, [initialize]);

    useEffect(() => {
        const savedUser = window.localStorage.getItem(USER_STORAGE_KEY);
        if (!savedUser) return;

        const parsedUser = JSON.parse(savedUser);
        setUser(parsedUser);
        blogService.setToken(parsedUser.token);
    }, []);

    const handleLogin = (loggedInUser) => {
        window.localStorage.setItem(
            USER_STORAGE_KEY,
            JSON.stringify(loggedInUser),
        );
        blogService.setToken(loggedInUser.token);
        setUser(loggedInUser);
        navigate("/");
    };

    const handleLogout = () => {
        window.localStorage.removeItem(USER_STORAGE_KEY);
        setUser(null);
        blogService.setToken(null);
        navigate("/");
    };

    const handleBlogAdd = async ({ title, author, url }) => {
        try {
            await createBlog({ title, author, url });
            navigate("/");
        } catch {
            notificationActions.showMessage("Can't create a blog now", true);
        }
    };

    const handleBlogLike = async (blog) => {
        if (!user) {
            notificationActions.showMessage("Login to like the blog", true);
            return;
        }

        try {
            await updateBlog(blog.id, { likes: blog.likes + 1 });
        } catch {
            notificationActions.showMessage("Can't like this blog", true);
        }
    };

    const handleBlogDelete = async (blog) => {
        try {
            await deleteBlog(blog.id);
            navigate("/");
        } catch {
            notificationActions.showMessage("Can't delete this blog", true);
        }
    };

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
                                <MenuItem onClick={handleLogout}>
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
                    <Route
                        path="/create-blog"
                        element={<BlogForm onAdd={handleBlogAdd} />}
                    />
                    <Route
                        path="/login"
                        element={<LoginForm onLogin={handleLogin} />}
                    />
                    <Route path="/register" element={<SignupForm />} />
                    <Route
                        path="/blogs/:id"
                        element={
                            selectedBlog ? (
                                <Blog
                                    blog={selectedBlog}
                                    user={user}
                                    onLike={handleBlogLike}
                                    onDelete={handleBlogDelete}
                                />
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
