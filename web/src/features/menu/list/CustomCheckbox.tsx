import { Checkbox, createStyles } from "@mantine/core";
import { ACCENT, BACKGROUND } from "../../../theme";

const useStyles = createStyles((theme) => ({
  root: {
    display: "flex",
    alignItems: "center",
  },
  input: {
    backgroundColor: theme.colors.dark[7],
    borderColor: theme.colors.dark[4],
    "&:checked": { backgroundColor: ACCENT, borderColor: ACCENT },
  },
  inner: {
    "> svg > path": {
      fill: BACKGROUND,
    },
  },
}));

const CustomCheckbox: React.FC<{ checked: boolean }> = ({ checked }) => {
  const { classes } = useStyles();
  return (
    <Checkbox
      checked={checked}
      size="md"
      classNames={{ root: classes.root, input: classes.input, inner: classes.inner }}
    />
  );
};

export default CustomCheckbox;
