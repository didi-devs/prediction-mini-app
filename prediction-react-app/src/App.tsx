import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import WelcomePage from "./components/WelcomePage";
import VotingPage from "./components/VotingPage";
import PollDetailPage from "./components/PollDetailPage";

// Global state context
export const AppContext = React.createContext<{
  isWalletConnected: boolean;
  userEmail: string | null;
  setWalletConnected: (connected: boolean) => void;
  setUserEmail: (email: string | null) => void;
}>({
  isWalletConnected: false,
  userEmail: null,
  setWalletConnected: () => {},
  setUserEmail: () => {},
});

function App() {
  const [isWalletConnected, setIsWalletConnected] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  return (
    <AppContext.Provider
      value={{
        isWalletConnected,
        userEmail,
        setWalletConnected: setIsWalletConnected,
        setUserEmail,
      }}
    >
      <Router>
        <div className="bg-black min-h-screen">
          <div className="max-w-md mx-auto md:max-w-md lg:max-w-md xl:max-w-md">
            <Routes>
              <Route path="/" element={<WelcomePage />} />
              <Route path="/voting" element={<VotingPage />} />
              <Route path="/poll/:id" element={<PollDetailPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </div>
      </Router>
    </AppContext.Provider>
  );
}

export default App;
