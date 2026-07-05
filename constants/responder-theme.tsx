import React, { createContext, useContext, useMemo, useState } from "react";

type ResponderThemeContextValue = {
  isDark: boolean;
  setIsDark: (value: boolean) => void;
  colors: {
    background: string;
    header: string;
    subHeader: string;
    card: string;
    cardAlt: string;
    text: string;
    muted: string;
    divider: string;
    roundButton: string;
    icon: string;
  };
};

const lightColors = {
  background: "#E6D2B2",
  header: "#B9ADAD",
  subHeader: "#B9ADAD",
  card: "#FFFFFF",
  cardAlt: "#F7F5F4",
  text: "#2F2927",
  muted: "#6F6661",
  divider: "#E3DBD7",
  roundButton: "#D8C8AD",
  icon: "#8B7A72",
};

const darkColors = {
  background: "#1F1A18",
  header: "#332B28",
  subHeader: "#332B28",
  card: "#2A2421",
  cardAlt: "#3A312E",
  text: "#F7F2EA",
  muted: "#D0C3BA",
  divider: "#3A312E",
  roundButton: "#4A403B",
  icon: "#F7F2EA",
};

const ResponderThemeContext = createContext<ResponderThemeContextValue | null>(
  null,
);

export function ResponderThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isDark, setIsDark] = useState(false);

  const value = useMemo(
    () => ({
      isDark,
      setIsDark,
      colors: isDark ? darkColors : lightColors,
    }),
    [isDark],
  );

  return (
    <ResponderThemeContext.Provider value={value}>
      {children}
    </ResponderThemeContext.Provider>
  );
}

export function useResponderTheme() {
  const context = useContext(ResponderThemeContext);

  if (!context) {
    throw new Error("useResponderTheme must be used inside ResponderThemeProvider");
  }

  return context;
}
