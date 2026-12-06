import React from "react";
import { createStyles, keyframes, RingProgress, Stack, Text } from "@mantine/core";
import { useNuiEvent } from "../../hooks/useNuiEvent";
import { fetchNui } from "../../utils/fetchNui";
import ScaleFade from "../../transitions/ScaleFade";
import type { CircleProgressbarProps } from "../../typings";
import { ACCENT, accentAlpha, FONT } from "../../theme";

// 33.5 is the r of the circle
const progressCircle = keyframes({
  "0%": { strokeDasharray: `0, ${33.5 * 2 * Math.PI}` },
  "100%": { strokeDasharray: `${33.5 * 2 * Math.PI}, 0` },
});

const useStyles = createStyles((theme, params: { position: "middle" | "bottom"; duration: number }) => ({
  container: {
    width: "100%",
    height: params.position === "middle" ? "100%" : "20%",
    bottom: 0,
    position: "absolute",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  progress: {
    borderRadius: "50%",
    backgroundColor: "rgba(18, 18, 22, 0.94)",
    boxShadow: `0 8px 24px rgba(0, 0, 0, 0.45), inset 0 0 0 1px ${theme.colors.dark[5]}`,
    "> svg": {
      filter: `drop-shadow(0 0 6px ${accentAlpha(0.55)})`,
    },
    "> svg > circle:nth-child(1)": {
      stroke: theme.colors.dark[5],
    },
    // Scuffed way of grabbing the first section and animating it
    "> svg > circle:nth-child(2)": {
      transition: "none",
      animation: `${progressCircle} linear forwards`,
      animationDuration: `${params.duration}ms`,
    },
  },
  value: {
    textAlign: "center",
    fontFamily: FONT,
    fontWeight: 600,
    fontSize: 15,
    fontVariantNumeric: "tabular-nums",
    color: ACCENT,
  },
  label: {
    textAlign: "center",
    fontFamily: FONT,
    fontWeight: 600,
    fontSize: 13,
    color: theme.colors.dark[0],
    backgroundColor: "rgba(18, 18, 22, 0.94)",
    border: `1px solid ${theme.colors.dark[5]}`,
    borderRadius: theme.radius.md,
    padding: "3px 12px",
    marginTop: 10,
  },
  wrapper: {
    marginTop: params.position === "middle" ? 25 : undefined,
  },
}));

const CircleProgressbar: React.FC = () => {
  const [visible, setVisible] = React.useState(false);
  const [progressDuration, setProgressDuration] = React.useState(0);
  const [position, setPosition] = React.useState<"middle" | "bottom">("middle");
  const [value, setValue] = React.useState(0);
  const [label, setLabel] = React.useState("");
  const { classes } = useStyles({ position, duration: progressDuration });

  useNuiEvent("progressCancel", () => {
    setValue(99);
    setVisible(false);
  });

  useNuiEvent<CircleProgressbarProps>("circleProgress", (data) => {
    if (visible) return;
    setVisible(true);
    setValue(0);
    setLabel(data.label || "");
    setProgressDuration(data.duration);
    setPosition(data.position || "middle");
    const onePercent = data.duration * 0.01;
    const updateProgress = setInterval(() => {
      setValue((previousValue) => {
        const newValue = previousValue + 1;
        newValue >= 100 && clearInterval(updateProgress);
        return newValue;
      });
    }, onePercent);
  });

  return (
    <>
      <Stack spacing={0} className={classes.container}>
        <ScaleFade visible={visible} onExitComplete={() => fetchNui("progressComplete")}>
          <Stack spacing={0} align="center" className={classes.wrapper}>
            <RingProgress
              size={92}
              thickness={6}
              roundCaps
              sections={[{ value: 0, color: ACCENT }]}
              onAnimationEnd={() => setVisible(false)}
              className={classes.progress}
              label={<Text className={classes.value}>{value}%</Text>}
            />
            {label && <Text className={classes.label}>{label}</Text>}
          </Stack>
        </ScaleFade>
      </Stack>
    </>
  );
};

export default CircleProgressbar;
