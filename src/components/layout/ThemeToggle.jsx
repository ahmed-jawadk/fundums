import { useEffect, useState } from "react";

function ThemeToggle() {
    const [theme, setTheme] = useState(
        () => document.documentElement.dataset.theme || "light"
    );

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
        localStorage.setItem("theme", theme);
    }, [theme]);

    const isDark = theme === "dark";

    return (
        <button
            type="button"
            className="theme-toggle"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
        >
            {isDark ? "☀ Light" : "☾ Dark"}
        </button>
    );
}
export default ThemeToggle;
