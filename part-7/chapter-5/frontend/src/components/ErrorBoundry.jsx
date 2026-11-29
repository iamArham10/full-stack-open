import React from "react";

class ErrorBoundry extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, info) {
        console.error("ErrorBoundry caught an error", error, info);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div>
                    <h2>Something went wront</h2>
                    <p>{this.state.error.message}</p>
                    <button
                        onClick={() =>
                            this.setState({ hasError: false, error: null })
                        }
                    >
                        Try again
                    </button>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundry;
