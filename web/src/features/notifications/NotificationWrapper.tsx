import { useNuiEvent } from "../../hooks/useNuiEvent";
import { toast, Toaster } from "react-hot-toast";
import ReactMarkdown from "react-markdown";
import {
  Box,
  Center,
  createStyles,
  Group,
  keyframes,
  MantineTheme,
  RingProgress,
  Stack,
  Text,
  ThemeIcon,
  useMantineTheme,
} from "@mantine/core";
import React, { useState } from "react";
import tinycolor from "tinycolor2";
import type { NotificationProps } from "../../typings";
import MarkdownComponents from "../../config/MarkdownComponents";
import LibIcon from "../../components/LibIcon";
import { FONT, panel } from "../../theme";

import type { ToastPosition } from "react-hot-toast";

const customPositions = {
  "center-left": {
    position: "top-left",
    containerStyle: {
      top: "50%",
      bottom: "auto",
      transform: "translateY(-50%)",
    },
  },
  center: {
    position: "top-center",
    containerStyle: {
      top: "50%",
      bottom: "auto",
      transform: "translateY(-50%)",
    },
  },
  "center-right": {
    position: "top-right",
    containerStyle: {
      top: "50%",
      bottom: "auto",
      transform: "translateY(-50%)",
    },
  },
} as const satisfies Record<
  string,
  {
    position: ToastPosition;
    containerStyle: React.CSSProperties;
  }
>;

type CustomPosition = keyof typeof customPositions;

const isCustomPosition = (position: string): position is CustomPosition => position in customPositions;

const useStyles = createStyles((theme) => ({
  container: {
    ...panel(theme),
    position: "relative",
    overflow: "hidden",
    width: 300,
    height: "fit-content",
    padding: "12px 14px 12px 16px",
  },
  accent: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 3,
  },
  title: {
    fontFamily: FONT,
    fontWeight: 600,
    fontSize: 14,
    lineHeight: "normal",
  },
  description: {
    fontSize: 12,
    color: theme.colors.dark[1],
    fontFamily: FONT,
    lineHeight: 1.45,
  },
  descriptionOnly: {
    fontSize: 13,
    color: theme.colors.dark[0],
    fontFamily: FONT,
    lineHeight: 1.45,
  },
}));

const createAnimation = (from: string, to: string, visible: boolean) =>
  keyframes({
    from: {
      opacity: visible ? 0 : 1,
      transform: `translate${from}`,
    },
    to: {
      opacity: visible ? 1 : 0,
      transform: `translate${to}`,
    },
  });

const getAnimation = (visible: boolean, position: string) => {
  const animationOptions = visible ? "0.2s ease-out forwards" : "0.4s ease-in forwards";
  let animation: { from: string; to: string };

  if (visible) {
    animation = position.includes("bottom") ? { from: "Y(30px)", to: "Y(0px)" } : { from: "Y(-30px)", to: "Y(0px)" };
  } else {
    if (position.includes("right")) {
      animation = { from: "X(0px)", to: "X(100%)" };
    } else if (position.includes("left")) {
      animation = { from: "X(0px)", to: "X(-100%)" };
    } else if (position === "top-center") {
      animation = { from: "Y(0px)", to: "Y(-100%)" };
    } else if (position === "bottom-center") {
      animation = { from: "Y(0px)", to: "Y(100%)" };
    } else {
      animation = { from: "X(0px)", to: "X(100%)" };
    }
  }

  return `${createAnimation(animation.from, animation.to, visible)} ${animationOptions}`;
};

const durationCircle = keyframes({
  "0%": { strokeDasharray: `0, ${15.1 * 2 * Math.PI}` },
  "100%": { strokeDasharray: `${15.1 * 2 * Math.PI}, 0` },
});

// "red.6" -> hex, anything else is returned unchanged
const resolveColor = (theme: MantineTheme, color: string) => {
  const [name, shade] = color.split(".");
  const palette = theme.colors[name];
  return palette ? palette[shade !== undefined ? +shade : 5] : color;
};

const Notifications: React.FC = () => {
  const { classes } = useStyles();
  const theme = useMantineTheme();
  const [toastKey, setToastKey] = useState(0);

  useNuiEvent<NotificationProps>("notify", (data) => {
    if (!data.title && !data.description) return;

    const toastId = data.id?.toString();
    const duration = data.duration || 3000;

    let iconColor: string;
    let position = data.position || "top-right";

    data.showDuration = data.showDuration !== undefined ? data.showDuration : true;

    if (toastId) setToastKey((prevKey) => prevKey + 1);

    // Backwards compat with old notifications
    switch (position) {
      case "top":
        position = "top-center";
        break;
      case "bottom":
        position = "bottom-center";
        break;
    }

    if (!data.icon) {
      switch (data.type) {
        case "error":
          data.icon = "circle-xmark";
          break;
        case "success":
          data.icon = "circle-check";
          break;
        case "warning":
          data.icon = "circle-exclamation";
          break;
        default:
          data.icon = "circle-info";
          break;
      }
    }

    if (!data.iconColor) {
      switch (data.type) {
        case "error":
          iconColor = "red.6";
          break;
        case "success":
          iconColor = "green.5";
          break;
        case "warning":
          iconColor = "yellow.5";
          break;
        default:
          iconColor = "brand.5";
          break;
      }
    } else {
      iconColor = tinycolor(data.iconColor).toRgbString();
    }

    toast.custom(
      (t) => (
        <Box
          sx={{
            animation: getAnimation(t.visible, position),
            ...data.style,
          }}
          className={`${classes.container}`}
        >
          <Box
            className={classes.accent}
            sx={{
              backgroundColor: resolveColor(theme, iconColor),
              boxShadow: `0 0 12px ${resolveColor(theme, iconColor)}`,
            }}
          />
          <Group noWrap spacing={12}>
            {data.icon && (
              <>
                {data.showDuration ? (
                  <RingProgress
                    key={toastKey}
                    size={38}
                    thickness={2}
                    sections={[{ value: 100, color: iconColor }]}
                    style={{ alignSelf: !data.alignIcon || data.alignIcon === "center" ? "center" : "start" }}
                    styles={{
                      root: {
                        "> svg > circle:nth-of-type(2)": {
                          animation: `${durationCircle} linear forwards reverse`,
                          animationDuration: `${duration}ms`,
                        },
                        margin: -3,
                      },
                    }}
                    label={
                      <Center>
                        <ThemeIcon
                          color={iconColor}
                          radius="xl"
                          size={32}
                          variant={tinycolor(iconColor).getAlpha() < 0 ? undefined : "light"}
                        >
                          <LibIcon icon={data.icon} fixedWidth color={iconColor} animation={data.iconAnimation} />
                        </ThemeIcon>
                      </Center>
                    }
                  />
                ) : (
                  <ThemeIcon
                    color={iconColor}
                    radius="xl"
                    size={32}
                    variant={tinycolor(iconColor).getAlpha() < 0 ? undefined : "light"}
                    style={{ alignSelf: !data.alignIcon || data.alignIcon === "center" ? "center" : "start" }}
                  >
                    <LibIcon icon={data.icon} fixedWidth color={iconColor} animation={data.iconAnimation} />
                  </ThemeIcon>
                )}
              </>
            )}
            <Stack spacing={0}>
              {data.title && <Text className={classes.title}>{data.title}</Text>}
              {data.description && (
                <ReactMarkdown
                  components={MarkdownComponents}
                  className={`${!data.title ? classes.descriptionOnly : classes.description} description`}
                >
                  {data.description}
                </ReactMarkdown>
              )}
            </Stack>
          </Group>
        </Box>
      ),
      {
        id: toastId,
        duration,
        ...(isCustomPosition(position) ? { toasterId: position } : { position: position as ToastPosition }),
      },
    );
  });

  return (
    <>
      <Toaster />

      {Object.entries(customPositions).map(([id, options]) => (
        <Toaster key={id} toasterId={id} position={options.position} containerStyle={options.containerStyle} />
      ))}
    </>
  );
};

export default Notifications;
