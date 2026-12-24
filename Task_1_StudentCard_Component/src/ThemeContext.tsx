import { createContext, useState } from "react";
import type { ReactNode } from "react";

interface themeType {
    theme: string,
    toggleTheme: () => void
}

export const ThemeContext = createContext<themeType>({
    theme: "light",
    toggleTheme: () => {}
});

export default function ThemeProvider({
    children
}: { children: ReactNode }) {

    let [theme, setTheme] = useState<string>("light");

    function toggleTheme() {

        if (theme === "light") {
            setTheme("dark");
        }
        else {
            setTheme("light");
        }
    }

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>

            <div className={theme}>
                {children}
            </div>

        </ThemeContext.Provider>
    );
}