import { FluentProvider, webLightTheme } from "@fluentui/react-components";
import "./App.css";
import { ProjectsPage } from "./pages/ProjectPage";
import { AppNavbar } from "./components/AppNavbar";

function App() {
  return (
    <FluentProvider theme={webLightTheme}>
      <div className="app-shell">
        <AppNavbar />
        <div className="app-content">
          <ProjectsPage />
        </div>
      </div>
    </FluentProvider>
  );
}

export default App;
