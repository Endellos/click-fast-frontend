import './App.css';
import SecurityContextProvider from "./context/SecurityContextProvider.tsx";
import ClickFast from "./components/ClickFast.tsx";
function App() {
    return (
            <SecurityContextProvider>
                <ClickFast />
            </SecurityContextProvider>
    );
}
export default App;
