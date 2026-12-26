import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { UserContextProvider } from "./context/userContext";
import { NotificationContextProvider } from "./context/notificationContext";
import { BlogContextProvider } from "./context/blogContext";

import App from "./App";

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById("root")).render(
    <QueryClientProvider client={queryClient}>
        <BrowserRouter>
            <UserContextProvider>
                <NotificationContextProvider>
                    <BlogContextProvider>
                        <App />
                    </BlogContextProvider>
                </NotificationContextProvider>
            </UserContextProvider>
        </BrowserRouter>
    </QueryClientProvider>,
);
