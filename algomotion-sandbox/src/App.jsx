import { BrowserRouter } from "react-router-dom";
import HomeRaceApp from "./features/HomeRace";
import SandboxPage from "./pages/SandboxPage";

export default function App() {
  return (
    <BrowserRouter>
      <HomeRaceApp sandboxElement={<SandboxPage />} />
    </BrowserRouter>
  );
}