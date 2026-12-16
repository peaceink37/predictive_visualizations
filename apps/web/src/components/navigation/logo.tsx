import React, { useContext } from "react";

/**
 * Optional: create a context for theme colors
 */
export interface ThemeContextType {
  primaryColor?: string; // e.g., text color
  secondaryColor?: string; // e.g., circles
}

export const ThemeContext = React.createContext<ThemeContextType>({
  primaryColor: "white",
  secondaryColor: "white",
});

export interface KeyLogoProps {
  width?: number;
  height?: number;
  text?: string;
  textColor?: string;
  circleColor?: string;
}

export const KeyLogo: React.FC<KeyLogoProps> = ({
  width = 200,
  height = 200,
  text = "facetlens",
  textColor,
  circleColor,
}) => {
  // Pull colors from context if not explicitly provided
  const theme = useContext(ThemeContext);

  const fillText = textColor ?? theme.primaryColor ?? "white";
  const fillCircle = circleColor ?? theme.secondaryColor ?? "white";

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`${text} logo`}
    >
      {/* Text */}
      <text
        x="100"
        y="100"
        fontFamily="Intra, sans-serif"
        fontSize="28pt"
        fontWeight="bold"
        letterSpacing="0.08em"
        fill={fillText}
        dominantBaseline="middle"
        textAnchor="middle"
      >
        {text}
      </text>

      {/* Outer ring: 16 circles (90° removed) */}
      <g fill={fillCircle} transform="translate(100 100)">
        <defs>
          <circle id="outer" cx="0" cy="-80" r="5" />
        </defs>

        <use href="#outer" transform="rotate(0)" />
        <use href="#outer" transform="rotate(22.5)" />
        <use href="#outer" transform="rotate(45)" />
        <use href="#outer" transform="rotate(67.5)" />
        {/* 90° removed */}
        <use href="#outer" transform="rotate(112.5)" />
        <use href="#outer" transform="rotate(135)" />
        <use href="#outer" transform="rotate(157.5)" />
        <use href="#outer" transform="rotate(180)" />
        <use href="#outer" transform="rotate(202.5)" />
        <use href="#outer" transform="rotate(225)" />
        <use href="#outer" transform="rotate(247.5)" />
        <use href="#outer" transform="rotate(270)" />
        <use href="#outer" transform="rotate(292.5)" />
        <use href="#outer" transform="rotate(315)" />
        <use href="#outer" transform="rotate(337.5)" />
      </g>

      {/* Inner ring: 18 circles (80° and 100° removed) */}
      <g fill={fillCircle} transform="translate(100 100)">
        <defs>
          <circle id="inner" cx="0" cy="-60" r="4" />
        </defs>

        <use href="#inner" transform="rotate(0)" />
        <use href="#inner" transform="rotate(20)" />
        <use href="#inner" transform="rotate(40)" />
        <use href="#inner" transform="rotate(60)" />
        {/* 80° removed */}
        {/* 100° removed */}
        <use href="#inner" transform="rotate(120)" />
        <use href="#inner" transform="rotate(140)" />
        <use href="#inner" transform="rotate(160)" />
        <use href="#inner" transform="rotate(180)" />
        <use href="#inner" transform="rotate(200)" />
        <use href="#inner" transform="rotate(220)" />
        <use href="#inner" transform="rotate(240)" />
        <use href="#inner" transform="rotate(260)" />
        <use href="#inner" transform="rotate(280)" />
        <use href="#inner" transform="rotate(300)" />
        <use href="#inner" transform="rotate(320)" />
        <use href="#inner" transform="rotate(340)" />
      </g>
    </svg>
  );
};

/**
 * Optional ThemeContext wrapper
 */
export interface KeyLogoThemeProviderProps {
  children: React.ReactNode;
  primaryColor?: string;
  secondaryColor?: string;
}

export const KeyLogoThemeProvider: React.FC<KeyLogoThemeProviderProps> = ({
  children,
  primaryColor,
  secondaryColor,
}) => {
  return (
    <ThemeContext.Provider value={{ primaryColor, secondaryColor }}>
      {children}
    </ThemeContext.Provider>
  );
};
