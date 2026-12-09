import React, { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { LANGUAGE_BOILERPLATES } from "../constants/boilerplates.js";


export const SUPPORTED_LANGUAGES = [
  { key: "python", label: "Python", monaco: "python", match: /^Python \(3/ },
  { key: "javascript", label: "JavaScript", monaco: "javascript", match: /^JavaScript/ },
  { key: "typescript", label: "TypeScript", monaco: "typescript", match: /^TypeScript/ },
  { key: "java", label: "Java", monaco: "java", match: /^Java \(/ },
  { key: "cpp", label: "C++", monaco: "cpp", match: /^C\+\+ \(GCC/ },
  { key: "c", label: "C", monaco: "c", match: /^C \(GCC/ },
  { key: "go", label: "Go", monaco: "go", match: /^Go \(/ },
  { key: "rust", label: "Rust", monaco: "rust", match: /^Rust/ },
  { key: "kotlin", label: "Kotlin", monaco: "kotlin", match: /^Kotlin/ },
  { key: "csharp", label: "C#", monaco: "csharp", match: /^C# \(Mono/ },
];

const pickSupportedLanguages = (judge0Languages) =>
  SUPPORTED_LANGUAGES.map((cfg) => {
    const found = judge0Languages
      .filter((l) => cfg.match.test(l.name))
      .sort((a, b) => b.id - a.id)[0];
    return found
      ? { id: found.id, key: cfg.key, name: cfg.label, judge0Name: found.name, monaco: cfg.monaco }
      : null;
  }).filter(Boolean);

const getFallbackBoilerplate = (judge0Name) => {
  const keys = Object.keys(LANGUAGE_BOILERPLATES);
  const match = keys
    .sort((a, b) => b.length - a.length)
    .find((key) => judge0Name.toLowerCase().includes(key.toLowerCase()));
  return match ? LANGUAGE_BOILERPLATES[match] : "// Start coding...";
};

const getStarter = (lang, starterCode) => starterCode?.[lang.key] ?? getFallbackBoilerplate(lang.judge0Name);

export function useLanguageManager(starterCode, initialCode) {
  const [languages, setLanguages] = useState([]);
  const [selectedLanguage, setSelectedLanguage] = useState(null);
  const [codeMap, setCodeMap] = useState({});
  const [code, setCode] = useState(initialCode ?? "// Write your solution here");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    const fetchAll = async () => {
      try {
        setIsLoading(true);
        const res = await axios.get(`${import.meta.env.VITE_JUDGE0_URL}/languages`);
        if (!active) return;
        const data = pickSupportedLanguages(res.data ?? []);
        setLanguages(data);
        if (data.length > 0 && !selectedLanguage) {
          const first = data[0];
          const bp = getStarter(first, starterCode);
          setSelectedLanguage(first);
          setCode(bp);
          setCodeMap({ [first.id]: bp });
        }
      } catch (err) {
        console.error("Language fetch failed:", err);
        if (active) setError("Failed to load languages");
      } finally {
        if (active) setIsLoading(false);
      }
    };
    fetchAll();
    return () => {
      active = false;
    };
  }, []);

  const selectLanguage = useCallback(
    (lang) => {
      const id = lang.id;
      const newCode = codeMap[id] ?? getStarter(lang, starterCode);
      setSelectedLanguage(lang);
      setCode(newCode);
      setCodeMap((prev) => ({ ...prev, [id]: newCode }));
    },
    [codeMap, starterCode],
  );

  const setCodeForSelected = useCallback(
    (value) => {
      setCode(value);
      if (selectedLanguage) {
        setCodeMap((prev) => ({ ...prev, [selectedLanguage.id]: value }));
      }
    },
    [selectedLanguage],
  );

  const updateCodeMap = useCallback((id, value) => {
    setCodeMap((prev) => ({ ...prev, [id]: value }));
  }, []);

  return {
    languages,
    selectedLanguage,
    selectedLanguageId: selectedLanguage?.id ?? null,
    selectedLanguageKey: selectedLanguage?.key ?? null,
    codeMap,
    isLoading,
    error,
    selectLanguage,
    getMonacoLanguage: () => selectedLanguage?.monaco ?? "plaintext",
    code,
    setCode,
    setCodeForSelected,
    updateCodeMap,
  };
}
