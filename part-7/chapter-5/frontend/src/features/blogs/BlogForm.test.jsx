import { render, screen } from "@testing-library/react";
import BlogForm from "./BlogForm";
import userEvent from "@testing-library/user-event";
import NotificationContext from "../../context/notificationContext";

const NotificationProvider = ({ children }) => {
    const showMessage = vi.fn();
    return (
        <NotificationContext.Provider
            value={{ notificationActions: { showMessage } }}
        >
            {children}
        </NotificationContext.Provider>
    );
};

test("New blog form calls event handler with right details", async () => {
    const newBlog = {
        title: "johns blog",
        author: "john",
        url: "www.john.com",
    };

    const user = userEvent.setup();
    const onAddMock = vi.fn();
    render(<BlogForm onAdd={onAddMock} />, { wrapper: NotificationProvider });

    const titleInput = screen.getByLabelText("title");
    const authorInput = screen.getByLabelText("author");
    const urlInput = screen.getByLabelText("url");
    const submitButton = screen.getByText("add");

    await user.type(titleInput, newBlog.title);
    await user.type(authorInput, newBlog.author);
    await user.type(urlInput, newBlog.url);
    await user.click(submitButton);

    expect(onAddMock.mock.calls).toHaveLength(1);
    expect(onAddMock.mock.calls[0][0]).toEqual({
        title: "johns blog",
        author: "john",
        url: "www.john.com",
    });
});
