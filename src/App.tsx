import './App.css';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import SecurityContextProvider from "./context/SecurityContextProvider.tsx";
import ClickFast from "./components/ClickFast.tsx";
import { ClickFastProvider } from "./context/ClickFastContext.tsx";  // Import your provider

const queryClient = new QueryClient();

function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <SecurityContextProvider>
                <ClickFastProvider>
                    <ClickFast />
                </ClickFastProvider>
            </SecurityContextProvider>
        </QueryClientProvider>
    );
}

export default App;
