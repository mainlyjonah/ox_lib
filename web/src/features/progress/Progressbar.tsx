import React from "react";
import { Box, createStyles, Group, Text } from "@mantine/core";
import { useNuiEvent } from "../../hooks/useNuiEvent";
import { fetchNui } from "../../utils/fetchNui";
import ScaleFade from "../../transitions/ScaleFade";
import type { ProgressbarProps } from "../../typings";
import { ACCENT, FONT } from "../../theme";

const WIDTH = 324;
const CHEVRONS = 28;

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
    width: WIDTH,
  },
  header: {
    marginBottom: 6,
    padding: "0 1px",
    flexWrap: "nowrap",
  },
  label: {
    fontFamily: FONT,
    fontSize: 14,
    fontWeight: 600,
    color: "#fff",
    textShadow: "0 1px 3px rgba(0, 0, 0, 0.8)",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  percent: {
    fontFamily: FONT,
    fontSize: 14,
    fontWeight: 500,
    color: "#fff",
    textShadow: "0 1px 3px rgba(0, 0, 0, 0.8)",
    fontVariantNumeric: "tabular-nums",
  },
  box: {
    display: "flex",
    alignItems: "center",
    height: 30,
    padding: "0 7px",
    backgroundColor: "rgba(18, 18, 22, 0.55)",
    border: `1px solid ${theme.colors.dark[3]}`,
    borderRadius: 2,
  },
  chevrons: {
    display: "flex",
    flex: 1,
  },
  chevron: {
    flex: 1,
    height: 11,
    // ► arrow shape
    clipPath: "polygon(0 0, 55% 0, 100% 50%, 55% 100%, 0 100%, 45% 50%)",
    marginRight: -1,
    backgroundColor: theme.colors.dark[4],
    transition: "background-color 120ms linear",
  },
  chevronFilled: {
    backgroundColor: ACCENT,
  },
  // invisible element that drives the duration (same timing as stock ox_lib)
  timer: {
    height: 0,
  },
}));

const Progressbar: React.FC = () => {
  const { classes, cx } = useStyles();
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

  const filled = Math.round((percent / 100) * CHEVRONS);

  return (
    <>
      <Box className={classes.wrapper}>
        <ScaleFade visible={visible} onExitComplete={() => fetchNui("progressComplete")}>
          <Box className={classes.container}>
            <Group position="apart" spacing={8} className={classes.header}>
              <Text className={classes.label}>{label}</Text>
              <Text className={classes.percent}>{percent}%</Text>
            </Group>
            <Box className={classes.box}>
              <Box className={classes.chevrons}>
                {Array.from({ length: CHEVRONS }, (_, index) => (
                  <Box key={index} className={cx(classes.chevron, index < filled && classes.chevronFilled)} />
                ))}
              </Box>
            </Box>
            <Box
              className={classes.timer}
              onAnimationEnd={() => setVisible(false)}
              sx={{
                animation: "progress-bar linear",
                animationDuration: `${duration}ms`,
              }}
            />
          </Box>
        </ScaleFade>
      </Box>
    </>
  );
};

export default Progressbar;
