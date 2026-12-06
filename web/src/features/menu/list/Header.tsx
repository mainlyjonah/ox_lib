import { Box, createStyles, Text } from "@mantine/core";
import React from "react";
import { accentAlpha, ACCENT, FONT } from "../../../theme";

const useStyles = createStyles((theme) => ({
  container: {
    position: "relative",
    textAlign: "center",
    borderTopLeftRadius: theme.radius.md,
    borderTopRightRadius: theme.radius.md,
    backgroundColor: "rgba(18, 18, 22, 0.94)",
    backgroundImage: `linear-gradient(180deg, ${accentAlpha(0.14)} 0%, transparent 100%)`,
    border: `1px solid ${theme.colors.dark[5]}`,
    borderBottom: `2px solid ${ACCENT}`,
    boxShadow: `0 2px 12px ${accentAlpha(0.25)}`,
    height: 60,
    width: 384,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  heading: {
    fontFamily: FONT,
    fontSize: 20,
    letterSpacing: 1,
    textTransform: "uppercase",
    fontWeight: 600,
    color: theme.colors.dark[0],
  },
}));

const Header: React.FC<{ title: string }> = ({ title }) => {
  const { classes } = useStyles();

  return (
    <Box className={classes.container}>
      <Text className={classes.heading}>{title}</Text>
    </Box>
  );
};

export default React.memo(Header);
