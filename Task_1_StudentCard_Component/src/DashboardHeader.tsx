import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";
import { StudentContext } from "./StudentContext";

export default function DashboardHeader() {

    const { theme, toggleTheme } = useContext(ThemeContext);

    const { favorites } = useContext(StudentContext);

    return (
        <header>

            <h1>Student Dashboard</h1>

            <p>Manage your academic information</p>

            <nav>
                <a href="#home">Home</a>
                <a href="#students">Students</a>
                <a href="#courses">Courses</a>
                <a href="#about">About</a>
            </nav>

            <h3>Total Favorites: {favorites.length}</h3>

            <button
                className="theme-button"
                onClick={toggleTheme}
            >
                {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
            </button>

        </header>
    );
}