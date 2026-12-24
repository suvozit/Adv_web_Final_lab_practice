import "./App.css";
import Home from "./Home";
import ThemeProvider from "./ThemeContext";
import StudentProvider from "./StudentContext";

function App() {

    return (
        <ThemeProvider>

            <StudentProvider>

                <Home />

            </StudentProvider>

        </ThemeProvider>
    );
}

export default App;