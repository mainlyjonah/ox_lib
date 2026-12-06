import { Button, createStyles } from "@mantine/core";
import { IconProp } from "@fortawesome/fontawesome-svg-core";
import LibIcon from "../../../../components/LibIcon";
import { ACCENT, accentAlpha, panel } from "../../../../theme";

interface Props {
  icon: IconProp;
  canClose?: boolean;
  iconSize: number;
  handleClick: () => void;
}

const useStyles = createStyles((theme, params: { canClose?: boolean }) => ({
  button: {
    ...panel(theme),
    flex: "1 15%",
    alignSelf: "stretch",
    height: "auto",
    textAlign: "center",
    justifyContent: "center",
    padding: 2,
    "&:hover": {
      backgroundColor: accentAlpha(0.14),
      borderColor: ACCENT,
    },
    "&:disabled, &[data-disabled]": {
      ...panel(theme),
      opacity: 0.5,
    },
  },
  root: {
    border: `1px solid ${theme.colors.dark[5]}`,
  },
  label: {
    color: params.canClose === false ? theme.colors.dark[3] : ACCENT,
  },
}));

const HeaderButton: React.FC<Props> = ({ icon, canClose, iconSize, handleClick }) => {
  const { classes } = useStyles({ canClose });

  return (
    <Button
      variant="default"
      className={classes.button}
      classNames={{ label: classes.label, root: classes.root }}
      disabled={canClose === false}
      onClick={handleClick}
    >
      <LibIcon icon={icon} fontSize={iconSize} fixedWidth />
    </Button>
  );
};

export default HeaderButton;
