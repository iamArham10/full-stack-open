/* eslint-disable indent */
import { useState, useEffect } from "react";
import { Link, useMatch, Route, Routes, useNavigate } from "react-router-dom";

import Blog from "./features/blogs/Blog";
import BlogForm from "./features/blogs/BlogForm";
import Blogs from "./features/blogs/Blogs";
import LoginForm from "./features/auth/LoginForm";
import SignupForm from "./features/auth/SignupForm";
import Notification from "./components/Notification";
import blogService from "./features/blogs/blogs";
import {
    AppBar,
    Tooltip,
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

const USER_STORAGE_KEY = "blogUserLogin";
const MESSAGE_TIMEOUT_MS = 3000;

const App = () => {
    const [blogs, setBlogs] = useState([]);
    const [user, setUser] = useState(null);
    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("");
    const [profileMenu, setProfileMenu] = useState(null);
    const navigate = useNavigate();

    const blogMatch = useMatch("/blogs/:id");
    const selectedBlog = blogMatch
        ? blogs.find((blog) => blog.id === blogMatch.params.id)
        : null;

    useEffect(() => {
        blogService.getAll().then(setBlogs);
    }, []);

    useEffect(() => {
        const savedUser = window.localStorage.getItem(USER_STORAGE_KEY);
        if (!savedUser) return;

        const parsedUser = JSON.parse(savedUser);
        setUser(parsedUser);
        blogService.setToken(parsedUser.token);
    }, []);

    const showMessage = (text, type) => {
        setMessage(text);
        setMessageType(type);
        setTimeout(() => {
            setMessage("");
            setMessageType("");
        }, MESSAGE_TIMEOUT_MS);
    };

    const replaceBlog = (updatedBlog) => {
        setBlogs((current) =>
            current.map((blog) =>
                blog.id === updatedBlog.id
                    ? {
                          ...updatedBlog,
                          user: updatedBlog.user?.username
                              ? updatedBlog.user
                              : blog.user,
                      }
                    : blog,
            ),
        );
    };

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
            const createdBlog = await blogService.createBlog({
                title,
                author,
                url,
            });
            setBlogs((current) => current.concat(createdBlog));
            navigate("/");
        } catch {
            showMessage("Can't create a blog now", "error");
        }
    };

    const handleBlogLike = async (blog) => {
        if (!user) {
            showMessage("Login to like the blog", "error");
            return;
        }

        try {
            const updatedBlog = await blogService.updateBlog({
                id: blog.id,
                title: blog.title,
                author: blog.author,
                url: blog.url,
                likes: blog.likes + 1,
            });
            replaceBlog(updatedBlog);
        } catch {
            showMessage("Can't like this blog", "error");
        }
    };

    const handleBlogDelete = async (blog) => {
        try {
            await blogService.deleteBlog(blog.id);
            setBlogs((current) => current.filter((b) => b.id !== blog.id));
            navigate("/");
        } catch {
            showMessage("Can't delete this blog", "error");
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
                <Notification message={message} type={messageType} />

                <Routes>
                    <Route path="/" element={<Blogs blogs={blogs} />} />
                    <Route
                        path="/create-blog"
                        element={<BlogForm onAdd={handleBlogAdd} />}
                    />
                    <Route
                        path="/login"
                        element={
                            <LoginForm
                                onLogin={handleLogin}
                                showMessage={showMessage}
                            />
                        }
                    />
                    <Route
                        path="/register"
                        element={<SignupForm showMessage={showMessage} />}
                    />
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
