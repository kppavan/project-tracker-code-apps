import { FluentProvider, webLightTheme } from "@fluentui/react-components";
import "./App.css";
import { ProjectsPage } from "./pages/ProjectPage";

function App() {
  return (
    <FluentProvider theme={webLightTheme}>
      <ProjectsPage />
    </FluentProvider>
  );
}

export default App;
