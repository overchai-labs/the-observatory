import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppShell } from "@/components/layout/AppShell";
import { HomePage } from "@/pages/HomePage";
import { DailyRoomPage } from "@/pages/DailyRoomPage";
import { CalendarPage } from "@/pages/CalendarPage";
import { MirrorPage } from "@/pages/MirrorPage";
import { SearchPage } from "@/pages/SearchPage";
import { LettersPage } from "@/pages/LettersPage";
import { SettingsPage } from "@/pages/SettingsPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/write" element={<DailyRoomPage />} />
          <Route path="/calendar" element={<CalendarPage />} />
          <Route path="/mirror" element={<MirrorPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/letters" element={<LettersPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
