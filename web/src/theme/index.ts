import { CSSObject, MantineTheme, MantineThemeOverride, Tuple } from "@mantine/core";

/**
 * Server branding. Change these two values to re-colour every ox_lib UI.
 *  - ACCENT:     primary / highlight colour
 *  - BACKGROUND: base colour of every panel
 */
export const ACCENT = "#3bd2a8";
export const BACKGROUND = "#121216";

// Shades generated around ACCENT (index 5 = ACCENT)
const brand: Tuple<string, 10> = [
  "#e7fbf5",
  "#c4f4e6",
  "#9cecd6",
  "#75e3c6",
  "#57dbb7",
  "#3bd2a8",
  "#30b893",
  "#26997b",
  "#1c7a62",
  "#125a48",
];

// Mantine's dark palette, rebuilt around BACKGROUND.
// 0-2 = text, 3-5 = borders / tracks / hover, 6 = raised surfaces, 7 = BACKGROUND
const dark: Tuple<string, 10> = [
  "#ececf1",
  "#c2c2cd",
  "#8e8e9e",
  "#62626f",
  "#3a3a45",
  "#2a2a33",
  "#1c1c22",
  BACKGROUND,
  "#0d0d10",
  "#08080a",
];

export const FONT = "Poppins, Roboto, sans-serif";

/** rgba() helper for the accent colour */
export const accentAlpha = (alpha: number) => `rgba(59, 210, 168, ${alpha})`;

/** Solid hover / selected background for menus (accent mixed into BACKGROUND, nearly opaque) */
export const HOVER_BG = "rgba(29, 70, 62, 0.97)";

/** Shared look of every floating panel (menus, notifications, text ui, dialogs…) */
export const panel = (theme: MantineTheme): CSSObject => ({
  backgroundColor: "rgba(18, 18, 22, 0.94)",
  border: `1px solid ${theme.colors.dark[5]}`,
  borderRadius: theme.radius.md,
  boxShadow: "0 8px 24px rgba(0, 0, 0, 0.45)",
  color: theme.colors.dark[0],
  fontFamily: FONT,
});

/** Small accent strip used as a visual anchor on the left of panels / headers */
export const accentBar = (width = 3): CSSObject => ({
  content: '""',
  position: "absolute",
  left: 0,
  top: 0,
  bottom: 0,
  width,
  backgroundColor: ACCENT,
  boxShadow: `0 0 12px ${accentAlpha(0.6)}`,
});

const inputStyles = (theme: MantineTheme) => ({
  input: {
    backgroundColor: theme.colors.dark[6],
    borderColor: theme.colors.dark[4],
    color: theme.colors.dark[0],
    transition: "border-color 120ms ease, box-shadow 120ms ease",
    "&:focus, &:focus-within": {
      borderColor: ACCENT,
      boxShadow: `0 0 0 2px ${accentAlpha(0.18)}`,
    },
    "&::placeholder": { color: theme.colors.dark[3] },
    "&:disabled, &[data-disabled]": {
      backgroundColor: theme.colors.dark[7],
      color: theme.colors.dark[3],
      opacity: 1,
    },
  },
  label: { color: theme.colors.dark[0], fontWeight: 500, fontSize: 13, marginBottom: 2 },
  description: { color: theme.colors.dark[2], fontSize: 11, marginBottom: 6 },
  icon: { color: ACCENT },
  required: { color: ACCENT },
});

const dropdownStyles = (theme: MantineTheme) => ({
  dropdown: {
    backgroundColor: theme.colors.dark[7],
    borderColor: theme.colors.dark[4],
  },
  item: {
    color: theme.colors.dark[0],
    "&[data-hovered]": { backgroundColor: theme.colors.dark[5] },
    "&[data-selected]": { backgroundColor: accentAlpha(0.18), color: ACCENT },
  },
});

export const theme: MantineThemeOverride = {
  colorScheme: "dark",
  fontFamily: FONT,
  headings: { fontFamily: FONT },
  colors: { brand, dark },
  primaryColor: "brand",
  primaryShade: 5,
  defaultRadius: "sm",
  radius: { xs: 2, sm: 4, md: 8, lg: 12, xl: 32 },
  shadows: { sm: "1px 1px 3px rgba(0, 0, 0, 0.5)" },
  components: {
    Button: {
      styles: (theme, params: { variant?: string }) => ({
        root: {
          border: "none",
          fontFamily: FONT,
          fontWeight: 600,
          letterSpacing: 0.5,
          transition: "background-color 120ms ease, color 120ms ease, box-shadow 120ms ease",
          ...(params.variant === "filled" && {
            color: BACKGROUND,
            "&:hover": { backgroundColor: brand[4], boxShadow: `0 0 14px ${accentAlpha(0.45)}` },
          }),
          ...(params.variant === "default" && {
            backgroundColor: theme.colors.dark[6],
            color: theme.colors.dark[0],
            border: `1px solid ${theme.colors.dark[4]}`,
            "&:hover": { backgroundColor: theme.colors.dark[5] },
          }),
          "&:disabled, &[data-disabled]": {
            backgroundColor: theme.colors.dark[6],
            color: theme.colors.dark[3],
          },
        },
      }),
    },
    Modal: {
      styles: (theme) => ({
        modal: {
          ...panel(theme),
          backgroundColor: BACKGROUND,
          position: "relative",
          overflow: "hidden",
          padding: "22px 24px !important",
          "&::before": { ...accentBar(), right: 0, bottom: "auto", width: "auto", height: 3 },
        },
        header: { marginBottom: 18 },
        title: { fontFamily: FONT, fontWeight: 600, color: theme.colors.dark[0] },
        overlay: { backdropFilter: "blur(2px)" },
      }),
    },
    TextInput: { styles: inputStyles },
    PasswordInput: {
      styles: (theme) => ({
        ...inputStyles(theme),
        innerInput: { color: theme.colors.dark[0] },
      }),
    },
    NumberInput: {
      styles: (theme) => ({
        ...inputStyles(theme),
        control: {
          borderColor: theme.colors.dark[4],
          color: theme.colors.dark[2],
          "&:hover": { backgroundColor: theme.colors.dark[5], color: ACCENT },
        },
      }),
    },
    Textarea: { styles: inputStyles },
    Select: { styles: (theme) => ({ ...inputStyles(theme), ...dropdownStyles(theme) }) },
    MultiSelect: {
      styles: (theme) => ({
        ...inputStyles(theme),
        ...dropdownStyles(theme),
        value: { backgroundColor: accentAlpha(0.16), color: ACCENT },
      }),
    },
    ColorInput: { styles: (theme) => ({ ...inputStyles(theme), dropdown: dropdownStyles(theme).dropdown }) },
    DatePicker: { styles: (theme) => ({ ...inputStyles(theme), dropdown: dropdownStyles(theme).dropdown }) },
    DateRangePicker: { styles: (theme) => ({ ...inputStyles(theme), dropdown: dropdownStyles(theme).dropdown }) },
    TimeInput: { styles: inputStyles },
    Checkbox: {
      styles: (theme) => ({
        input: {
          backgroundColor: theme.colors.dark[6],
          borderColor: theme.colors.dark[4],
          cursor: "pointer",
          "&:checked": { backgroundColor: ACCENT, borderColor: ACCENT },
        },
        icon: { color: `${BACKGROUND} !important` },
        label: { color: theme.colors.dark[0], cursor: "pointer" },
      }),
    },
    Slider: {
      styles: (theme) => ({
        track: { "&::before": { backgroundColor: theme.colors.dark[5] } },
        bar: { backgroundColor: ACCENT, boxShadow: `0 0 8px ${accentAlpha(0.5)}` },
        thumb: { backgroundColor: BACKGROUND, borderColor: ACCENT, borderWidth: 3 },
        markLabel: { color: theme.colors.dark[2], fontSize: 11 },
        mark: { borderColor: theme.colors.dark[4] },
        markFilled: { borderColor: ACCENT },
        label: { backgroundColor: theme.colors.dark[6], color: ACCENT },
      }),
    },
    Progress: {
      styles: (theme) => ({
        root: { backgroundColor: theme.colors.dark[5] },
      }),
    },
    HoverCard: {
      styles: (theme) => ({
        dropdown: { ...panel(theme), fontSize: 13 },
      }),
    },
    Tooltip: {
      styles: (theme) => ({
        tooltip: { ...panel(theme), fontSize: 13 },
      }),
    },
  },
};
