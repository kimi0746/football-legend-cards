import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Header } from "./components/layout/Header";
import { Navbar } from "./components/layout/Navbar";
import { HomePage } from "./pages/HomePage";
import { CollectionPage } from "./pages/CollectionPage";
import { DeckBuilderPage } from "./pages/DeckBuilderPage";
import { BattlePage } from "./pages/BattlePage";
import { BattleScenePage } from "./pages/BattleScenePage";
import { ProfilePage } from "./pages/ProfilePage";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-primary-dark">
        <Header />
        <main className="pt-4">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/collection" element={<CollectionPage />} />
            <Route path="/deck" element={<DeckBuilderPage />} />
            <Route path="/battle" element={<BattlePage />} />
            <Route path="/battle/scene" element={<BattleScenePage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Routes>
        </main>
        <Navbar />
      </div>
    </Router>
  );
}
