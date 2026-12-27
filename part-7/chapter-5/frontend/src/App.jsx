import { useState, useEffect } from "react";
import { Link, useMatch, Route, Routes, useNavigate } from "react-router-dom";

import Blog from "./features/blogs/Blog";
import BlogForm from "./features/blogs/BlogForm";
import Blogs from "./features/blogs/Blogs";
import LoginForm from "./features/auth/LoginForm";
import SignupForm from "./features/auth/SignupForm";
import Notification from "./components/Notification";
import Users from "./features/users/Users";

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
import { useBlogs, useBlogsActions } from "./features/blogs/blogStore";
import { useUser, useUserActions } from "./features/auth/authStore";
import UserDetail from "./features/users/UserDetail";

const App = () => {
    const user = useUser();
    const { logout, restoreUser } = useUserActions();
    const [profileMenu, setProfileMenu] = useState(null);
    const navigate = useNavigate();
    const blogs = useBlogs();
    const { initialize } = useBlogsActions();

    const blogMatch = useMatch("/blogs/:id");
    const selectedBlog = blogMatch
        ? blogs.find((blog) => blog.id === blogMatch.params.id)
        : null;

    useEffect(() => {
        initialize();
    }, [initialize]);

    useEffect(() => {
        restoreUser();
    }, [restoreUser]);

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
                                to="/users"
                            >
                                Users
                            </Button>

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
                                        setProfileMenu(null);
                                        navigate("/");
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
                    <Route path="/users" element={<Users />} />
                    <Route path="/users/:id" element={<UserDetail />} />

                    <Route path="/create-blog" element={<BlogForm />} />
                    <Route path="/login" element={<LoginForm />} />
                    <Route path="/register" element={<SignupForm />} />
                    <Route
                        path="/blogs/:id"
                        element={
                            selectedBlog ? (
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
