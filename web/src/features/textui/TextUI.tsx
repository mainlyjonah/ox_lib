import React from "react";
import { useNuiEvent } from "../../hooks/useNuiEvent";
import { Box, createStyles, Group, Stack } from "@mantine/core";
import ReactMarkdown from "react-markdown";
import ScaleFade from "../../transitions/ScaleFade";
import remarkGfm from "remark-gfm";
import type { TextUiPosition, TextUiProps } from "../../typings";
import MarkdownComponents from "../../config/MarkdownComponents";
import LibIcon from "../../components/LibIcon";
import { ACCENT, accentAlpha, BACKGROUND, FONT, panel } from "../../theme";

// Turns "[E] - Open bank" / "[E] Open bank" into a key badge + text
const KEY_PATTERN = /^\s*\[([^\]]{1,10})\]\s*[-–:]?\s*/;

/**
 * true  = every TextUI is shown centred just above the progress bar, whatever position a script asks for
 * false = use the position the script passes (stock ox_lib behaviour, default right-center)
 */
const ABOVE_PROGRESSBAR = true;

const useStyles = createStyles((theme, params: { position?: TextUiPosition }) => ({
  wrapper: ABOVE_PROGRESSBAR
    ? {
        height: "100%",
        width: "100%",
        position: "absolute",
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        // progress bar sits centred in the bottom 20% (centre = 10vh), ~56px tall -> keep a gap above it
        paddingBottom: "calc(10vh + 40px)",
      }
    : {
        height: "100%",
        width: "100%",
        position: "absolute",
        display: "flex",
        alignItems:
          params.position === "top-center" ? "baseline" : params.position === "bottom-center" ? "flex-end" : "center",
        justifyContent:
          params.position === "right-center" ? "flex-end" : params.position === "left-center" ? "flex-start" : "center",
      },
  container: {
    ...panel(theme),
    fontSize: 14,
    fontWeight: 500,
    padding: 6,
    paddingRight: 14,
    margin: 8,
    minHeight: 42,
    display: "flex",
    alignItems: "center",
  },
  key: {
    minWidth: 30,
    height: 30,
    padding: "0 8px",
    borderRadius: theme.radius.sm,
    backgroundColor: ACCENT,
    color: BACKGROUND,
    fontFamily: FONT,
    fontWeight: 700,
    fontSize: 14,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: `0 0 12px ${accentAlpha(0.5)}`,
    textTransform: "uppercase",
  },
  iconBox: {
    width: 30,
    height: 30,
    borderRadius: theme.radius.sm,
    backgroundColor: accentAlpha(0.14),
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    "& p": { margin: 0 },
  },
}));

const TextUI: React.FC = () => {
  const [data, setData] = React.useState<TextUiProps>({
    text: "",
    position: "right-center",
  });
  const [visible, setVisible] = React.useState(false);
  const { classes } = useStyles({ position: data.position });

  useNuiEvent<TextUiProps>("textUi", (data) => {
    if (!data.position) data.position = "right-center"; // Default right position
    setData(data);
    setVisible(true);
  });

  useNuiEvent("textUiHide", () => setVisible(false));

  // Each line may start with its own key, e.g. "[E] - Open locker  \n[G] - Something else"
  const lines = data.text.split("\n").map((line) => {
    const match = line.match(KEY_PATTERN);
    return { key: match?.[1], text: (match ? line.slice(match[0].length) : line).trimEnd() };
  });
  const hasKeys = lines.some((line) => line.key);

  return (
    <>
      <Box className={classes.wrapper}>
        <ScaleFade visible={visible}>
          <Box style={data.style} className={classes.container}>
            <Group spacing={10} noWrap>
              {data.icon && (
                <Box
                  className={classes.iconBox}
                  style={{ alignSelf: !data.alignIcon || data.alignIcon === "center" ? "center" : "start" }}
                >
                  <LibIcon
                    icon={data.icon}
                    fixedWidth
                    animation={data.iconAnimation}
                    style={{ color: data.iconColor || ACCENT }}
                  />
                </Box>
              )}
              {hasKeys ? (
                <Stack spacing={6}>
                  {lines.map((line, index) => (
                    <Group key={index} spacing={10} noWrap>
                      {line.key && <Box className={classes.key}>{line.key}</Box>}
                      <Box className={classes.text}>
                        <ReactMarkdown components={MarkdownComponents} remarkPlugins={[remarkGfm]}>
                          {line.text}
                        </ReactMarkdown>
                      </Box>
                    </Group>
                  ))}
                </Stack>
              ) : (
                <Box className={classes.text} pl={!data.icon ? 8 : 0}>
                  <ReactMarkdown components={MarkdownComponents} remarkPlugins={[remarkGfm]}>
                    {data.text}
                  </ReactMarkdown>
                </Box>
              )}
            </Group>
          </Box>
        </ScaleFade>
      </Box>
    </>
  );
};

export default TextUI;
