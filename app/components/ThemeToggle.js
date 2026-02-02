"use client";

import { useEffect, useState } from "react";

const icons = {
    day: (
        <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" fill="none" />
            <path
                d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
            />
        </svg>
    ),
    night: (
        <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
            <path
                d="M20 14.5A8.5 8.5 0 0 1 9.5 4a7 7 0 1 0 10.5 10.5Z"
                stroke="currentColor"
                strokeWidth="1.6"
                fill="none"
            />
        </svg>
    ),
};

export function ThemeToggle() {
    const [theme, setTheme] = useState("day");

    useEffect(() => {
        let initial = "day";
        try {
            const stored = window.localStorage.getItem("theme");
            if (stored === "day" || stored === "night") {
                initial = stored;
            } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
                initial = "night";
            }
        } catch {
            // ignore storage errors
        }
        setTheme(initial);
        document.documentElement.setAttribute("data-theme", initial === "night" ? "night" : "day");
    }, []);

    const toggle = () => {
        const next = theme === "night" ? "day" : "night";
        setTheme(next);
        document.documentElement.setAttribute("data-theme", next === "night" ? "night" : "day");
        try {
            window.localStorage.setItem("theme", next);
        } catch {
            // ignore
        }
    };

    const isNight = theme === "night";

    return (
        <button
            type="button"
            className="theme-toggle"
            onClick={toggle}
            aria-label={isNight ? "Activer le mode jour" : "Activer le mode nuit"}
        >
            {isNight ? icons.night : icons.day}
        </button>
    );
}
