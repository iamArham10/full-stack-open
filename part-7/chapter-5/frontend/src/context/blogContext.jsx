import { createContext, useContext, useState } from "react";
import blogService from "../features/blogs/blogs.js";

export const BlogContext = createContext();

export const BlogContextProvider = (props) => {
    const [blogs, setBlogs] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    const initializeBlogs = async () => {
        try {
            const blogs = await blogService.getAll();
            setBlogs(blogs);
        } finally {
            setIsLoading(false);
        }
    };

    const addBlog = async (newBlog) => {
        const addedBlog = await blogService.createBlog(newBlog);
        setBlogs((blogs) => [...blogs, addedBlog]);
    };

    const deleteBlog = async (blogId) => {
        await blogService.deleteBlog(blogId);
        setBlogs((blogs) => blogs.filter((b) => b.id !== blogId));
    };

    const updateBlog = async (blogId, updates) => {
        const updatedBlog = await blogService.updateBlog({
            id: blogId,
            ...updates,
        });
        setBlogs((blogs) =>
            blogs.map((b) => (b.id !== blogId ? b : updatedBlog)),
        );
    };

    const value = {
        blogs,
        isLoading,
        actions: {
            initializeBlogs,
            addBlog,
            deleteBlog,
            updateBlog,
        },
    };

    return (
        <BlogContext.Provider value={value}>
            {props.children}
        </BlogContext.Provider>
    );
};

export function useBlogs() {
    const ctx = useContext(BlogContext);

    if (ctx === undefined) {
        throw new Error(
            "useBlogs must be inside the <BlogContextProvider> tag",
        );
    }

    return ctx;
}
