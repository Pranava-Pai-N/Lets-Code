export const LANGUAGE_KEYS = [
    "python",
    "javascript",
    "typescript",
    "java",
    "cpp",
    "c",
    "go",
    "rust",
    "kotlin",
    "csharp",
];

export const USER_CODE_TOKEN = "{{USER_CODE}}";


export const buildSource = (question, languageKey, userCode) => {
    const drivers = question.driverCode;
    const hasDrivers = drivers && drivers.size > 0;

    if (!hasDrivers) return userCode;

    if (!languageKey || !LANGUAGE_KEYS.includes(languageKey)) {
        const err = new Error("Unsupported language for this problem.");
        err.status = 400;
        throw err;
    }

    const driver = drivers.get(languageKey);
    if (!driver) {
        const err = new Error(`This problem is not available in ${languageKey}.`);
        err.status = 400;
        throw err;
    }

    const code = languageKey === "cpp" ? `${userCode}\n;` : userCode;

    return driver.replace(USER_CODE_TOKEN, () => code);
};
