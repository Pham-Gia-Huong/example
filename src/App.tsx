import React from "react";
import logo from "./logo.svg";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/routes";
import AuthProvider from "./hooks/useAuth";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
