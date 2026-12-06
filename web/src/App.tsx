import Notifications from "./features/notifications/NotificationWrapper";
import CircleProgressbar from "./features/progress/CircleProgressbar";
import Progressbar from "./features/progress/Progressbar";
import TextUI from "./features/textui/TextUI";
import InputDialog from "./features/dialog/InputDialog";
import ContextMenu from "./features/menu/context/ContextMenu";
import { useNuiEvent } from "./hooks/useNuiEvent";
import { setClipboard } from "./utils/setClipboard";
import { fetchNui } from "./utils/fetchNui";
import AlertDialog from "./features/dialog/AlertDialog";
import ListMenu from "./features/menu/list";
import Dev from "./features/dev";
import { isEnvBrowser } from "./utils/misc";
import SkillCheck from "./features/skillcheck";
import RadialMenu from "./features/menu/radial";
import { theme } from "./theme";
import { MantineProvider } from "@mantine/core";
import { useConfig } from "./providers/ConfigProvider";

const App: React.FC = () => {
  const { config } = useConfig();

  useNuiEvent("setClipboard", (data: string) => {
    setClipboard(data);
  });

  fetchNui("init");

  return (
    // The server branding (theme) always wins over the ox:primaryColor / ox:primaryShade convars,
    // so every UI keeps the same accent colour.
    <MantineProvider withNormalizeCSS withGlobalStyles theme={{ ...config, ...theme }}>
      <Progressbar />
      <CircleProgressbar />
      <Notifications />
      <TextUI />
      <InputDialog />
      <AlertDialog />
      <ContextMenu />
      <ListMenu />
      <RadialMenu />
      <SkillCheck />
      {isEnvBrowser() && <Dev />}
    </MantineProvider>
  );
};

export default App;
