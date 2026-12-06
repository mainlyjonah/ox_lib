import React from "react";
import { Box, createStyles, Group, Text } from "@mantine/core";
import { useNuiEvent } from "../../hooks/useNuiEvent";
import { fetchNui } from "../../utils/fetchNui";
import ScaleFade from "../../transitions/ScaleFade";
import type { ProgressbarProps } from "../../typings";
import { ACCENT, accentAlpha, FONT, panel } from "../../theme";

const WIDTH = 340;

const useStyles = createStyles((theme) => ({
  wrapper: {
    width: "100%",
    height: "20%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    bottom: 0,
    position: "absolute",
  },
  container: {
    ...panel(theme),
    width: WIDTH,
    padding: "10px 12px 12px",
  },
  header: {
    marginBottom: 8,
    flexWrap: "nowrap",
  },
  label: {
    fontFamily: FONT,
    fontSize: 13,
    fontWeight: 600,
    color: theme.colors.dark[0],
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  percent: {
    fontFamily: FONT,
    fontSize: 13,
    fontWeight: 600,
    color: ACCENT,
    fontVariantNumeric: "tabular-nums",
    minWidth: 38,
    textAlign: "right",
  },
  track: {
    position: "relative",
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.dark[5],
    overflow: "hidden",
  },
  bar: {
    position: "relative",
    height: "100%",
    borderRadius: 4,
    background: `linear-gradient(90deg, ${theme.colors.brand[7]} 0%, ${ACCENT} 100%)`,
    boxShadow: `0 0 10px ${accentAlpha(0.6)}`,
    overflow: "hidden",
    "&::after": {
      content: '""',
      position: "absolute",
      top: 0,
      bottom: 0,
      width: "30%",
      background: "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.35), transparent)",
      animation: "progress-shine 1.4s linear infinite",
    },
  },
}));

const Progressbar: React.FC = () => {
  const { classes } = useStyles();
  const [visible, setVisible] = React.useState(false);
  const [label, setLabel] = React.useState("");
  const [duration, setDuration] = React.useState(0);
  const [percent, setPercent] = React.useState(0);
  const frame = React.useRef<number | null>(null);

  const stopCounter = () => {
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = null;
  };

  const startCounter = (ms: number) => {
    stopCounter();
    const start = performance.now();
    const tick = (now: number) => {
      const value = Math.min(100, Math.floor(((now - start) / ms) * 100));
      setPercent(value);
      if (value < 100) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  };

  React.useEffect(() => stopCounter, []);

  useNuiEvent("progressCancel", () => {
    stopCounter();
    setVisible(false);
  });

  useNuiEvent<ProgressbarProps>("progress", (data) => {
    setVisible(true);
    setLabel(data.label);
    setDuration(data.duration);
    setPercent(0);
    startCounter(data.duration);
  });

  return (
    <>
      <Box className={classes.wrapper}>
        <ScaleFade visible={visible} onExitComplete={() => fetchNui("progressComplete")}>
          <Box className={classes.container}>
            <Group position="apart" spacing={8} className={classes.header}>
              <Text className={classes.label}>{label}</Text>
              <Text className={classes.percent}>{percent}%</Text>
            </Group>
            <Box className={classes.track}>
              <Box
                className={classes.bar}
                onAnimationEnd={(e) => {
                  // ignore the looping shine animation of the ::after element
                  if (e.animationName === "progress-bar") setVisible(false);
                }}
                sx={{
                  animation: "progress-bar linear",
                  animationDuration: `${duration}ms`,
                }}
              />
            </Box>
          </Box>
        </ScaleFade>
      </Box>
    </>
  );
};

export default Progressbar;
