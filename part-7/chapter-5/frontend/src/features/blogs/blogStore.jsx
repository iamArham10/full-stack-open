import { create } from "zustand";
import blogService from "./blogs.js";

const useBlogStore = create((set, get) => ({
    blogs: [],
    actions: {
        initialize: async () => {
            const blogs = await blogService.getAll();
            set(() => ({ blogs }));
        },
        createBlog: async ({ title, author, url }) => {
            const newBlog = await blogService.createBlog({
                title,
                author,
                url,
            });
            set(() => ({ blogs: get().blogs.concat(newBlog) }));
        },
        addComment: async (blogId, comment) => {
            const updatedBlog = await blogService.addComment(blogId, comment);
            set(() => ({
                blogs: get().blogs.map((b) =>
                    b.id === blogId
                        ? { ...b, comments: updatedBlog.comments }
                        : b,
                ),
            }));
        },
        updateBlog: async (blogId, blogUpdates) => {
            const updatedBlog = await blogService.updateBlog({
                blogId,
                ...blogUpdates,
            });

            set(() => ({
                blogs: get().blogs.map((b) =>
                    b.id === blogId ? updatedBlog : b,
                ),
            }));
        },
        deleteBlog: async (blogId) => {
            await blogService.deleteBlog(blogId);
            set(() => ({ blogs: get().blogs.filter((b) => b.id !== blogId) }));
        },
    },
}));

export const useBlogs = () => useBlogStore((state) => state.blogs);
export const useBlogsActions = () => useBlogStore((state) => state.actions);
