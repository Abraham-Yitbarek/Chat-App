
import { create } from "zustand";

const THEME_STORAGE_KEY = "chat-theme";
const ACCENT_STORAGE_KEY = "chat-accent";
const BACKGROUND_STORAGE_KEY = "chat-background";

export const ACCENT_COLORS = {
    blue: "#647fa3",
    purple: "#8975a6",
    emerald: "#668f7c",
    rose: "#b77d89",
    orange: "#b58a68",
    teal: "#648f91",
};

export const BACKGROUND_STYLES = {
    blue: {
        label: "Dusty Blue / Warm Brown",
        light: {
            base100: "#d5dfeb",
            base200: "#c4d1e0",
            base300: "#a6b8cd",
            content: "#34465a",
        },
        dark: {
            base100: "#423a35",
            base200: "#332e2b",
            base300: "#5b5048",
            content: "#e8e0d7",
        },
    },

    pink: {
        label: "Dusty Pink / Sage",
        light: {
            base100: "#ead8dc",
            base200: "#dfc6cc",
            base300: "#c9aab3",
            content: "#554047",
        },
        dark: {
            base100: "#35483e",
            base200: "#293a32",
            base300: "#4c6254",
            content: "#e1e9df",
        },
    },

    green: {
        label: "Sage / Muted Plum",
        light: {
            base100: "#d7e2d7",
            base200: "#c5d4c6",
            base300: "#a7bda9",
            content: "#394b3d",
        },
        dark: {
            base100: "#493746",
            base200: "#392b37",
            base300: "#604a5c",
            content: "#eee2eb",
        },
    },

    orange: {
        label: "Sand / Midnight Blue",
        light: {
            base100: "#e8d9c5",
            base200: "#dcc9b0",
            base300: "#c6ad8d",
            content: "#514333",
        },
        dark: {
            base100: "#29394e",
            base200: "#202e40",
            base300: "#40536a",
            content: "#e0e7ef",
        },
    },

    purple: {
        label: "Lavender / Muted Gold",
        light: {
            base100: "#ded6e9",
            base200: "#d0c5df",
            base300: "#b5a6ca",
            content: "#493e59",
        },
        dark: {
            base100: "#514a39",
            base200: "#3e392e",
            base300: "#6a6049",
            content: "#eee7d5",
        },
    },

    classic: {
        label: "Soft White / Charcoal",
        light: {
            base100: "#f4f3f0",
            base200: "#e9e8e4",
            base300: "#d4d2cc",
            content: "#343638",
        },
        dark: {
            base100: "#24272b",
            base200: "#191c20",
            base300: "#3b4046",
            content: "#e6e8eb",
        },
    },

    slate: {
        label: "Stone / Graphite",
        light: {
            base100: "#d9dce0",
            base200: "#c9cdd2",
            base300: "#aeb4bb",
            content: "#343b43",
        },
        dark: {
            base100: "#30353b",
            base200: "#24292f",
            base300: "#484f57",
            content: "#e1e5e9",
        },
    },
};

const getStoredValue = (key, allowedValues, fallback) => {
    if (typeof window === "undefined") return fallback;

    try {
        const value = localStorage.getItem(key);
        return allowedValues.includes(value) ? value : fallback;
    } catch (error) {
        console.error(`Unable to read ${key}:`, error);
        return fallback;
    }
};

const getInitialSettings = () => ({
    theme: getStoredValue(
        THEME_STORAGE_KEY,
        ["light", "dark"],
        "light"
    ),
    accentColor: getStoredValue(
        ACCENT_STORAGE_KEY,
        Object.keys(ACCENT_COLORS),
        "blue"
    ),
    backgroundStyle: getStoredValue(
        BACKGROUND_STORAGE_KEY,
        Object.keys(BACKGROUND_STYLES),
        "classic"
    ),
});

const saveSetting = (key, value) => {
    if (typeof window === "undefined") return;

    try {
        localStorage.setItem(key, value);
    } catch (error) {
        console.error(`Unable to save ${key}:`, error);
    }
};

const applySettings = (settings) => {
    if (typeof document === "undefined") return;

    const root = document.documentElement;

    const selectedBackground =
        BACKGROUND_STYLES[settings.backgroundStyle] ||
        BACKGROUND_STYLES.classic;

    const colors = selectedBackground[settings.theme];

    const accent =
        ACCENT_COLORS[settings.accentColor] ||
        ACCENT_COLORS.blue;

    root.setAttribute(
        "data-theme",
        settings.theme === "dark"
            ? "chatty-dark"
            : "chatty-light"
    );

    root.style.colorScheme = settings.theme;

    root.style.setProperty("--color-primary", accent);
    root.style.setProperty("--color-primary-content", "#ffffff");

    root.style.setProperty("--color-base-100", colors.base100);
    root.style.setProperty("--color-base-200", colors.base200);
    root.style.setProperty("--color-base-300", colors.base300);
    root.style.setProperty("--color-base-content", colors.content);

    root.style.backgroundColor = colors.base200;
    root.style.color = colors.content;

    document.body.style.backgroundColor = colors.base200;
    document.body.style.color = colors.content;

    const appRoot = document.getElementById("root");

    if (appRoot) {
        appRoot.style.backgroundColor = colors.base200;
        appRoot.style.color = colors.content;
    }
};

const initialSettings = getInitialSettings();

export const useThemeStore = create((set, get) => ({
    ...initialSettings,

    setTheme: (theme) => {
        if (theme !== "light" && theme !== "dark") return;

        const updatedSettings = {
            ...get(),
            theme,
        };

        saveSetting(THEME_STORAGE_KEY, theme);
        applySettings(updatedSettings);
        set({ theme });
    },

    setAccentColor: (accentColor) => {
        if (!ACCENT_COLORS[accentColor]) return;

        const updatedSettings = {
            ...get(),
            accentColor,
        };

        saveSetting(ACCENT_STORAGE_KEY, accentColor);
        applySettings(updatedSettings);
        set({ accentColor });
    },

    setBackgroundStyle: (backgroundStyle) => {
        if (!BACKGROUND_STYLES[backgroundStyle]) return;

        const updatedSettings = {
            ...get(),
            backgroundStyle,
        };

        saveSetting(BACKGROUND_STORAGE_KEY, backgroundStyle);
        applySettings(updatedSettings);
        set({ backgroundStyle });
    },
}));

applySettings(initialSettings);