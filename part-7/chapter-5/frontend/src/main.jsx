import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { NotificationContextProvider } from "./context/notificationContext";
import { BlogContextProvider } from "./context/blogContext";

import App from "./App";

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById("root")).render(
    <QueryClientProvider client={queryClient}>
        <BrowserRouter>
            <NotificationContextProvider>
                <BlogContextProvider>
                    <App />
                </BlogContextProvider>
            </NotificationContextProvider>
        </BrowserRouter>
    </QueryClientProvider>,
);
